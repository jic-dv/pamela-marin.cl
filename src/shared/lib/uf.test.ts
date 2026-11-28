import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const answer = (body: unknown) => new Response(JSON.stringify(body), { status: 200 });
const primary = { result: "success", time_last_update_utc: "Sat, 28 Nov 2026 00:00:00 +0000", rates: { CLP: 40_000 } };

describe("getUfQuote", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.useFakeTimers({ now: new Date("2026-11-28T12:00:00.000Z") });
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("si ambas fuentes fallan no insiste durante un minuto y luego vuelve a probar", async () => {
    const fetch = vi.fn().mockRejectedValue(new Error("sin red"));
    vi.stubGlobal("fetch", fetch);
    const { getUfQuote } = await import("@/shared/lib/uf");

    expect(await getUfQuote()).toBeNull();
    expect(await getUfQuote()).toBeNull();
    expect(fetch).toHaveBeenCalledTimes(2);

    fetch.mockImplementation(async () => answer(primary));
    vi.advanceTimersByTime(61_000);
    expect((await getUfQuote())?.value).toBe(40_000);
    expect(fetch).toHaveBeenCalledTimes(3);
  });

  it("durante la pausa entrega la ultima cotizacion conocida", async () => {
    const fetch = vi.fn().mockImplementationOnce(async () => answer(primary));
    fetch.mockRejectedValue(new Error("sin red"));
    vi.stubGlobal("fetch", fetch);
    const { getUfQuote } = await import("@/shared/lib/uf");

    await getUfQuote();
    expect((await getUfQuote())?.value).toBe(40_000);
    expect((await getUfQuote())?.value).toBe(40_000);
    expect(fetch).toHaveBeenCalledTimes(3);
  });
});
