# Ayuswan review notes

The protected Cloud preview is a review environment. It runs the production Next.js server. Public deployment and domain setup are pending.

## What to review

- Check the original logo, portrait crop, headline and colour palette on a phone and desktop.
- The owner confirmed the Sanjeevini position is current. Confirm service availability before describing any procedure as offered.
- Clinical review is required for the draft patient education and the distinction between hospital exposure and independent care. Review applicable Indian professional conduct, advertising and privacy requirements before release.
- Confirm the LinkedIn profile manually. Automated access returned 999. The consultation telephone and WhatsApp links use +91 9113051349. No message or call was placed.
- Concepts have no fabricated dates or project links. The online practice statement comes from the owner. Confirm the scope of cross-border consultation before launch. The private CV is excluded. The generated botanical artwork is separate from the original logo and photo.

## Checks

The journal PDF identifies the conceptual review in IJMPR 2021, 5(1), pages 77–81. The JAIMS article metadata gives 31 December 2020. Both links responded with HTTP 200. The NHS references and NCCIH page responded successfully after correcting two outdated paths. WhatsApp redirected to the intended number.

The automated checks use Chromium. tests/check.mjs exercises sitemap routes, horizontal overflow, search, details, menu, contact and internal links. tests/review.mjs checks the corrected menu, decoration, image decoding, keyboard focus, embedded mobile view and selected axe rules. Run with the production server on port 3000. These checks do not certify WCAG compliance. Screen reader, Safari, device, connection speed and human medical review remain necessary.

## Limits

No independent Lighthouse or real-world performance score is claimed. Static pages, local fonts and responsive images limit external requests. The original logo and portrait files are included at full resolution. The first load can incur image optimisation work.

Pages CMS is configuration only until the authorised owner connects GitHub. Authentication, editorial saves, media upload, protected branch previews, publish and restore have not been tested against a live repository. The owner guide covers setup. Public production, Vercel previews and editor URLs are pending. There is no clinical intake, payment processor or appointment database.

## Earlier baseline results (before copy revisions)

- Production build, lint and TypeScript checks passed. All 37 final routes returned HTTP 200 and included the corrected navigation.
- Initial Chromium run exercised all 37 routes at 320, 390, 768, 1024 and 1440 pixels with reduced motion. Internal destinations, phone and WhatsApp targets, keyboard expansion and publication search passed. Its failing assertion identified the unnamed mobile menu button on five pages.
- The revised build passed tests/review.mjs. With motion enabled the homepage fit all five widths plus 820 pixels, and the logo and portrait decoded. With reduced motion the menu opened from the keyboard and Escape restored focus. The selected axe checks found zero violations on Home, Research, Contact, Ayurveda and Women’s Health at 390 pixels. The mobile iframe loaded the live homepage. The full five-width route sweep was not repeated after the fixes.

## Editorial update

The homepage and About page use the supplied wording. The expanded biography retains the five-step approach. All 13 women’s health guides now have a short Ayurvedic perspective. The owner should clinically review this new wording before publication. The Articles collection is empty pending original contributions. Menstrual and postpartum project ideas are explicitly labelled concepts. The emergency instruction refers to local emergency services without a number. The therapy pages contain only a brief description of each practice. The original logo file is preserved with its surrounding background blended into the header in CSS.
The revised production build passed. Chromium tests in tests/changes.mjs passed on seven pages at both 390 and 1440 pixels. All 13 rendered guide pages and the supplied About paragraphs were checked separately.
The latest guide update passed tests/guides.mjs on all 20 cards and linked pages. NHS links and Learn more controls were removed. The source also corrects the keyboard help text for the next build.
