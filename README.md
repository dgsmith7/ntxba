# NTXBA website

Stage 1: responsive homepage design preview. React + TypeScript, Vite,
Tailwind CSS, and an Express server. No publisher authentication, database,
on-site payment processing, uploads, or supporting pages are implemented at this stage.

## Run

Uses Node.js 22.12 or later within the Node 22 release line and npm.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Set `PORT` if that port is occupied. The development
server binds to loopback by default; set `HOST` explicitly if needed. Production
binds to all interfaces by default; set `HOST=127.0.0.1` for local-only use.

```sh
npm run build
npm start
```

`npm run typecheck` checks frontend/configuration types. Express serves the Vite
build in production and the existing forge animation at its explicit URL.

## DigitalOcean App Platform demo

Deploy this repository as a **Node.js web service**, not a static site. Configure
the connected service with the repository root as its source directory:

- Build command: `npm run build`
- Run command: `npm start`
- HTTP port: the service's configured port (App Platform supplies `PORT` at
  runtime; use `8080` if configuring a new service)
- Optional HTTP health check path: `/api/health`

The Node.js buildpack installs the locked dependencies, including development
dependencies needed for the build, then can prune them for runtime. Do not set
`NPM_CONFIG_PRODUCTION=true` during the build. No secrets or integrations are
needed for this demo. Zeffy links go to external pages. Keep
`forge_background.html` in the repository root; the
Express service serves it separately from the Vite build.

Push the source files and lockfile to the branch connected to App Platform;
`dist/` and `node_modules/` are generated and should not be committed. Check
the deployed homepage, forge animation, and `/api/health` after deployment.
The demo is publicly accessible to anyone with its URL; `noindex` is not
access control. Use a separate demo URL and do not repoint the existing NTXBA
domain until the client approves launch.

The waiver PDF is publicly served at `/waiversBoth.pdf` on the website's domain
for use by Zeffy. Its source is `public/waiversBoth.pdf`; replace that file and
redeploy when the waiver changes. It does not automatically sync from Spaces.

## Preview boundaries

- Header/footer, homepage, membership, shop, and ABANA imagery use the supplied
  DigitalOcean Spaces assets, including the transparent logo. Event dates and
  news cards are sample content. Events are sorted chronologically; news is
  sorted newest first.
- The member count animates to the preview value of 150.
- Joining first opens a waiver reminder with a link to the PDF; continuing opens
  the supplied Zeffy membership page in a new tab. The reminder does not verify
  that the waivers were read. Merchandise and donation links also open Zeffy.
  Transactions occur on Zeffy and may be real; verify the forms and their
  payment settings before sharing the demo.
- News cards use sample title, image URL, date, blurb, and PDF URL data in
  `src/App.tsx`; each opens its sample PDF in a new tab. A CMS is not yet
  implemented. The bylaws link opens the supplied 2026 PDF in a new tab.
- The shop map embeds Google Maps and links to the shop’s Google Maps listing.
- Newsletter/minutes access awaits board approval. No restricted files are copied
  or published. The publisher route is not implemented or linked.
- The preview is marked `noindex`; remove preview metadata/headers at launch.

The supplied `forge_background.html` is shared by the membership and donation panels.
The parent mounts it when visible, removes it offscreen or when paused/hidden,
and respects reduced motion. The original animation file remains unchanged.

Content sources: https://www.ntxba.org/, https://www.ntxba.org/about,
https://www.ntxba.org/events, https://www.ntxba.org/news-and-announcements,
https://www.ntxba.org/bylaws-membership, the linked membership forms, and the
public leadership spreadsheet linked from https://www.ntxba.org/leadership.
Design inspiration: https://www.radiatinghope.org/, https://www.blueforest.org/,
and https://waterkeeper.org/. Existing URLs will need a redirect map at migration.
# ntxba
