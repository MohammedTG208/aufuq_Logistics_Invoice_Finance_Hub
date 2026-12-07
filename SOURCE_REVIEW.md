# Source review and implementation notes

## Materials reviewed

- `Logistics_Invoice_Finance_Hub_EN 4 (1).pptx`: extracted text from slides 1–13 and the available speaker-note XML. The presentation is English. Its source slides contain the proposed business model, workflows, ecosystem names, and several statistics. The deck does not provide source URLs or methodology for its numerical claims. Some slides contain editing placeholders such as “Lorem Ipsum” and “Insert Footer.”
- The pasted project brief: treated as the product and content requirements, not as evidence that proposed partnerships, integrations, approvals, or capabilities already exist.

## Confirmed in the presentation

- The concept is a digital connection and verification layer for logistics SMEs and licensed finance providers.
- Elm is described as the technology/verification enabler; the financier decides, supplies funds, and owns financing risk.
- The receivable arises after a logistics service has been delivered and its invoice approved; this is not purchase-order finance.
- The proposed flow covers business/invoice verification, a financier offer, disbursement, collection, and settlement.
- The deck names Watheq, Mutam, Fasah, Bayan, Salasel, Fasah Pay, Quick Tech, Forsa, and Thaki as possible parts of an ecosystem.

## Independently verified

- SAMA's Monthly Statistical Bulletin, Table 14, reports SAR 468.573 billion in total credit facilities to micro, small, and medium enterprises in 2025, equal to 11.5% of total credit facilities. This is general SME credit context, not the project's addressable market. [SAMA bulletin (PDF)](https://www.sama.gov.sa/en-US/Statistics/MonthlyStatistics/Monthly_Statistical_Bulletin_for_Sep_2026.pdf)
- SAMA publishes a register of finance companies licensed for one or more finance activities. The landing page links to SAMA's register without implying any named financier has joined this concept. [SAMA licensed entities](https://www.sama.gov.sa/en-US/Supervision/LicenseEntities/pages/financelicencedentities.aspx)

## Not verified; requires internal or official validation

- No evidence in the supplied deck establishes a live integration, partnership, data-sharing right, product endorsement, or regulatory approval involving Elm, Watheq, Mutam, Fasah, Bayan, Salasel, Fasah Pay, Quick Tech, Forsa, or Thaki. These names are presented as potential ecosystem components only.
- The deck's figures for invoice advance rates, time to cash, late payment frequency, default rates, and logistics-market value are not used. The deck provides no traceable sources, dates, or measurement methods for them.
- The deck's statements about particular services confirming authority, capturing invoices, processing payments, proving delivery, presenting offers, or flagging fraud require confirmation before being presented as available capabilities.
- The mailto contact address is explicitly marked as a placeholder and must be replaced with an official contact before publication.
- No logos or partner marks are reproduced. The wordmark in the page is a project placeholder, not an official Elm or partner logo.

## Proposed UX structure

1. Sticky Arabic RTL navigation and introduction with links into the demo screens.
2. Hero section with the invoice-to-liquidity concept and role disclaimer.
3. Business challenge and proposed solution.
4. Role-separated ecosystem flow.
5. Five-step financing journey.
6. Four verification controls.
7. Potential ecosystem components with a validation notice.
8. Benefits by stakeholder.
9. Sourced market context (one SAMA statistic only).
10. FAQ, contact placeholder, source links, and financing disclaimer.

## Interactive demo pages

- `sme-dashboard.html`: sample SME dashboard, invoice list, statuses, and activity feed.
- `submit-invoice.html`: five-step sample invoice form with validation and a clearly simulated completion state. Files are not uploaded.
- `invoice-verification.html`: the four requested verification stages.
- `financing-offer.html`: illustrative invoice amount, proposed amount, fee, and duration; consent gates its simulated accept action.
- `disbursement.html`: local-only progress simulation; no payment is initiated.
- `settlement.html`: illustrative collection and settlement scenario with a reset action.
- `financing-partner.html`: sample requests and local-only review actions; no real institution or credit decision is represented.
- `ecosystem.html`: proposed information flow and named services, all marked as requiring validation.

All demo pages use relative links, Arabic RTL structure, and the shared stylesheet. The overview page links directly to every demo page. Demo interactions run locally in the browser and do not persist or transmit form data.

## Implementation and review status

- Static HTML, CSS, and vanilla JavaScript; no backend, persistent data capture, real financing workflow, or API integration. Pages now reference root-level `./style.css` and `./script.js` to make GitHub Pages uploads simpler. The old `css/style.css` and `js/script.js` paths are compatibility shims; the root-level files are canonical.
- Responsive RTL layout, mobile navigation, FAQ disclosure elements, reduced-motion handling, and subtle scroll reveals are included.
- This environment did not permit running browser-based visual checks or cross-device testing. Review the page at desktop, tablet, and mobile sizes and replace the placeholder contact before publication.

