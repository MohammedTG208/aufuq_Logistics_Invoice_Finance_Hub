# سيولة لوجستك — Logistics Invoice Finance Hub

An Arabic-first, RTL static website and interactive concept demo for a proposed logistics invoice finance hub. It explains the business model and presents sample SME and financing-partner journeys.

## Important demo notice

This is a front-end demonstration only. It has no backend, database, authentication, real file uploads, external API integrations, or real financing transactions. Sample amounts, parties, statuses, and decisions are illustrative. The platform is presented as a technology and verification layer; a licensed financing partner makes financing decisions and provides financing. All proposed service integrations require validation.

## Pages

- `index.html` — project overview and links to all demo pages
- `sme-dashboard.html` — sample logistics SME dashboard
- `submit-invoice.html` — five-step sample invoice form
- `invoice-verification.html` — four verification stages
- `financing-offer.html` — illustrative financing offer
- `disbursement.html` — local-only disbursement progress simulation
- `settlement.html` — illustrative collection and settlement
- `financing-partner.html` — sample financing-partner review dashboard
- `ecosystem.html` — proposed ecosystem and integrations

## Run locally

No build step or package installation is required. Open `index.html` in a browser, or serve this directory with any static file server. Keep the HTML pages and root `style.css` and `script.js` together.

## Publish with GitHub Pages

1. Upload the project files and folders to a GitHub repository.
2. In **Settings → Pages**, choose **Deploy from a branch**.
3. Select the branch containing the project and the repository root (`/`) as the publishing folder.
4. Save, then open the Pages URL after deployment completes.

`index.html` is the site entry point. Asset and page links are relative, so the project also works when published under a repository subpath. File and folder capitalization must remain unchanged.

## Shared assets

The canonical shared assets are root-level `style.css` and `script.js`. The old `css/style.css` and `js/script.js` paths are kept as small compatibility shims for any older local links; new pages should reference the root-level files.

## Source notes

See [SOURCE_REVIEW.md](SOURCE_REVIEW.md) for the source review, verified context, and items requiring validation.
