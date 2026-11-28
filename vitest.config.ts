import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Las pruebas usan el catalogo de ejemplo (12 propiedades); va antes que "@" para que gane.
      "@/data/properties": fileURLToPath(new URL("./src/mocks/properties.ts", import.meta.url)),
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "server-only": fileURLToPath(new URL("./src/shared/lib/server-only-stub.ts", import.meta.url)),
    },
  },
  test: { include: ["src/**/*.test.{ts,tsx}"], environment: "node" },
});
