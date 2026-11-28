"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import AppLink from "@/shared/components/core/AppLink";
import Icon from "@/shared/components/ui/Icon";
import { NAV_LINKS } from "@/shared/constants/site";
import { cx } from "@/shared/lib/cx";

const SECTION_IDS = NAV_LINKS.map((link) => link.href.replace("/#", ""));

// Entrada escalonada del menu movil (clases literales para que Tailwind las genere).
const STAGGER = ["[--hx-delay:50ms]", "[--hx-delay:100ms]", "[--hx-delay:150ms]", "[--hx-delay:200ms]"];

type NavLinksProps = {
  variant: "bar" | "list";
  onNavigate?: () => void;
};

/** Enlaces principales con la seccion visible marcada (scroll spy) y, en la ficha, "Propiedades" activa. */
export default function NavLinks({ variant, onNavigate }: NavLinksProps) {
  const pathname = usePathname();
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const visible = new Set<string>();
    // Franja estrecha al centro del viewport: la seccion que la cruza es la activa.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setSection(SECTION_IDS.filter((id) => visible.has(id)).at(-1) ?? null);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const id of SECTION_IDS) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, [pathname]);

  // En la barra, "Contacto" es el boton de la derecha; en la lista movil si aparece.
  const links = variant === "bar" ? NAV_LINKS.filter((link) => link.href !== "/#contacto") : NAV_LINKS;
  const current = pathname === "/" ? section : pathname.startsWith("/propiedades") ? "propiedades" : null;

  if (variant === "list") {
    return (
      <ul className="flex flex-col gap-2.5" onClick={onNavigate}>
        {links.map((link, index) => {
          const active = current === link.href.replace("/#", "");
          return (
            <li key={link.href} className={cx("hx-rise", STAGGER[index])}>
              <AppLink
                href={link.href}
                title={link.title}
                aria-current={active ? "true" : undefined}
                className={cx(
                  "group flex min-h-16 w-full items-center gap-4 rounded-[1.5rem] border p-2.5 pr-3 text-lg font-semibold transition-colors duration-(--duration-enter)",
                  active ? "hx-metal border-transparent text-ink" : "border-white/10 bg-white/[0.04] text-on-ink hover:border-gold/50 hover:bg-white/[0.09]",
                )}
              >
                <span aria-hidden="true" className={cx("grid size-11 shrink-0 place-items-center rounded-2xl", active ? "bg-ink text-gold" : "bg-gold/15 text-gold")}>
                  <Icon name={link.icon} className="hx-wiggle size-5" />
                </span>
                <span className="flex-1">{link.label}</span>
                <span aria-hidden="true" className={cx("grid size-9 shrink-0 place-items-center rounded-full border", active ? "border-ink/25" : "border-white/15 text-gold")}>
                  <Icon name="arrow-up-right" className="hx-nudge size-4" />
                </span>
              </AppLink>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] p-1.5">
      {links.map((link) => {
        const id = link.href.replace("/#", "");
        return (
          <li key={link.href}>
            <AppLink href={link.href} title={link.title} aria-current={current === id ? "true" : undefined} className="group hx-navlink gap-2">
              <Icon name={link.icon} className="hx-wiggle size-4" />
              {link.label}
            </AppLink>
          </li>
        );
      })}
    </ul>
  );
}
