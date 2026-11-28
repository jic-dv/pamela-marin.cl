"use client";

import { useId, type FormEvent } from "react";
import { BEDROOM_OPTIONS } from "@/features/properties/constants";
import { useListing } from "@/features/properties/components/ListingProvider";
import PriceField from "@/features/properties/components/PriceField";
import type { SearchFilters } from "@/features/properties/schemas/search-params";
import type { FilterOptions } from "@/features/properties/types";
import { normalizeRange, parseAmount } from "@/features/properties/utils/price-range";
import { buildSearchQuery } from "@/features/properties/utils/search-query";
import Button from "@/shared/components/core/Button";
import Icon from "@/shared/components/ui/Icon";
import SelectField, { type SelectOption } from "@/shared/components/ui/SelectField";

type SearchFormProps = {
  options: Pick<FilterOptions, "types" | "cities">;
  total: number;
  initial: SearchFilters;
};

/**
 * Barra de busqueda en pildora: tipo, zona, precio (CLP o UF) y dormitorios con un boton negro.
 * Los segmentos son controles accesibles. La busqueda navega por URL y muestra spinner en el boton.
 */
export default function SearchForm({ options, initial }: SearchFormProps) {
  const { navigate, pending, origin } = useListing();
  const uid = useId();

  const typeOptions: SelectOption[] = [{ value: "", label: "Todos los tipos" }, ...options.types.map((type) => ({ value: type.value, label: `${type.label} (${type.count})` }))];
  // Comunas agrupadas por region (en orden de aparicion) para que cada region salga una sola vez.
  const regions = [...new Set(options.cities.map((city) => city.group))];
  const cityOptions: SelectOption[] = [
    { value: "", label: "Todas las zonas" },
    ...regions.flatMap((region) => options.cities.filter((city) => city.group === region).map((city) => ({ value: city.value, label: `${city.label} (${city.count})`, group: city.group }))),
  ];
  const bedroomOptions: SelectOption[] = [{ value: "", label: "Cualquiera" }, ...BEDROOM_OPTIONS.map((option) => ({ value: String(option), label: `${option}+ dormitorios` }))];

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (name: string) => {
      const value = data.get(name);
      return typeof value === "string" && value !== "" ? value : undefined;
    };
    const price = normalizeRange(read("moneda") === "uf" ? "uf" : "clp", parseAmount(read("min") ?? ""), parseAmount(read("max") ?? ""));
    const dorm = BEDROOM_OPTIONS.find((option) => String(option) === read("dorm"));
    const query = buildSearchQuery({ tipo: read("tipo"), ciudad: read("ciudad"), ...price, dorm, orden: initial.orden });
    navigate(`/${query ? `?${query}` : ""}#propiedades`, "search");
  }

  return (
    <form
      id={uid}
      action="/#propiedades"
      method="get"
      onSubmit={onSubmit}
      aria-label="Buscar propiedades"
      className="relative rounded-[2rem] bg-sunken p-2 text-left text-ink md:flex md:items-stretch md:rounded-full"
    >
      <SelectField name="tipo" label="Tipo" icon="casa" options={typeOptions} defaultValue={initial.tipo ?? ""} divider={false} />
      <SelectField name="ciudad" label="Zona" icon="pin" options={cityOptions} defaultValue={initial.ciudad ?? ""} />
      <PriceField initial={{ moneda: initial.moneda, min: initial.min, max: initial.max }} />
      <SelectField name="dorm" label="Dormitorios" icon="cama" options={bedroomOptions} defaultValue={initial.dorm === undefined ? "" : String(initial.dorm)} />

      <div className="p-1 md:flex md:items-center md:pl-2">
        <Button type="submit" variant="primary" size="lg" loading={pending && origin === "search"} className="w-full md:min-h-14 md:w-auto md:px-8">
          {pending && origin === "search" ? null : <Icon name="search" />}
          {pending && origin === "search" ? "Buscando" : "Buscar"}
        </Button>
      </div>
    </form>
  );
}
