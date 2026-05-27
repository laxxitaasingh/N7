# Modern Banking Hero

Single-route Next.js implementation of the supplied `Desktop - 1.png` banking hero design.

## Stack

- Next.js App Router
- React + TypeScript
- CSS Modules per component, plus a small global reset/token layer
- `next/image` for optimized local PNG assets

## Run Locally

Use Node 20 or newer.

```bash
nvm use
npm install
npm run dev
```

The only page route is `/`.

## Quality Checks

```bash
npm run lint
npm run typecheck
npm run build
```

Or run all checks:

```bash
npm run check
```

## Project Structure

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    layout/
      SiteHeader/
    sections/
      BankingHero/
      BankingOperationsFeature/
      CoreBankingFeature/
      DigitalBankingFeature/
      PaperlessCta/
      SolutionsSection/
  lib/
    content.ts
public/
  assets/
```

## Implementation Notes

- Component structure is split into `BankingHero`, `HeroArtwork`, `TrustedBy`, `SiteHeader`, `SolutionsSection`, `CoreBankingFeature`, `BankingOperationsFeature`, `DigitalBankingFeature`, and `PaperlessCta` for maintainability.
- Styles are colocated with their components in `*.module.css`; `src/app/globals.css` only contains reset, tokens, base typography, and global motion preferences.
- Text, navigation, logo, and section metadata live in `src/lib/content.ts`, so future sections can reuse the same content/data pattern.
- The desktop layout is tuned to the 1440px reference and switches to a stacked composition for tablet/mobile.
- Interactive controls include hover and keyboard focus states.
- Motion respects `prefers-reduced-motion`.
- Above-the-fold PNGs use explicit dimensions, `sizes`, and `priority` where relevant to avoid layout shift and improve LCP.
