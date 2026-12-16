# Plinth

Plinth is a free guide to buying, renting, owning and selling property in India, with a focus on Bengaluru.

## Why Plinth exists

A property decision can involve a builder's brochure, bank paperwork, city records and tax rules all at once. It is easy to find a definition of RERA or e-Khata. It takes more work to figure out which record to ask for, what it tells you and which questions are still open before you pay.

Plinth puts those steps in the order a buyer, tenant or owner is likely to encounter them. It explains unfamiliar terms in plain language, shows how to use them in a real decision and links to the relevant laws and government portals. It also shows where money can be saved and where a discount can disappear once rent, fees, repairs or taxes are included.

## Walk through the site

| Page | What you can do there |
| --- | --- |
| `/` | Start with buying and registration, Bengaluru property records, or ownership and money. |
| `/guide/` | Follow seven stages from property basics through RERA, city records, buying, renting, investing and selling. The last stage walks through a Bengaluru resale. Search across the explanations or open topics in order. |
| `/laws/` | Look up the rules behind a decision. The reference covers ownership and title, registration and stamp duty, builder obligations, Karnataka land and tenancy laws, tax, home loans and non-resident transactions. |
| `/savings/` | Compare worked examples for purchase prices, loan fees, prepayment, rent, HRA, rental income and capital gains. Each example explains when it applies and what records to check. |
| `/sources/` | Find the official acts, regulator guidance and government portals used in the explanations. |

### Three ways to use it

1. **Buying a flat from a builder.** Start with [RERA](https://github.com/novastride12/Plinth/blob/main/app/(site)/guide/explanations.ts), verify the specific phase and read the sanctioned plan and the agreement. Then work through the buying costs in Savings, including rent during construction and the cost of financing.
2. **Checking a Bengaluru resale.** Read the e-Khata and encumbrance certificate explanations. Use the resale example to match property identifiers, seller names and dates across the deed, municipal record and approvals.
3. **Renting a home.** Start with the rental agreement topic. In Savings, check the HRA example if HRA appears on your payslip, or the rent deduction example if you receive no HRA. The examples explain the difference between reducing taxable income and receiving a tax refund.

## How the project is put together

- **Pages and content.** `app/(site)/` contains the home, guide, laws, savings and sources routes. The guide's entries and longer explanations live in `app/(site)/guide/`. The laws and savings folders hold the text for their own sections. The sources page lists the government material cited across the site.
- **Reading and search.** The guide and reference pages filter their own text in the browser. Topics open on the page, and links can go straight to an individual topic. The earlier lesson URLs lead to their matching guide entries.
- **Appearance.** The shared header and footer are in `app/layout.tsx`. Styles are in `styles/`, and site images are in `public/images/`. The header highlights the section currently open.
- **Older lesson content.** `content/modules/` and `lib/content.ts` retain the earlier lesson records and generate the old routes. The current reading experience lives in the property guide.
- **Build and tests.** The site uses Next.js App Router, React, TypeScript and Tailwind CSS. It builds to static files, with no database, account or server required to serve the export. Playwright tests the main routes, search and navigation.

## Run it locally

With Node.js and npm installed, clone the repository and run:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

For the production site:

```sh
npm run build
```

The build writes the static website to `out/`. Serve that directory over HTTP to preview the export. This repository contains the source for the website. The local preview address is only available on the machine running it.

## Run the checks

```sh
npm run typecheck
npx playwright install chromium
npm run test:e2e
```

The Playwright suite starts a local development server on port 4173. It checks the home page at mobile, tablet and desktop widths. It also checks topic search, old lesson links, the active navigation link and links between the guide, laws and savings pages.

## About the information

The guide focuses on Indian and Karnataka rules and uses Bengaluru for local examples. Rates, forms and procedures can change, so use the linked official source for the relevant date. The tax and cost examples use assumed figures and are educational. For an actual deal, confirm the documents, eligibility and amounts for that property.
