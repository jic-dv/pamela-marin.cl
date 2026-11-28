import { describe, expect, it } from "vitest";
import { groupByDistance } from "@/features/properties/utils/map-groups";

const at = (id: string, x: number, y: number) => ({ id, x, y });
const ids = (groups: { id: string }[][]) => groups.map((group) => group.map((item) => item.id));
const space = { x: 100, y: 50 };

describe("groupByDistance", () => {
  it("junta los puntos que se encimarian y deja aparte los lejanos", () => {
    const items = [at("a", 0, 0), at("b", 60, 20), at("c", 300, 0), at("d", 20, 80)];
    expect(ids(groupByDistance(items, (item) => item, space))).toEqual([["a", "b"], ["c"], ["d"]]);
  });

  it("sin espacio no agrupa, ni siquiera puntos identicos", () => {
    const items = [at("a", 0, 0), at("b", 0, 0)];
    expect(ids(groupByDistance(items, (item) => item, { x: 0, y: 0 }))).toEqual([["a"], ["b"]]);
  });

  it("sin elementos devuelve una lista vacia", () => {
    expect(groupByDistance([], () => ({ x: 0, y: 0 }), space)).toEqual([]);
  });
});
