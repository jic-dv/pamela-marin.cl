"use client";

import { useId, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  buildContactMessage,
  CONTACT_TOPICS,
  MESSAGE_MAX,
  MESSAGE_SUGGESTIONS,
  validateMessage,
  validateName,
  validatePhone,
  type ContactTopic,
  type ContactValues,
} from "@/features/site/utils/contact-validation";
import AppLink from "@/shared/components/core/AppLink";
import Button from "@/shared/components/core/Button";
import Field from "@/shared/components/core/Field";
import Icon, { type IconName } from "@/shared/components/ui/Icon";
import { SITE, whatsappUrl } from "@/shared/constants/site";
import { cx } from "@/shared/lib/cx";

const TOPIC_UI: Record<ContactTopic, { label: string; icon: IconName }> = {
  "Quiero comprar": { label: "Comprar", icon: "casa" },
  "Quiero vender": { label: "Vender", icon: "wallet" },
  "Busco o ofrezco un arriendo": { label: "Arriendo", icon: "key" },
  "Tengo una consulta": { label: "Consulta", icon: "chat" },
};

const control =
  "min-h-12 w-full rounded-full border border-line bg-sunken pr-5 pl-12 text-base outline-none transition-[background-color,border-color,box-shadow] duration-(--duration-enter) " +
  "hover:border-edge/50 focus-visible:border-accent focus-visible:bg-surface focus-visible:ring-4 focus-visible:ring-accent/15 aria-invalid:border-danger/70";
const textareaControl =
  "w-full resize-y rounded-3xl border border-line bg-sunken px-5 py-4 text-base outline-none transition-[background-color,border-color,box-shadow] duration-(--duration-enter) " +
  "hover:border-edge/50 focus-visible:border-accent focus-visible:bg-surface focus-visible:ring-4 focus-visible:ring-accent/15 aria-invalid:border-danger/70";

/**
 * Formulario de contacto validado con react-hook-form (reglas en contact-validation.ts). El tema se elige con
 * pildoras (radios nativos), el mensaje muestra cuanto falta y al enviar se abre WhatsApp con el texto armado.
 */
export default function ContactForm() {
  const uid = useId();
  const [sentUrl, setSentUrl] = useState<string>();
  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    control: formControl,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: { name: "", phone: "", topic: CONTACT_TOPICS[0], message: "" },
  });
  const [message, topic] = useWatch({ control: formControl, name: ["message", "topic"] });

  /** Registra el campo con validacion: al salir con contenido valida, y si ya hay error revalida mientras escribe. */
  const field = (name: "name" | "phone" | "message", validate: (value: string) => string | undefined) =>
    register(name, {
      validate: (value) => validate(value) ?? true,
      onBlur: (event) => {
        if (event.target.value.length > 0) void trigger(name);
      },
      onChange: () => {
        setSentUrl(undefined);
        if (errors[name]) void trigger(name);
      },
    });

  /** Completa "Mensaje" con una sugerencia; se puede editar despues. */
  const suggest = (text: string) => {
    setSentUrl(undefined);
    setValue("message", text, { shouldDirty: true, shouldValidate: Boolean(errors.message) });
  };

  const onValid = (values: ContactValues) => {
    const url = whatsappUrl(buildContactMessage(values, SITE.agentFirstName));
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  };

  return (
    <form onSubmit={handleSubmit(onValid)} noValidate aria-labelledby={`${uid}-title`} className="p-6 text-ink sm:p-10">
      <p className="inline-flex items-center gap-2 rounded-full bg-deep px-3 py-1 text-sm font-semibold text-on-deep">
        <Icon name="clock" className="size-4 text-accent" />
        {SITE.hours}
      </p>
      <h3 id={`${uid}-title`} className="mt-4 text-2xl font-semibold sm:text-3xl">
        Envía tu consulta
      </h3>

      <fieldset className="mt-7 min-w-0">
        <legend className="text-sm font-semibold">Qué necesitas</legend>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
          {CONTACT_TOPICS.map((value) => {
            const ui = TOPIC_UI[value];
            const checked = topic === value;
            return (
              <label
                key={value}
                className={cx(
                  "group relative flex min-h-12 cursor-pointer items-center gap-2 rounded-full border px-3 text-sm font-semibold transition-colors duration-(--duration-enter)",
                  "has-focus-visible:ring-4 has-focus-visible:ring-accent/25",
                  checked ? "border-ink bg-ink text-on-ink" : "border-line bg-sunken text-ink hover:border-edge/50 hover:bg-surface",
                )}
              >
                <input type="radio" value={value} className="sr-only" {...register("topic", { onChange: () => setSentUrl(undefined) })} />
                <span aria-hidden="true" className={cx("grid size-7 shrink-0 place-items-center rounded-full transition-colors", checked ? "bg-white/15" : "bg-deep text-accent")}>
                  <Icon name={ui.icon} className="hx-wiggle size-4" />
                </span>
                {ui.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id={`${uid}-name`} label="Tu nombre" error={errors.name?.message}>
          {(props) => (
            <span className="relative block">
              <Icon name="user" className="pointer-events-none absolute top-1/2 left-4.5 size-5 -translate-y-1/2 text-muted" />
              <input {...props} type="text" autoComplete="name" placeholder="Ej. Carla Soto" className={control} {...field("name", validateName)} />
            </span>
          )}
        </Field>

        <Field id={`${uid}-phone`} label="Tu teléfono" error={errors.phone?.message}>
          {(props) => (
            <span className="relative block">
              <Icon name="phone" className="pointer-events-none absolute top-1/2 left-4.5 size-5 -translate-y-1/2 text-muted" />
              <input {...props} type="tel" inputMode="tel" autoComplete="tel" placeholder="Ej. +56 9 1234 5678" className={control} {...field("phone", validatePhone)} />
            </span>
          )}
        </Field>

        <div className="sm:col-span-2">
          <p id={`${uid}-ideas`} className="flex items-center gap-1.5 text-sm font-semibold">
            <Icon name="sparkles" className="size-4 text-accent" />
            Ideas para tu mensaje
          </p>
          <ul aria-labelledby={`${uid}-ideas`} className="mt-2 flex flex-wrap gap-2">
            {MESSAGE_SUGGESTIONS[topic].map((text) => {
              const chosen = message === text;
              return (
                <li key={text} className="hx-pop">
                  <button
                    type="button"
                    aria-pressed={chosen}
                    title="Usar este texto en el mensaje; luego puedes editarlo"
                    onClick={() => suggest(text)}
                    className={cx(
                      "rounded-2xl border px-3.5 py-2 text-left text-sm transition-colors duration-(--duration-enter)",
                      chosen ? "border-accent bg-deep text-on-deep" : "border-line bg-surface text-ink hover:border-edge/50 hover:bg-sunken",
                    )}
                  >
                    {text}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <Field id={`${uid}-message`} className="sm:col-span-2" label="Mensaje" description={`${message.length} de ${MESSAGE_MAX} caracteres`} error={errors.message?.message}>
          {(props) => (
            <span className="block">
              <textarea {...props} rows={4} placeholder="Ej. Busco una casa de 3 dormitorios en Puerto Varas, hasta UF 9.000." className={textareaControl} {...field("message", validateMessage)} />
              <progress aria-hidden="true" max={MESSAGE_MAX} value={Math.min(message.length, MESSAGE_MAX)} className={cx("hx-bar mx-5 mt-2 w-auto", message.length > MESSAGE_MAX ? "text-danger" : "text-accent")} />
            </span>
          )}
        </Field>
      </div>

      <Button type="submit" variant="primary" size="lg" loading={isSubmitting} className="group mt-7 min-h-14 w-full text-lg">
        {isSubmitting ? null : <Icon name="whatsapp" className="hx-wiggle size-5" />}
        Enviar por WhatsApp
        <Icon name="send" className="hx-nudge size-4" />
      </Button>

      <p className="mt-4 text-sm text-muted">
        Usamos tu nombre, teléfono, motivo y mensaje solo para responder tu consulta y coordinar lo que pidas. Este sitio no los guarda: al enviar autorizas ese uso y se abre WhatsApp (Meta) con el texto listo. Tus derechos están en la{" "}
        <AppLink href="/privacidad" title="Leer cómo se tratan los datos personales en este sitio" className="font-semibold text-link underline underline-offset-4">
          política de privacidad
        </AppLink>
        .
      </p>

      <div role="status" aria-live="polite">
        {sentUrl ? (
          <p className="hx-pop mt-4 flex items-start gap-3 rounded-2xl bg-deep p-4 text-sm text-on-deep">
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
              <Icon name="check" className="size-4" />
            </span>
            <span>
              Abrimos WhatsApp con tu mensaje. Si no se abrió,{" "}
              <AppLink href={sentUrl} title="Abrir WhatsApp con tu mensaje, en una pestaña nueva" target="_blank" className="font-semibold text-link underline underline-offset-4">
                ábrelo desde aquí
              </AppLink>
              .
            </span>
          </p>
        ) : null}
      </div>
    </form>
  );
}
