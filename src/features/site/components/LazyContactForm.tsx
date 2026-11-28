"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import Spinner from "@/shared/components/ui/Spinner";

function FormLoading() {
  return (
    <div role="status" className="flex h-full min-h-[inherit] flex-col items-center justify-center gap-3 text-muted">
      <Spinner className="size-6 text-accent" />
      <span className="text-sm font-medium">Cargando formulario</span>
    </div>
  );
}

const ContactForm = dynamic(() => import("@/features/site/components/ContactForm"), { ssr: false, loading: FormLoading });

/**
 * El formulario esta bajo el pliegue: su codigo se descarga cuando la seccion esta por entrar en pantalla.
 * Los canales de contacto (WhatsApp, telefono, correo) estan en el HTML y funcionan sin este componente.
 * El alto minimo reserva el espacio final para no mover la pagina (CLS); el spinner solo aparece mientras se
 * descarga el codigo, no antes (no queda girando fuera de pantalla).
 */
export default function LazyContactForm() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="min-h-[60rem] sm:min-h-[50rem]">
      {near ? <ContactForm /> : null}
    </div>
  );
}
