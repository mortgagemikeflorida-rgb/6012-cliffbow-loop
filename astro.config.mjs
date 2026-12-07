// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://cliffbow-loop-open-house.vercel.app",
  output: "static",
  server: {
    host: "127.0.0.1",
    port: 3847,
  },
});
