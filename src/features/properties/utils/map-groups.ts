type Point = { x: number; y: number };

/**
 * Agrupa elementos cuyos puntos en pantalla quedan mas cerca que `space` (se encimarian). Cada elemento entra en el
 * primer grupo cuyo punto de partida le quede cerca; con `space` en cero no agrupa nada.
 */
export function groupByDistance<T>(items: readonly T[], toPoint: (item: T) => Point, space: Point): T[][] {
  const groups: { anchor: Point; items: T[] }[] = [];
  for (const item of items) {
    const point = toPoint(item);
    const group = groups.find(({ anchor }) => Math.abs(anchor.x - point.x) < space.x && Math.abs(anchor.y - point.y) < space.y);
    if (group) group.items.push(item);
    else groups.push({ anchor: point, items: [item] });
  }
  return groups.map((group) => group.items);
}
