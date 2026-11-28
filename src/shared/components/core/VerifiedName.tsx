import Icon from "@/shared/components/ui/Icon";
import { SITE } from "@/shared/constants/site";

/** Nombre del contacto de WhatsApp con la insignia de cuenta verificada, que nunca queda sola en otra linea. */
export default function VerifiedName({ name = SITE.name, className }: { name?: string; className?: string }) {
  const cut = name.lastIndexOf(" ");
  return (
    <span className={className}>
      {cut > 0 ? `${name.slice(0, cut)} ` : null}
      <span className="whitespace-nowrap">
        {name.slice(cut + 1)}
        <span title="Cuenta verificada" className="ml-1.5 inline-block align-[-0.2em]">
          <Icon name="verified" className="size-[1.15em] text-verified" />
          <span className="sr-only">, cuenta verificada</span>
        </span>
      </span>
    </span>
  );
}
