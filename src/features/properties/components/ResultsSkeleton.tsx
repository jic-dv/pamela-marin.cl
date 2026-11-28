import Spinner from "@/shared/components/ui/Spinner";

/** Reserva el espacio final del listado (barra y grilla) para no producir CLS mientras llegan los resultados. */
export default function ResultsSkeleton() {
  return (
    <div role="status" aria-busy="true" className="grid gap-8">
      <div className="flex h-[18rem] flex-col rounded-[1.75rem] border border-line bg-surface p-5 shadow-raised lg:h-[16rem]">
        <span className="inline-flex items-center gap-3 text-sm font-semibold">
          <Spinner className="size-4 text-accent" />
          Cargando propiedades
        </span>
      </div>
      <div className="grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]" aria-hidden="true">
        <div className="hx-skeleton hidden h-[40rem] rounded-card lg:block" />
        <ul className="grid content-start gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <li key={i} className="hx-skeleton h-[26rem] rounded-card" />
          ))}
        </ul>
      </div>
    </div>
  );
}
