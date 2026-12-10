"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Dialog from "@/shared/components/ui/Dialog";
import Icon from "@/shared/components/ui/Icon";
import SocialIcon from "@/shared/components/ui/SocialIcon";
import { cx } from "@/shared/lib/cx";

type ShareButtonProps = {
  /** Ruta de la ficha (sin dominio): se comparte siempre limpia, sin parametros ni anclas. */
  path: string;
  /** Titulo de la ficha y precio con su periodo, para el texto que acompana al enlace. */
  title: string;
  price: string;
  /** Codigo de la ficha, para el nombre de las imagenes descargadas. */
  code: string;
  className?: string;
};

type Toast = { text: string; ok: boolean } | null;
type Format = "historia" | "publicacion";

const COPIED = "Enlace copiado al portapapeles";
const FAILED = "No pudimos copiar el enlace. Cópialo desde la barra de direcciones.";
const TOAST_MS = 4000;

const FORMATS: { id: Format; label: string; detail: string; ratio: string; size: string }[] = [
  { id: "historia", label: "Historia", detail: "Estados de WhatsApp e historias de Instagram y Facebook", ratio: "aspect-[9/16]", size: "1080 x 1920" },
  { id: "publicacion", label: "Publicación", detail: "Publicaciones de Instagram y Facebook", ratio: "aspect-[4/5]", size: "1080 x 1350" },
];

const rowClass =
  "group flex min-h-14 w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm font-semibold text-ink transition-colors duration-(--duration-enter) hover:bg-sunken focus-visible:bg-sunken";

function Badge({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "grid size-11 shrink-0 place-items-center rounded-full text-white shadow-soft transition-transform duration-(--duration-enter) group-hover:scale-105",
        className,
      )}
    >
      {children}
    </span>
  );
}

function RowText({ label, detail }: { label: string; detail: string }) {
  return (
    <span className="flex min-w-0 flex-col leading-tight">
      {label}
      <span className="mt-0.5 text-xs font-normal text-muted">{detail}</span>
    </span>
  );
}

/**
 * Vista previa de la imagen para redes. La imagen se genera en el servidor y tarda un momento: mientras llega se
 * muestra un esqueleto con la silueta de la publicacion (el marco no cambia de medida, asi que no hay saltos) y,
 * si falla, un aviso en vez de un cuadro negro.
 */
function SharePreview({ src, alt, title, ratio }: { src: string; alt: string; title: string; ratio: string }) {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  // Si la imagen ya estaba en cache, `onLoad` pudo dispararse antes de hidratar.
  const check = (node: HTMLImageElement | null) => {
    if (node?.complete && node.naturalWidth > 0) setState((current) => (current === "loading" ? "ready" : current));
  };
  return (
    <div className={cx("relative mx-auto h-44 overflow-hidden rounded-xl bg-sunken shadow-soft sm:h-56", ratio)} aria-busy={state === "loading"}>
      {state === "loading" ? (
        <div aria-hidden="true" className="hx-skeleton absolute inset-0 flex flex-col justify-end gap-2 p-3">
          <span className="h-2.5 w-1/3 rounded-full bg-white/60" />
          <span className="h-3.5 w-5/6 rounded-full bg-white/60" />
          <span className="h-3.5 w-2/3 rounded-full bg-white/60" />
          <span className="mt-1 h-5 w-1/2 rounded-full bg-white/70" />
          <span className="mt-1 h-7 w-full rounded-full bg-white/80" />
        </div>
      ) : null}
      {state === "error" ? (
        <p className="absolute inset-0 grid place-items-center p-3 text-center text-xs font-semibold text-muted">No pudimos cargar la vista previa</p>
      ) : null}
      {/* eslint-disable-next-line @next/next/no-img-element -- imagen generada en el servidor, ya en su medida final */}
      <img
        ref={check}
        src={src}
        alt={alt}
        title={title}
        decoding="async"
        onLoad={() => setState("ready")}
        onError={() => setState("error")}
        className={cx("size-full object-cover transition-opacity duration-(--duration-enter)", state === "ready" ? "opacity-100" : "opacity-0")}
      />
    </div>
  );
}

/**
 * Boton "Compartir" de la ficha que abre un dialogo (hoja inferior en el telefono, ventana centrada desde tablet):
 * enviar el enlace (WhatsApp, Facebook, copiar o el menu del telefono) e imagenes listas para estados, historias y
 * publicaciones, generadas en el servidor con la foto, el precio y los datos de la ficha. En el telefono la imagen se
 * entrega al menu de compartir del sistema (ahi se elige WhatsApp > Mi estado o Instagram > Historia); en el
 * computador se descarga. Usa el componente `Dialog` (capa superior del navegador, por encima de todo).
 */
export default function ShareButton({ path, title, price, code, className }: ShareButtonProps) {
  const id = useId();
  const first = useRef<HTMLAnchorElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<Toast>(null);
  const [busy, setBusy] = useState<Format | null>(null);
  // Capacidades del navegador: se leen al abrir (en el servidor no existen).
  const [canShareLink, setCanShareLink] = useState(false);
  const [canShareFiles, setCanShareFiles] = useState(false);
  const [origin, setOrigin] = useState("");

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const openDialog = () => {
    setOrigin(window.location.origin);
    setCanShareLink(typeof navigator.share === "function");
    let files = false;
    try {
      files = Boolean(navigator.canShare?.({ files: [new File([""], "x.jpg", { type: "image/jpeg" })] }));
    } catch {
      files = false;
    }
    setCanShareFiles(files);
    setOpen(true);
  };
  const close = () => setOpen(false);

  const url = `${origin}${path}`;
  const text = `${title} · ${price}`;

  const notify = (next: NonNullable<Toast>) => {
    window.clearTimeout(timer.current);
    setToast(next);
    timer.current = window.setTimeout(() => setToast(null), TOAST_MS);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}`);
      notify({ text: COPIED, ok: true });
    } catch {
      // Sin permiso o sin portapapeles (contexto no seguro): se explica como hacerlo a mano.
      notify({ text: FAILED, ok: false });
    }
    close();
  };

  const shareLink = async () => {
    try {
      await navigator.share({ title, text, url });
      close();
    } catch {
      // Cancelado por la persona: no se avisa nada.
    }
  };

  const shareImage = async (format: Format) => {
    setBusy(format);
    try {
      const response = await fetch(`${path}/compartir/${format}.jpg`);
      if (!response.ok) throw new Error(String(response.status));
      const blob = await response.blob();
      const name = `pamela-marin-${code}-${format}.jpg`;
      const file = new File([blob], name, { type: "image/jpeg" });
      if (canShareFiles && navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title, text: `${text}\n${url}` });
        } catch (error) {
          if ((error as DOMException).name !== "AbortError") throw error;
        }
      } else {
        const href = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = href;
        anchor.download = name;
        document.body.append(anchor);
        anchor.click();
        anchor.remove();
        window.setTimeout(() => URL.revokeObjectURL(href), 1000);
        notify({ text: "Imagen descargada: súbela desde WhatsApp, Instagram o Facebook", ok: true });
      }
    } catch {
      notify({ text: "No pudimos preparar la imagen. Inténtalo de nuevo.", ok: false });
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className={className}>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={openDialog}
        title="Compartir esta propiedad por WhatsApp, Instagram o Facebook"
        className={cx(
          "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 text-[0.9375rem] font-semibold shadow-soft transition-colors duration-(--duration-enter)",
          open ? "border-ink bg-ink text-on-ink" : "border-line bg-surface text-ink hover:bg-ink hover:text-on-ink",
        )}
      >
        <Icon name="share" className="hx-wiggle size-4" />
        Compartir
      </button>

      {/* El foco va a la primera opcion (WhatsApp) y no al boton de cerrar. */}
      <Dialog open={open} onClose={() => setOpen(false)} labelledBy={`${id}-title`} initialFocus={first}>
        <div className="flex max-h-[inherit] flex-col">
          <header className="flex items-start justify-between gap-4 border-b border-line px-5 pt-5 pb-4 sm:px-7 sm:pt-6">
            <div className="min-w-0">
              <h2 id={`${id}-title`} className="text-xl font-semibold">
                Compartir esta propiedad
              </h2>
              <p className="mt-1 line-clamp-1 text-sm text-muted">
                {title} · <span className="font-semibold text-ink">{price}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              title="Cerrar el diálogo de compartir"
              className="grid size-11 shrink-0 place-items-center rounded-full bg-sunken transition-colors hover:bg-ink hover:text-on-ink"
            >
              <Icon name="close" className="size-5" />
              <span className="sr-only">Cerrar</span>
            </button>
          </header>

          <div className="grid gap-5 overflow-y-auto p-4 sm:grid-cols-[1fr_1.15fr] sm:gap-6 sm:p-6">
            <section aria-labelledby={`${id}-links`}>
              <h3 id={`${id}-links`} className="px-3 text-xs font-semibold tracking-wide text-muted uppercase">
                Enviar el enlace
              </h3>
              <ul className="mt-2 grid gap-1">
                <li>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Enviar esta propiedad por WhatsApp, en una pestaña nueva"
                    onClick={close}
                    ref={first}
                    className={rowClass}
                  >
                    <Badge className="bg-whatsapp">
                      <Icon name="whatsapp" className="size-5" />
                    </Badge>
                    <RowText label="WhatsApp" detail="Enviar a un chat o grupo" />
                    <Icon name="arrow-up-right" className="hx-nudge ml-auto size-4 text-muted" />
                  </a>
                </li>
                <li>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Publicar esta propiedad en Facebook, en una pestaña nueva"
                    onClick={close}
                    className={rowClass}
                  >
                    <Badge className="bg-[#1877f2]">
                      <SocialIcon name="facebook" className="size-4.5" />
                    </Badge>
                    <RowText label="Facebook" detail="Publicar con foto y precio" />
                    <Icon name="arrow-up-right" className="hx-nudge ml-auto size-4 text-muted" />
                  </a>
                </li>
                <li>
                  <button type="button" onClick={copy} title="Copiar el enlace de esta propiedad para pegarlo donde quieras" className={rowClass}>
                    <Badge className="bg-ink">
                      <Icon name="check" className="size-4.5 text-gold" />
                    </Badge>
                    <RowText label="Copiar enlace" detail="Para pegarlo donde quieras" />
                  </button>
                </li>
                {canShareLink ? (
                  <li>
                    <button type="button" onClick={shareLink} title="Abrir el menú de compartir del teléfono" className={rowClass}>
                      <Badge className="bg-ink">
                        <Icon name="share" className="size-4.5 text-gold" />
                      </Badge>
                      <RowText label="Más opciones" detail="Menú de compartir del teléfono" />
                    </button>
                  </li>
                ) : null}
              </ul>
            </section>

            <section aria-labelledby={`${id}-images`} className="rounded-[1.5rem] bg-deep p-4">
              <h3 id={`${id}-images`} className="flex items-center gap-2 text-xs font-semibold tracking-wide text-on-deep-muted uppercase">
                <SocialIcon name="instagram" className="size-3.5" />
                Imagen lista para redes
              </h3>
              <ul className="mt-3 grid grid-cols-2 gap-3">
                {FORMATS.map((format) => (
                  <li key={format.id} className="flex flex-col">
                    <SharePreview
                      src={`${path}/compartir/${format.id}.jpg`}
                      alt={`Vista previa de la imagen para ${format.label.toLowerCase()}: ${title}`}
                      title={`Imagen de ${format.size} px para ${format.detail.toLowerCase()}`}
                      ratio={format.ratio}
                    />
                    <p className="mt-2 text-center text-sm font-semibold text-on-deep">{format.label}</p>
                    <p className="mb-2 text-center text-[0.6875rem] leading-tight text-on-deep-muted">{format.detail}</p>
                    <button
                      type="button"
                      onClick={() => shareImage(format.id)}
                      disabled={busy !== null}
                      aria-busy={busy === format.id}
                      title={
                        canShareFiles
                          ? `Compartir la imagen de ${format.label.toLowerCase()} en WhatsApp, Instagram o Facebook`
                          : `Descargar la imagen de ${format.label.toLowerCase()} para subirla a tus redes`
                      }
                      className="group mt-auto inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-ink px-3 text-sm font-semibold text-on-ink transition-colors duration-(--duration-enter) hover:bg-accent disabled:opacity-60"
                    >
                      {busy === format.id ? (
                        <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      ) : (
                        <Icon name={canShareFiles ? "share" : "download"} className="size-4" />
                      )}
                      {canShareFiles ? "Compartir" : "Descargar"}
                      <span className="sr-only"> imagen de {format.label.toLowerCase()}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-snug text-on-deep-muted">
                {canShareFiles
                  ? "Elige WhatsApp y luego Mi estado, o Instagram o Facebook y luego Historia o Publicación."
                  : "Descárgala y súbela desde la app de WhatsApp (Mi estado), Instagram o Facebook."}
              </p>
            </section>
          </div>
        </div>
      </Dialog>

      <p role="status" className="sr-only">
        {toast?.text}
      </p>
      {toast
        ? createPortal(
            // Sobre los botones flotantes y centrado abajo; no recibe foco ni tapa los clics.
            <div aria-hidden="true" data-toast className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4">
              <p className="hx-pop flex items-center gap-3 rounded-full border border-gold/50 bg-ink py-3 pr-6 pl-3 text-sm font-semibold text-on-ink shadow-raised">
                <span className={cx("grid size-8 shrink-0 place-items-center rounded-full", toast.ok ? "bg-gold text-ink" : "bg-white/15")}>
                  <Icon name={toast.ok ? "check" : "close"} className="size-4" />
                </span>
                {toast.text}
              </p>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
