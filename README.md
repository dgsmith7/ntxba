# NTXBA website

Stage 1: responsive homepage design preview. React + TypeScript, Vite,
Tailwind CSS, and an Express server. No publisher authentication, database,
payments, uploads, or supporting pages are implemented at this stage.

## Run

Requires Node.js 22.12+ (or a newer supported Node.js release) and npm.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Set `PORT` if that port is occupied. The development
server binds to loopback by default; set `HOST` explicitly if needed.

```sh
npm run build
npm start
```

`npm run typecheck` checks frontend/configuration types. Express serves the Vite
build in production and the existing forge animation at its explicit URL.

## Preview boundaries

- Header/footer, homepage, membership, shop, and ABANA imagery use the supplied
  DigitalOcean Spaces assets, including the transparent logo. Event dates and
  news cards are sample content; monthly meeting dates are generated as the
  next four second Saturdays.
- The member count animates to the preview value of 150.
- Zeffy is not connected. Membership and donation actions do not take payments;
  donation controls show the proposed frequency and amount selection only.
- News cards are not yet linked to story PDFs. The bylaws link opens the supplied
  2026 PDF in a new tab.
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
