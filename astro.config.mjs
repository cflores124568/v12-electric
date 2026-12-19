import { business } from "./src/data/business.mjs";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: business.url,
  output: "static",
  server: {
    host: true,
  },
});
