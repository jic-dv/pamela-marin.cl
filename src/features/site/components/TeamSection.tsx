import StaffSection from "@/features/site/components/StaffSection";
import TeamTabs from "@/features/site/components/TeamTabs";
import ValuationSection from "@/features/site/components/ValuationSection";

/**
 * Una sola banda oscura a todo el ancho con dos pestanas: Tasacion y topografia (servicio nuevo, abierta al cargar)
 * y Staff (regularizacion con arquitecta). Cada panel trae su propio h2; el inactivo queda oculto pero en el HTML.
 */
export default function TeamSection() {
  return (
    <section aria-label="Tasación, topografía y equipo técnico" className="py-20 md:py-28">
      <div className="hx-survey text-on-ink">
        <TeamTabs
          label="Servicios técnicos"
          tabs={[
            { id: "tasacion", label: "Tasación y topografía", icon: "medicion", badge: "Nuevo", content: <ValuationSection /> },
            { id: "staff", label: "Staff", icon: "users", content: <StaffSection /> },
          ]}
        />
      </div>
    </section>
  );
}
