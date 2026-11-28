import Spinner from "@/shared/components/ui/Spinner";

/** Esqueleto de la ficha con spinner: reserva el encabezado, la galeria y la tarjeta de contacto. */
export default function PropertyLoading() {
  return (
    <div role="status" aria-busy="true">
      <div className="bg-linear-to-b from-deep to-canvas pt-5 pb-8">
        <div className="container-page">
          <div className="hx-skeleton h-11 w-full max-w-md rounded-full" />
          <div className="hx-skeleton mt-7 h-11 w-full max-w-2xl rounded-2xl" />
          <div className="hx-skeleton mt-4 h-5 w-72 max-w-full rounded-full" />
        </div>
      </div>
      <div className="container-page grid grid-cols-[minmax(0,1fr)] gap-6 pb-16 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-x-8">
        <div className="grid aspect-4/3 place-items-center rounded-[2rem] bg-sunken md:aspect-16/10">
          <span className="inline-flex flex-col items-center gap-3 text-muted">
            <Spinner className="size-8 text-accent" />
            <span className="text-sm font-medium">Cargando propiedad</span>
          </span>
        </div>
        <div className="hx-skeleton h-[34rem] rounded-[2rem]" />
      </div>
    </div>
  );
}
