# Priyo Fashion — Stage 1

A responsive Next.js storefront starter for the Priyo Fashion project.

## Included in this stage

- Next.js App Router with TypeScript
- Tailwind CSS
- Responsive homepage and navigation
- Product category selection, product search and filtering
- Demo product cards, wishlist toggle and cart counter
- Firebase environment-variable template (Firebase is not connected yet)

## Requirements

- Node.js 20.9 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build check

```bash
npm run build
```

## GitHub upload note

Extract this ZIP and upload the **contents of the extracted folder** to the root of the `Priyo-Fashion` repository. The repository root should contain `package.json`, `src/`, `tsconfig.json`, and the other configuration files. Do not upload the ZIP itself and do not place the whole project inside an extra nested folder.

## Important

This is the first UI stage only. Product data is demo data in `src/app/page.tsx`. Authentication, Firestore, Storage, order processing, payment integrations, admin panel, supplier integrations, and the single read-only Telegram order-alert bot will be added in later stages. Never commit `.env.local`, private keys, or service-account files.
