import type { DescriptionBlock, Inline } from "@/features/properties/schemas/property";
import Icon from "@/shared/components/ui/Icon";

function Inlines({ parts }: { parts: Inline[] }) {
  return parts.map((part, index) => {
    if (part.bold) return <strong key={index}>{part.text}</strong>;
    if (part.italic) return <em key={index}>{part.text}</em>;
    return part.text;
  });
}

/** Renderiza la descripcion ya tipada como elementos React: sin HTML crudo, sin dangerouslySetInnerHTML. */
export default function DescriptionBlocks({ blocks }: { blocks: DescriptionBlock[] }) {
  return (
    <div className="space-y-4 text-lg leading-relaxed">
      {blocks.map((block, index) =>
        block.type === "p" ? (
          <p key={index} className="max-w-prose first:text-xl first:font-medium">
            <Inlines parts={block.children} />
          </p>
        ) : (
          <ul key={index} className="grid gap-2 text-base sm:grid-cols-2">
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex} className="flex items-start gap-3 rounded-2xl bg-sunken p-3">
                <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                  <Icon name="check" className="size-3.5" />
                </span>
                <span>
                  <Inlines parts={item} />
                </span>
              </li>
            ))}
          </ul>
        ),
      )}
    </div>
  );
}
