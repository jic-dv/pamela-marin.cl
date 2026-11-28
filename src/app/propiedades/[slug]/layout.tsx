import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { getPropertyFromParam } from "@/features/properties/services/properties";

/**
 * Valida la propiedad antes del limite de carga (`loading.tsx`): asi un slug inexistente responde 404 real
 * y no un 200 con la pagina de error transmitida despues del esqueleto.
 */
export default async function PropertyLayout({ children, params }: { children: ReactNode; params: Promise<{ slug: string }> }) {
  if (!(await getPropertyFromParam((await params).slug))) notFound();
  return children;
}
