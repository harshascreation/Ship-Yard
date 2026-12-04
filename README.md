# ShipYard

A responsive product catalog built with Next.js and TypeScript.

- Live site: https://harshascreation.github.io/Ship-Yard/
- Lighthouse mobile Performance: 99/100 on the catalog and 99/100 on a
  product page, measured on the live site
- [Lighthouse report screenshot](./docs/lighthouse-mobile.png)

## Run locally

```bash
npm ci
npm run dev
```

ShipYard uses `next/image`, self-hosted Inter via `next/font`, dynamically
loaded reviews, and page-specific metadata. GitHub Actions builds the static
export and deploys it to GitHub Pages.
