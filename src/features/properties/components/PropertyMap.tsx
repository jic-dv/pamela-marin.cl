"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import MapCard from "@/features/properties/components/MapCard";
import type { MapMarker } from "@/features/properties/types";
import { groupByDistance } from "@/features/properties/utils/map-groups";

type PropertyMapProps = {
  markers: MapMarker[];
  label: string;
  className?: string;
};

const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright" title="Licencia y autores de los datos del mapa" rel="noopener noreferrer">OpenStreetMap</a>';
const TOPO_ATTRIBUTION = `${OSM_ATTRIBUTION}, <a href="https://opentopomap.org" title="Sitio de la capa de relieve" rel="noopener noreferrer">OpenTopoMap</a> (CC-BY-SA)`;

/** Tamaño en pantalla de un pin: dos propiedades mas cercanas que esto se agrupan. */
const PIN_SPACE = { x: 112, y: 52 };
const MAX_GROUP_ZOOM = 15;

function element(tag: "span" | "img", className: string, text?: string): HTMLElement {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

function thumbnail(marker: MapMarker): HTMLElement {
  const image = element("img", "hx-pin-thumb") as HTMLImageElement;
  image.alt = marker.title;
  image.title = `${marker.type} en ${marker.place}`;
  if (marker.thumb) {
    // `sizes` antes que `srcset`: si no, el navegador elige el tamano como si ocupara todo el ancho.
    if (marker.thumb.sizes) image.sizes = marker.thumb.sizes;
    if (marker.thumb.srcSet) image.srcset = marker.thumb.srcSet;
    image.src = marker.thumb.src;
  }
  return image;
}

/** Pin de una propiedad: foto redonda y precio corto. */
function propertyIcon(marker: MapMarker): L.DivIcon {
  const pin = element("span", "hx-pin-body");
  // El alt de la foto nombra el pin.
  pin.append(thumbnail(marker), element("span", "hx-pin-price", marker.priceLabel));
  return L.divIcon({ className: "hx-pin", html: pin, iconSize: [0, 0], popupAnchor: [0, -48] });
}

/** Pin de varias propiedades juntas: sus fotos apiladas y cuantas son. */
function groupIcon(group: MapMarker[]): L.DivIcon {
  const pin = element("span", "hx-pin-body hx-pin-group");
  const photos = element("span", "hx-pin-stack");
  photos.append(...group.slice(0, 3).map(thumbnail));
  pin.append(photos, element("span", "hx-pin-price", `${group.length} propiedades`));
  return L.divIcon({ className: "hx-pin", html: pin, iconSize: [0, 0] });
}

/**
 * Mapa Leaflet con OpenStreetMap y capa de relieve (OpenTopoMap). Se monta cuando esta por verse (ver LazyMap).
 * Cada propiedad es un pin con su foto y precio; al tocarlo se abre una tarjeta compacta (MapCard, por portal).
 * Los pines que se encimarian se agrupan y al tocar el grupo el mapa se acerca.
 * En pantallas tactiles el arrastre se activa al tocar el mapa, para no atrapar el scroll de la pagina.
 */
export default function PropertyMap({ markers, label, className }: PropertyMapProps) {
  const container = useRef<HTMLDivElement>(null);
  const [card, setCard] = useState<{ marker: MapMarker; node: HTMLElement; popup: L.Popup; focus: boolean } | null>(null);

  useEffect(() => {
    const node = container.current;
    if (!node || markers.length === 0) return;

    const streets = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: OSM_ATTRIBUTION });
    const relief = L.tileLayer("https://tile.opentopomap.org/{z}/{x}/{y}.png", { maxZoom: 17, attribution: TOPO_ATTRIBUTION });
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const map = L.map(node, { layers: [streets], scrollWheelZoom: false, dragging: !touch, zoomControl: false });
    L.control.zoom({ zoomInTitle: "Acercar el mapa", zoomOutTitle: "Alejar el mapa" }).addTo(map);
    L.control.layers({ Calles: streets, Relieve: relief }, undefined, { position: "topright" }).addTo(map);
    L.control.scale({ imperial: false }).addTo(map);

    const single = markers.length === 1;
    const boundsOf = (list: MapMarker[]) => L.latLngBounds(list.map((marker) => [marker.lat, marker.lng] as [number, number]));
    const first = markers[0];
    if (single && first) map.setView([first.lat, first.lng], 14);
    else map.fitBounds(boundsOf(markers), { padding: [64, 64], maxZoom: 11 });

    const pins = L.layerGroup().addTo(map);

    const addProperty = (marker: MapMarker) => {
      const content = document.createElement("div");
      const popup = L.popup({ className: "hx-popup", minWidth: 248, maxWidth: 248, autoPanPaddingTopLeft: [12, 12], autoPanPaddingBottomRight: [12, 12] }).setContent(content);
      const pin = L.marker([marker.lat, marker.lng], { icon: propertyIcon(marker), title: marker.title, riseOnHover: true });
      let byKeyboard = false;
      // Antes de bindPopup: este manejador debe correr primero para que la tarjeta sepa que se abrio con Enter.
      pin.on("keypress", () => {
        byKeyboard = true;
      });
      pin.bindPopup(popup);
      pin.on("popupopen", () => {
        const close = popup.getElement()?.querySelector<HTMLElement>(".leaflet-popup-close-button");
        close?.setAttribute("aria-label", "Cerrar la tarjeta");
        close?.setAttribute("title", "Cerrar la tarjeta");
        pin.getElement()?.classList.add("hx-pin-open");
        setCard({ marker, node: content, popup, focus: byKeyboard });
        byKeyboard = false;
      });
      pin.on("popupclose", () => {
        pin.getElement()?.classList.remove("hx-pin-open");
        setCard((current) => (current?.popup === popup ? null : current));
      });
      pins.addLayer(pin);
    };

    const addGroup = (group: MapMarker[]) => {
      const bounds = boundsOf(group);
      const title = `${group.length} propiedades en esta zona: acercar el mapa`;
      const pin = L.marker(bounds.getCenter(), { icon: groupIcon(group), title, riseOnHover: true });
      pin.on("click", () => {
        // El foco vuelve al mapa porque los pines se vuelven a dibujar al cambiar el zoom.
        node.focus({ preventScroll: true });
        map.fitBounds(bounds, { padding: [80, 80], maxZoom: Math.max(MAX_GROUP_ZOOM, map.getZoom() + 1) });
      });
      pins.addLayer(pin);
    };

    const draw = () => {
      map.closePopup();
      pins.clearLayers();
      const zoom = map.getZoom();
      // Con el zoom al maximo ya no se agrupa: cada propiedad queda accesible.
      const space = zoom >= MAX_GROUP_ZOOM ? { x: 0, y: 0 } : PIN_SPACE;
      for (const group of groupByDistance(markers, (marker) => map.project([marker.lat, marker.lng], zoom), space)) {
        const only = group.length === 1 ? group[0] : undefined;
        if (only) addProperty(only);
        else addGroup(group);
      }
    };
    draw();
    map.on("zoomend", draw);

    // Escape cierra la tarjeta aunque el foco este dentro de ella.
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") map.closePopup();
    };
    node.addEventListener("keydown", onKey);

    // El zoom con rueda (y el arrastre tactil) se activan al enfocar el mapa para no atrapar el scroll de la pagina.
    map.on("focus", () => {
      map.scrollWheelZoom.enable();
      map.dragging.enable();
    });
    map.on("blur", () => {
      map.scrollWheelZoom.disable();
      if (touch) map.dragging.disable();
    });

    return () => {
      node.removeEventListener("keydown", onKey);
      map.off("zoomend", draw);
      map.remove();
      setCard(null);
    };
  }, [markers]);

  // La tarjeta se dibuja despues de abrir el popup: se recalcula su posicion para que quede a la vista.
  useEffect(() => {
    if (!card) return;
    card.popup.update();
    if (card.focus) card.node.querySelector("a")?.focus({ preventScroll: true });
  }, [card]);

  return (
    <>
      <div ref={container} role="region" aria-label={label} className={className} />
      {card ? createPortal(<MapCard marker={card.marker} linked={markers.length > 1} />, card.node) : null}
    </>
  );
}
