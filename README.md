# David Alfred Gludo · Ascending

A Next.js App Router portfolio for David Alfred Gludo, a BS Information Technology student majoring in Business Analytics. The homepage pairs an oversized editorial hero with a scroll-driven introduction.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. On Windows PowerShell, use `npm.cmd` in these commands if execution policy blocks `npm.ps1`.

```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

## Update content

| File | What to add |
| --- | --- |
| `src/data/profile.ts` | Editorial photos, email, professional profiles, résumé, and profile copy |
| `src/data/projects.ts` | Case studies with unique URL slugs, screenshots with alt text, factual roles and results, and optional source/demo links |
| `src/data/certifications.ts` | Credential names, issuers, dates, IDs, certificate files, and verification links |
| `src/data/technologies.ts` | Confirmed tools and technology categories |
| `src/data/services.ts` | Confirmed service offerings |

Place local assets under `public/media/`. Use `portraits/`, `brand/`, `projects/`, `certifications/`, `resume/`, or `motion/` and reference files with URLs such as `/media/portraits/david.webp`. Use a transparent portrait to layer it into the hero. Set image dimensions and descriptive alt text in the data records. Local files can be served directly. Remote images additionally require their host to be added to the Next.js image configuration.

The homepage has three replaceable photo slots. Add the `hero`, `workspace`, and `introduction` entries to `editorialPhotos` in `src/data/profile.ts` to replace the labeled placeholders. A shared diagonal reveal connects the hero and the **Curious by Design** collage. On desktop the composition pins for about one viewport of scrolling. Smaller screens use an unpinned layout with shorter scroll-linked reveals.

### Selected Works gallery

Add projects in `src/data/projects.ts`. The homepage archive shows up to ten projects, sorted by ascending `archiveOrder` with unranked projects following in collection order. The `/projects` page contains the full collection. Both archives show ten numbered previews while the collection is empty. Set `featured: true` or a numeric `featuredOrder` to include up to three projects in the laptop showcase, ordered by ascending `featuredOrder`. Use 16:10 covers for an exact fit and keep focal content centered for other aspect ratios.

The editable laptop scene is `assets/selected-work/laptop.blend`. The Blender builder in the same directory exports the GLB, render, and matching camera and screen coordinates in `src/data/laptop-view.json`. The gallery loads the GLB as the section approaches the viewport on desktop. Its rendered WebP laptop shares the same screen coordinates for the mobile and WebGL fallback.

On the homepage, `src/components/section-flow.ts` connects the introduction, sticky laptop sequence, project archive, technology stack, services, and contact. Add a new section's entry and exit to its neighboring handoff timelines, with a readable default layout for reduced-motion visitors.

### DAG monogram and site intro

The contours in `src/data/monogram.ts` are traced from the finished mark in the supplied DAG reveal and shared by the navigation, footer, favicon, and opening animation. `src/components/brand-intro.tsx` builds the separate forms with SVG path masks and GSAP, with a blue light tracing the rising edge. As the hero’s diagonal and portrait appear, the assembled mark moves into its spot in the navigation. A browser refresh returns to the top of the homepage and plays the logo intro. The loading cover can clear on a slow connection while the reveal waits for the animation code. Escape, Tab, a click or tap, and scrolling skip the opening. Reduced-motion visitors see the settled layout immediately.

Every published project receives a case-study page at `/projects/[slug]`.

## Deploy

Import this directory as a Next.js project on Vercel or build it on another Node-compatible host. Set `SITE_URL` to the public origin to configure canonical links, sharing metadata, and the sitemap. Vercel’s production URL can supply the origin automatically. Preview environments are marked as disallowed in `robots.txt`.

## Artwork

`public/media/art/ascending.webp` was created with the built-in ImageGen tool. `public/social-preview.png` pairs that artwork with the portfolio title.

> Use case: stylized-concept. Asset type: key visual for the Ascending portfolio hero. Architectural product photograph of a single sculptural assembly of four heavy, folded, machined blackened-metal plates, edged by luminous brushed silver chamfers, projecting diagonally upward from bottom left to upper right like tensile modern architecture. Strong broad planes, decisive hard edges, dynamic fragmented space between the plates, a close low camera, fine brushed grain, and dark midnight navy reflected softly in shadow. Pure near-black studio background with softly fading darkness around the object. Square composition. The sculpture fills the center and upper right, with an illuminated top face and clearly readable silhouettes. Expensive editorial gallery photography, restrained, tactile, neither sci-fi nor glossy chrome. No person, no face, no lettering, no numbers, no mark, no logo, no arrows, no watermarks.
