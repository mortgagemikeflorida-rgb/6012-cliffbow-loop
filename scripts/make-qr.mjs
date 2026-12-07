import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import QRCode from "qrcode";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = readFileSync(join(root, "src/config.ts"), "utf8");
const match = config.match(/export const SITE_URL = "([^"]+)"/);
if (!match) throw new Error("SITE_URL missing from src/config.ts");

const out = join(root, "public/images/cliffbow-loop-qr.png");
mkdirSync(dirname(out), { recursive: true });

await QRCode.toFile(out, match[1], {
  width: 1024,
  margin: 4,
  errorCorrectionLevel: "M",
  color: { dark: "#142735", light: "#ffffff" },
});

console.log(`QR written for ${match[1]}`);
