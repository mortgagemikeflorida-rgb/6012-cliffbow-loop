// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://6012-cliffbow-loop.vercel.app",
  output: "static",
  server: {
    host: "127.0.0.1",
    port: 3847,
  },
});
