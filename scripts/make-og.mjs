import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = readFileSync(join(root, "src/config.ts"), "utf8");

function value(name) {
  const match = config.match(new RegExp(`export const ${name} = "([^"]*)"`));
  if (!match) throw new Error(`Missing ${name} in src/config.ts`);
  return match[1];
}

function photo(stem) {
  for (const ext of [".jpg", ".jpeg", ".png", ".webp", ".svg"]) {
    const file = join(root, "public/images", `${stem}${ext}`);
    if (existsSync(file)) return file;
  }
  throw new Error(`No image for ${stem}`);
}

function font(file) {
  return readFileSync(join(root, "scripts/fonts", file));
}

const exterior = await sharp(photo("exterior-front"))
  .resize(696, 630, { fit: "cover" })
  .png()
  .toBuffer();
const photoSrc = `data:image/png;base64,${exterior.toString("base64")}`;

const text = (content, style) => ({
  type: "div",
  props: { style, children: content },
});

const panel = {
  type: "div",
  props: {
    style: {
      width: "1200px",
      height: "630px",
      display: "flex",
      background: "#1f3a4d",
    },
    children: [
      {
        type: "img",
        props: {
          src: photoSrc,
          width: 696,
          height: 630,
          style: { width: "696px", height: "630px", objectFit: "cover" },
        },
      },
      {
        type: "div",
        props: {
          style: { width: "3px", height: "630px", background: "#c9a96e" },
        },
      },
      {
        type: "div",
        props: {
          style: {
            width: "501px",
            height: "630px",
            display: "flex",
            background: "#1f3a4d",
            position: "relative",
          },
          children: [
            {
              type: "div",
              props: {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  width: "381px",
                  marginLeft: "60px",
                  marginRight: "60px",
                  height: "510px",
                },
                children: [
                  text("HOLIDAY OPEN HOUSE", {
                    display: "flex",
                    color: "#c9a96e",
                    fontFamily: "Inter",
                    fontSize: "22px",
                    fontWeight: 600,
                    letterSpacing: "0.2em",
                  }),
                  text(value("ADDRESS_STREET"), {
                    display: "flex",
                    color: "#b8673a",
                    fontFamily: "Playfair Display",
                    fontSize: "54px",
                    fontWeight: 700,
                    lineHeight: 1.02,
                    marginTop: "18px",
                  }),
                  text("Leesburg, Florida", {
                    display: "flex",
                    color: "#ffffff",
                    fontFamily: "Inter",
                    fontSize: "28px",
                    fontWeight: 600,
                    marginTop: "14px",
                  }),
                  {
                    type: "div",
                    props: {
                      style: {
                        width: "60px",
                        height: "2px",
                        background: "#c9a96e",
                        marginTop: "22px",
                        marginBottom: "22px",
                      },
                    },
                  },
                  text("Sunday, December 13", {
                    display: "flex",
                    color: "#ffffff",
                    fontFamily: "Inter",
                    fontSize: "28px",
                    fontWeight: 400,
                  }),
                  text("2:30 PM – 4:30 PM", {
                    display: "flex",
                    color: "#ffffff",
                    fontFamily: "Inter",
                    fontSize: "28px",
                    fontWeight: 400,
                    marginTop: "4px",
                  }),
                  text("4 bed · 3 bath · 2,209 sq ft", {
                    display: "flex",
                    color: "rgba(255,255,255,0.8)",
                    fontFamily: "Inter",
                    fontSize: "20px",
                    fontWeight: 400,
                    marginTop: "16px",
                  }),
                  text("Hosted by Rachel Rivera · RE/MAX Premier Realty", {
                    display: "flex",
                    color: "#c9a96e",
                    fontFamily: "Inter",
                    fontSize: "18px",
                    fontWeight: 400,
                    marginTop: "14px",
                  }),
                ],
              },
            },
            {
              type: "div",
              props: {
                style: {
                  position: "absolute",
                  top: "0px",
                  right: "0px",
                  width: "10px",
                  height: "630px",
                  background: "#b8673a",
                },
              },
            },
          ],
        },
      },
    ],
  },
};

const svg = await satori(panel, {
  width: 1200,
  height: 630,
  fonts: [
    { name: "Inter", data: font("Inter-400.woff"), weight: 400, style: "normal" },
    { name: "Inter", data: font("Inter-600.woff"), weight: 600, style: "normal" },
    {
      name: "Playfair Display",
      data: font("PlayfairDisplay-700.woff"),
      weight: 700,
      style: "normal",
    },
  ],
});

const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
const out = join(root, "public/images/og-share.jpg");
await sharp(png).jpeg({ quality: 90 }).toFile(out);
const meta = await sharp(out).metadata();
if (meta.width !== 1200 || meta.height !== 630) {
  throw new Error(`Expected 1200x630, got ${meta.width}x${meta.height}`);
}
console.log(`Share card written ${meta.width}x${meta.height}`);
