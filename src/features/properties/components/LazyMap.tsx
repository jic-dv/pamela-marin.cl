"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { MapMarker } from "@/features/properties/types";
import AppLink from "@/shared/components/core/AppLink";
import Spinner from "@/shared/components/ui/Spinner";

const MAP_HEIGHT = "h-96 md:h-[30rem]";

function MapPlaceholder() {
  return (
    <div role="status" className="grid size-full place-items-center rounded-card bg-sunken text-muted">
      <p className="flex flex-col items-center gap-3 text-sm font-medium">
        <Spinner className="size-8 text-accent" />
        Cargando mapa
      </p>
    </div>
  );
}

// Leaflet y su CSS viajan en un chunk aparte.
const PropertyMap = dynamic(() => import("@/features/properties/components/PropertyMap"), { ssr: false, loading: MapPlaceholder });

type LazyMapProps = {
  markers: MapMarker[];
  label: string;
};

/**
 * Mapa visible sin pasos previos: su codigo y los mosaicos se piden cuando la seccion esta por entrar en pantalla,
 * asi no pesa en la carga inicial. El alto queda reservado (CLS). Los mosaicos son de OpenStreetMap (un tercero),
 * lo que se informa bajo el mapa y en la politica de cookies.
 */
export default function LazyMap({ markers, label }: LazyMapProps) {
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
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <div ref={ref} className={`relative isolate ${MAP_HEIGHT}`}>
        {near ? <PropertyMap markers={markers} label={label} className="size-full rounded-card border border-line" /> : <MapPlaceholder />}
      </div>
      <p className="mt-2 text-xs text-muted">
        Mapa de OpenStreetMap: al mostrarlo, ese servicio recibe tu dirección IP.{" "}
        <AppLink href="/cookies" title="Qué datos se comparten al usar el mapa" className="underline underline-offset-4">
          Más información
        </AppLink>
      </p>
    </div>
  );
}
