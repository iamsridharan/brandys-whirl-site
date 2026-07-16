# Brandy's Whirl

One-page personal brand site for Brandy, built to grow her OnlyFans. Pink pop-glamour design, GSAP scroll choreography, shadcn-style components, fully responsive.

## Stack
Vite · React 19 · TypeScript · Tailwind v4 · GSAP (ScrollTrigger) · Phosphor icons · Playfair Display / Great Vibes / Outfit (self-hosted via Fontsource)

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Editing content
All links and the OnlyFans CTA label live in `src/lib/constants.ts`. Copy lives inline in each section component under `src/components/`. Images live in `src/assets/img/` (semantic names); the hero video is `public/clip-loop.mp4`.

## QA switch
Append `?noanim` to the URL to disable every animation (also honored automatically for users with `prefers-reduced-motion`).

## Deploying via Lovable
1. Push this folder to a GitHub repo.
2. In Lovable: Create project → Import from GitHub → select the repo. Lovable's stack (Vite + React + TS + Tailwind) matches this project, so it imports as-is.
3. Publish from Lovable and connect the custom domain (suggested: brandyswhirl.com) in Project → Settings → Domains.

Any static host (Netlify, Vercel, Cloudflare Pages) also works: build command `npm run build`, output `dist`.

## Flow system
- `WhirlRibbon.tsx` draws one continuous ribbon down the page (desktop only), scrubbed by scroll; it measures section anchors at runtime and rebuilds on resize or page-height changes.
- Section backgrounds hand off via shared gradients (cream ⇄ blush ⇄ plum) instead of hard seams; the last three sections are one "sunset into night" gradient.
- Elements deliberately straddle section boundaries: the hub's email bar over the Roots photo, the last postcard row over the banner, the bento strip over the camera roll.

## Conversion rules baked in
- One CTA label everywhere: "Join My OnlyFans" (nav, hero, connect hub, mid-page banner, whirl-inside section, floating button).
- The connect hub (`ConnectHub.tsx`, section id `links`) sits right below About: OnlyFans mega card first, Cash App second, then Instagram / Facebook / TikTok / Snapchat, then email.
- The floating CTA hides while any section with its own big OnlyFans CTA is on screen so it never doubles up.
- Remaining social links are secondary and grouped in the footer.
- 18+ note on the entry splash and in the footer; the page itself stays tease-only.
