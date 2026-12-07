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

The live name is the address: **6012-cliffbow-loop**. The QR code, share card, and page links already point at https://6012-cliffbow-loop.vercel.app. That address only works after the Vercel project is created with that exact name.

1. Put this project on GitHub. Name the repository `6012-cliffbow-loop`.
2. In Vercel, choose Add New → Project → Import that repository.
3. Before you deploy, set the project name to `6012-cliffbow-loop`. Do not leave a random suffix. That name is the site address.
4. Framework is Astro. Build command is `npm run build`. Output directory is `dist`.
5. Deploy.

After it is live, paste https://6012-cliffbow-loop.vercel.app into Facebook’s Sharing Debugger and scrape it. If you change the share card later, bump `?v=1` on the image in `src/config.ts`, push, and scrape again.

On the iPad, open `/sign`, then Share → Add to Home Screen.
