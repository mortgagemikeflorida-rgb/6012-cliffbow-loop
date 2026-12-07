import { existsSync } from "node:fs";
import { join } from "node:path";

const extensions = [".jpg", ".jpeg", ".png", ".webp", ".svg"] as const;

/** Prefer a real photo at build time. Fall back to the matching SVG. */
export function resolveImage(configuredPath: string): string {
  const file = configuredPath.split("/").pop() ?? configuredPath;
  const stem = file.replace(/\.(jpg|jpeg|png|webp|svg)$/i, "");
  for (const ext of extensions) {
    if (existsSync(join(process.cwd(), "public", "images", `${stem}${ext}`))) {
      return `/images/${stem}${ext}`;
    }
  }
  return `/images/${stem}.svg`;
}
