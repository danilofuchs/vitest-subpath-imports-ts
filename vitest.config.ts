import { defineConfig } from "vitest/config";

// https://vitejs.dev/config/
export default defineConfig({
  ssr: {
    resolve: {
      conditions: ["vitest", "types", "node", "default"],
    },
  },
});
