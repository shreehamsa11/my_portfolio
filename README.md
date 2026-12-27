# Ayuswan owner guide

This review build belongs to Dr. Hamsashree Somayaji. The GitHub destination is [shreehamsa11/my_portfolio](https://github.com/shreehamsa11/my_portfolio). The source archive is an independent copy. No hosting or CMS account is bundled.

## Site map and design

The home page introduces the physician, links to care topics, and presents an approach, training, publications and AI work. About covers registration and clinical roles. Women’s Health opens 13 guides, Ayurveda opens seven therapy notes, and Research opens three records. Experience and Certifications separate clinical roles and training. AI & Projects distinguishes concepts from finished work. Articles, Videos, Contact, Privacy, Medical Disclaimer and Accessibility have dedicated pages. Every path is in src/data/portfolio.ts. The preview-only mobile.html embeds the real home page at up to 390 pixels.

Ivory paper, forest green, plum italic type and antique gold lines frame the original portrait. Cormorant Garamond sets headings and Nunito sets text and controls. CSS in src/app/style.css controls colours, layout and motion. Local PNG files in public/images preserve the supplied artwork. Extended About text lives in src/components/About.tsx. The first biographical paragraph remains editable in the Ayuswan form. The lotus is an AI-generated decorative botanical illustration. Update logo.png and portrait.png only with approved originals of the same names. Review the arch crop on phones. Keep patient information, private certificates, addresses and the original CV out of this public repository.

## Run and verify

Use Node 22.14+ or 24 and npm. In the extracted folder run

    npm ci
    npm run dev

Open http://localhost:3000. Stop with Ctrl+C. For a production check run npm run lint, npm run build, npm run typecheck and npm start. In a second terminal run npm test with Chromium installed. Set CHROME to its executable path outside Linux. Tests use localhost port 3000. Inspect keyboard focus, zoom, screen reader announcements and real mobile devices in addition to automation. Keep SITE_URL unset for review. Robots exclusions are not access control.

The Next.js App Router builds typed page data from src/data/portfolio.ts and src/data/site.json. The optional catch-all route renders only known paths. Home.tsx handles editorial sections. Interactive.tsx provides menu, filtering and motion. Next Image serves responsive sizes. Tailwind and custom CSS share a single stylesheet. No patient database, tracker, secret or public admin endpoint is required.

## Editing without a developer

The proposed editor is [Pages CMS](https://app.pagescms.org/). Its GitHub integration is **not connected or verified**. After approval and the first push, sign in with the owner GitHub account, install the Pages CMS app only on my_portfolio and grant the necessary repository access. Require two-factor authentication. In GitHub create a branch named editorial from main. Protect main against direct changes and require a pull request and passing preview checks. Select the repository and editorial branch in Pages CMS. Confirm the branch before saving. The editor reads .pages.yml. It saves the Ayuswan form to src/data/site.json and uploads into public/images. Access is managed by GitHub and Pages CMS, independently of Vercel. Remove former editors from both systems. Never share credentials.

1. Open Ayuswan. Edit name, headline, focus, intro, bio or location. Use international digits only for phone, with no spaces or plus sign. Check the WhatsApp destination yourself.
2. Expand Articles and add a row. Enter the title, plain-text description, topic tags, date and a trusted HTTPS source in URL. For a handout upload an accessible PDF and use its /images/filename.pdf path under Download. Mark Draft to hide a library card. Drafts in a public Git repository remain public in source. Keep confidential work offline.
3. In Projects add purpose, technology, date, approved image and status such as Concept, Prototype, In Progress or Completed. Include a working project URL only when available. In Certifications add verified credentials and optional redacted scans. Keep AI training first as its description also appears on the AI page. In Videos use a reviewed video URL and local thumbnail. The site links out to videos. It does not host streaming media.
4. Use Media to upload only approved files. Use simple lowercase filenames. Select the image from the picker. Images on cards should be decorative, with all meaning conveyed in the adjacent description.
5. Save on editorial. In GitHub use Compare & pull request into main. Open the Vercel preview in the checks, sign in and review both layouts. Before launch test a harmless wording change, draft visibility, image upload, unauthorised denial, preview protection, merge, live refresh and rollback. Confirm saving only changes intended fields. Remove Draft on approved items before final review. Merge only after clinical and owner approval. Sync editorial with main before the next edit.

For a fallback use GitHub’s pencil icon on src/data/site.json and choose a new branch. Keep quotes and commas intact. Clinical guides, therapies, career and research require direct edits in portfolio.ts with clinical review. Ask another coding assistant to read this guide, update only the relevant entries and run all checks on a branch.

## Publication and ownership

Before approval, verify actual consultation availability, registration, phone and social profile. A qualified reviewer should check each guide, including safety advice, and the applicable NCISM professional conduct rules, Karnataka board guidance, Indian advertising and misleading medical claims restrictions, privacy disclosures and any telemedicine obligations. Review hosting logs and retention. No regulatory clearance is implied.

After final approval, recheck the remote for changes. Initialise main if still empty. Stage only the project, inspect the staged diff for personal data and secrets, commit with “Initial commit: Personal portfolio website” and push to https://github.com/shreehamsa11/my_portfolio.git without force. Keep the owner as repository administrator.

In the owner’s Vercel account import this repository, select Next.js and main as production. Enable Deployment Protection for previews and verify anonymous denial before sharing. Set SITE_URL for production only to the chosen HTTPS origin without a trailing slash. Redeploy and verify metadata, /robots.txt, /sitemap.xml, contact links and individual guides. Preview URLs are for review, the public domain is for visitors, and app.pagescms.org is for authenticated editing.

In Settings → Domains add www.ayuswan.com or www.ayuswan.in after proving ownership. Copy the exact CNAME and verification records Vercel displays to your DNS provider. Preserve existing email records. Add the apex and secondary domain with redirects to the primary address. Verify valid TLS and redirects before announcing. For Netlify import the same repo, enable its Next.js runtime, run npm run build, use the detected publish directory and copy environment settings. Check access controls and links on a test deployment before changing DNS.

## Recovery and upkeep

Download a ZIP from GitHub after each major update. For full history keep an encrypted offline git clone --mirror backup and refresh with git remote update. Back up DNS and hosting settings separately. Use GitHub Revert on a merged pull request, check the new preview and merge the reversal. For an urgent rollback promote the previous successful deployment and then revert the code. Review account permissions, dependencies, npm audit and external references monthly. Store future secrets in hosting environment settings only, rotate on exposure and never use NEXT_PUBLIC_ for private values.

## Scope

Available in the code are informational pages, interactive cards, search, navigation, articles, concept projects and phone or WhatsApp handoff. Online bookings, payments, medical records and sales are absent. Future scheduling should use a server-side booking adapter with minimum data, consent, restricted staff roles and audit logs. Keep administrative routes separate. Use a hosted payment provider and verified webhooks after separate authorisation. Swarnabinduprashana information and programme scheduling need independent clinical and legal review. Add products only after licensing, claims and fulfilment review. Extend the typed data and matching CMS fields together for future collections.
