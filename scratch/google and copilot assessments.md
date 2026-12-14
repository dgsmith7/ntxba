###Google

ntxba.org (North Texas Blacksmith Association) is built on Google Sites (New Google Sites) with standard Google-managed cloud hosting and SSL. Because it runs on a closed, no-code SaaS site builder, there is no accessible backend codebase, server access, or traditional database to migrate. [1] (https://www.ntxba.org/events)

Current Software & Infrastructure

• CMS & Page Builder. The site runs on Google Sites, evidenced by its signature DOM landmarks (Search this site, Embedded Files, Skip to main content, Skip to navigation) and standard footer links (Page updated, Report abuse).
• Hosting & CDN. It is hosted directly on Google Cloud / Google Workspace infrastructure with automatic SSL/TLS certificate provisioning and custom domain mapping (www.ntxba.org).
• Media & Document Storage. Embedded PDFs, newsletters (Bellows Blast), and waivers rely on Google Drive embeds (Embedded Files). [1] (https://www.ntxba.org/bylaws-membership/become-a-member), [2] (https://www.ntxba.org/about)
• Payments & E-Commerce. There is no native shopping cart or inventory system. Membership dues ($25/year), event registrations, donations, and merchandise purchases rely on embedded external payment buttons (such as PayPal or Square) where users manually type in dollar amounts. [1] (https://communityimpact.com/frisco/nonprofit/north-texas-blacksmith-association-forges-creativity-in-frisco-beyond/)
• Events & Calendars. Event schedules on the /events page rely on Google Calendar embeds and static subpages for specific workshops or conferences (like Hammerfest). [1] (https://www.ntxba.org/events)

Key Limitations of the Current Setup

• Hidden Navigation. The site uses a collapsible left-hand sidebar labeled "<-- Hammer Here", forcing the homepage to include explicit text instructions telling visitors how to find the menu.
• Fragmented User Flows. Joining as a member, signing liability waivers, and paying dues are split across static text pages and manual-entry payment buttons rather than an integrated checkout or member portal.
• Manual Event & Class Management. Subpages for individual instructors and conferences are created manually under /events, which makes recurring class registration and capacity tracking difficult.
• Limited SEO & Customization. Google Sites restricts custom HTML/CSS/JS injection, structured schema markup, and granular URL or metadata control. [1] (https://www.ntxba.org/bylaws-membership/become-a-member), [2] (https://www.ntxba.org/events)

Revamp Considerations

• Content & Asset Migration. Because Google Sites does not offer a standard database export (like WordPress XML), you will need to scrape or manually copy text and pull the underlying PDFs, waivers, and images directly from the organization's Google Drive.
• Domain & DNS. Moving off Google Sites simply requires updating the A and CNAME records at their domain registrar to point ntxba.org and www.ntxba.org to your new host, while leaving any Google Workspace MX records intact so @ntxba.org email continues working.
• Functional Upgrades. Replacing the manual payment buttons with Stripe (or a nonprofit tool like Zeffy/Givebutter) and adding a real event ticketing/waiver workflow will solve the biggest operational friction points for a ~150-member club. [1] (https://www.ntxba.org/about)
If you're planning out the rebuild, let me know:
• Whether the club wants to self-host a custom stack or needs a no-code/low-code CMS that non-technical board members can edit
• Which core workflows (membership renewals, class ticketing, digital waivers, or merchandise) are the top priority
I can map out a recommended architecture and migration checklist tailored to those needs.




###Copilot

Updated todo list

I’ll inspect the live site and the workspace to map what exists today, then assess practical modernization options against your nonprofit’s cost, SEO, security, and maintenance goals.

Fetched https://www.ntxba.org/

The workspace is empty, so this assessment will be based on the public site rather than its source code or hosting configuration. The homepage identifies Google Sites as the current platform, which is an important baseline for both costs and migration risk.

The public homepage contains the organization’s mission, Frisco location, photographs, and Facebook link, but its menu appears to be obscured in the text extraction. I’m checking what additional pages and technical signals are actually accessible before drawing conclusions about missing features.

Fetched https://www.ntxba.org/

The strongest early finding is that a replacement is not automatically cheaper: the existing site is already on Google Sites, while DigitalOcean’s static hosting can also start at $0. I’m separating confirmed observations from items that require a browser audit or access to the association’s accounts, especially the full navigation, actual costs, and existing workflows.

Fetched https://www.ntxba.org/

## Recommendation

Build a **mostly static website** with your familiar React, Vite, and Tailwind stack, but generate real HTML for each public page at build time. Host it on DigitalOcean App Platform’s static tier or Cloudflare Pages. Start without Express or MongoDB; add them only if the association needs features that require a database or authenticated server.

This should deliver a more polished, searchable site with little infrastructure to maintain. It may not reduce hosting costs, though: the current site uses Google Sites, and its actual expenses are not visible publicly.

## What Exists Today

The [current homepage](https://www.ntxba.org/) presents:

- The association’s educational mission and ABANA affiliation.
- Monthly meetings, demonstrations, and workshops.
- Gaby’s Blacksmith Shop in Frisco as a permanent home, with a map link.
- Blacksmithing photographs and a Facebook link.

The page asks visitors to click “Hammer Here” for the menu and ends with “More Coming Soon.” The text also says meetings occur at various workshops while identifying a permanent home; that may be accurate, but it needs clarification for visitors planning a trip.

**Important limitation:** The workspace is empty, and my access was limited to the public page’s extracted text. I could not reliably inspect the expanded navigation, all pages, mobile appearance, interactive behavior, analytics, or actual hosting and security configuration. This is a preliminary assessment, not a complete site audit.

## Highest-Value Improvements

**Visitor experience.** Make the next meeting the most useful item on the homepage: date, time, location, topic, cost, and whether beginners are welcome. Use clear navigation such as Events, Visit, Membership, About, and Contact. Verify details with the association rather than assuming every meeting is in Frisco.

**Appearance and accessibility.** Use authentic photos of members, work, and the shop; a restrained visual identity inspired by the craft; and readable typography and contrast. Test mobile navigation, keyboard access, image descriptions, and forms. Replace placeholder wording and proofread the existing copy.

**SEO.** Give each important page a descriptive title, heading, and meta description. Publish useful local content about the Frisco shop, meetings, classes, and demonstrations. Generate a sitemap and submit it to Search Console. For individual public events, consider accurate [Event structured data](https://developers.google.com/search/docs/appearance/structured-data/event); eligibility does not guarantee a rich result. The root `/sitemap.xml` and `/robots.txt` returned 404 during my check, though that does not prove a sitemap is unavailable elsewhere.

**Security.** Keep the public site static where possible, use HTTPS and appropriate security headers, enable MFA for the domain, hosting, Git, and publishing accounts, and restrict publishing access. For payments, use a hosted payment provider rather than collecting card details directly. Add spam protection and data-retention rules if forms collect personal information. I did not perform a vulnerability assessment.

## Suggested Architecture

- **Site:** Vite, React, and Tailwind with prerendered pages, or a static-first framework such as Astro with React components. A purely client-rendered SPA is less desirable for public content and sharing previews.
- **Content:** Initially, structured files in Git for pages and events. Publishing a change triggers a rebuild and CDN deployment. If volunteers need an easier editor, add a lightweight CMS or a carefully controlled spreadsheet-based workflow.
- **Data:** A CDN distributes public files; it is not itself a database. Add MongoDB or another managed database only when requirements such as member accounts, registrations, or frequently changing private records justify it.
- **Forms and donations:** Start with established hosted services, checking their nonprofit pricing, privacy terms, and transaction fees.

[DigitalOcean lists](https://www.digitalocean.com/pricing/app-platform) a free static tier with three apps and **1 GiB transfer per app**; its paid application tier starts at **$5/month**. [Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/) also offers a free tier, including 500 builds per month. Domain renewal, email, forms, payment fees, and any paid CMS are separate costs, so the current bills should be reviewed before claiming savings.

## Before Building

1. Inventory every existing page, link, form, document, and URL, and identify which features must be retained.
2. Confirm who updates events, how often, and whether they need a nontechnical editor.
3. Review domain, DNS, email, hosting, and payment accounts and current costs. Preserve email DNS records during any migration.
4. Establish baseline mobile, accessibility, performance, and Search Console measurements; map old URLs to new ones with redirects before launch.

The most useful next input would be access to the full Google Sites navigation and a description of how the association currently handles membership, events, and donations.

Created 4 todos


