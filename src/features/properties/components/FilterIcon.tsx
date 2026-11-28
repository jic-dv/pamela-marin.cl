"use client";

import { createContext, useContext, type ReactNode } from "react";
import Spinner from "@/shared/components/ui/Spinner";

/** true dentro del FilterLink que inicio la busqueda en curso. */
export const FilterLoadingContext = createContext(false);

/** Icono de un FilterLink: mientras ese control busca, el spinner ocupa su lugar (no se suma al lado). */
export default function FilterIcon({ className = "size-4", children }: { className?: string; children: ReactNode }) {
  return useContext(FilterLoadingContext) ? <Spinner className={className} /> : children;
}
