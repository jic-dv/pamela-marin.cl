import { LuArrowDownUp } from "react-icons/lu";

/** Icono de ordenar. Va aparte de `Icon` porque se dibuja en el servidor: asi no pesa en el JavaScript del navegador. */
export default function SortIcon({ className }: { className?: string }) {
  return <LuArrowDownUp aria-hidden="true" focusable="false" className={className} />;
}
