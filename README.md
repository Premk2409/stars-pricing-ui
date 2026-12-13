# Stars Pricing UI (`stars-pricing-ui`)

Vue.js 3 single-page application presenting operational pricing at Product, Colorway, and UPC levels across Default, Current, and Upcoming views.

## Architecture
- **Framework:** Vue.js 3.5 (Composition API) + Vite 6
- **Language:** TypeScript 5.6
- **UI Components:** PrimeVue 4 + PrimeIcons + CSG Design System
- **State Management:** Pinia 2.3
- **HTTP Client:** Axios with auto-proxying

## Key Screens
1. **Product Pricing:** Overview cards, retail vs original ticket, active promotional campaign schedule, and savings badge.
2. **Colorway Pricing:** Table with expandable accordion child rows showing UPC pricing inline.
3. **UPC Pricing:** Searchable, colorway-filterable flat UPC view with origin badges (`UPC_SPECIFIC`, `COLORWAY_INHERITED`, `PRODUCT_INHERITED`, `BASE_TICKET`).

## Local Development
```bash
npm install
npm run dev
# Production build & TypeScript check:
npm run build
```
