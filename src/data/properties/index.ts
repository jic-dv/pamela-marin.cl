import type { PropertiesResponseInput } from "@/features/properties/schemas/property-record";
import { property556855 } from "./556855";
import { property560122 } from "./560122";
import { property560124 } from "./560124";
import { property593560 } from "./593560";
import { property602950 } from "./602950";
import { property605292 } from "./605292";
import { property608491 } from "./608491";
import { property618204 } from "./618204";
import { property618243 } from "./618243";
import { property121710849 } from "./121710849";
import { property91430907 } from "./91430907";
import { property90871772 } from "./90871772";
import { property118537303 } from "./118537303";
import { property118442586 } from "./118442586";
import { property118342945 } from "./118342945";
import { property118316976 } from "./118316976";
import { property118010334 } from "./118010334";
import { property115462003 } from "./115462003";

/**
 * Catalogo real. Para publicar una propiedad: importar sus fotos (`scripts/import-property-photos.mjs`), crear
 * `<codigo>.ts` en esta carpeta y agregarla a `data`.
 * Lo que no tenga campo propio en `characteristics` va en `attributes` como pares etiqueta y valor, y aparece en la
 * ficha y en el buscador sin tocar mas codigo. Solo `features/properties/services` importa este modulo.
 */
const data = [property618243, property618204, property608491, property605292, property602950, property593560, property560124, property560122, property556855, property121710849, property91430907, property90871772, property118537303, property118442586, property118342945, property118316976, property118010334, property115462003];

export const catalog = {
  data,
  meta: { totalItems: data.length, page: 1, limit: data.length, totalPages: 1 },
} satisfies PropertiesResponseInput;
