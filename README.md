# 6012 Cliffbow Loop — Holiday Open House

Open-house site for Rachel Rivera’s Sunday, December 13, 2026 showing at 6012 Cliffbow Loop, Leesburg. Winter slate and copper. Static Astro site, meant for Vercel.

## Run it locally

```sh
npm install
npm run dev
```

The dev server is at http://127.0.0.1:3847/ and the iPad sign is at http://127.0.0.1:3847/sign.

`npm run build` regenerates the QR code and the Facebook share card, then writes the static site to `dist/`.

## Still to fill in

In `src/config.ts`:

- `AGENT_LICENSE`
- `AGENT_HEADSHOT` (drop `public/images/agent-headshot.jpg` in place of the initials SVG)
- `BROKERAGE_LOGO`
- `FORMSPREE_ID`
- `LENDER_REGISTRATION_URL`
- `TITLE_COMPANY`
- Listing photos: `exterior-front.jpg`, `kitchen.jpg`, `living-room.jpg`, `primary-suite.jpg`, `lanai.jpg`, `community-pool.jpg` in `public/images/`. A `.jpg` replaces the matching `.svg` on the next build.

## Deploy on Vercel

1. Push this project to GitHub.
2. In Vercel, choose Add New → Project → Import the repository → Deploy.
3. Leave the framework as Astro. The build command is `npm run build` and the output is `dist`.

After it is live, paste the site URL into Facebook’s Sharing Debugger and scrape it again if the share card looks stale. Bump `?v=1` on the image in `src/config.ts` when the card changes.

On the iPad, open `/sign`, then Share → Add to Home Screen.
