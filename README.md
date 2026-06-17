# DECODE Admin - Responsive E-Commerce Admin Dashboard

A production-quality E-Commerce Admin Dashboard built from scratch using pure vanilla web standards.

## Core Features
1.  **Dashboard Overview**: Fast loading KPI indicators, daily revenue charts, status breakdown, and recent orders log quick-look.
2.  **Orders Management**: Advanced table representation supporting multi-column sorting (by Price/Date), multi-attribute query searching, status/payment filters, pagination, and a layout collapse card view for mobile.
3.  **Analytics Center**: Interactive custom data visualizer utilizing pure CSS and JS gradients/grids without external charting libraries.
4.  **Customer Profiles**: Summarized statistics of customer lifetime spend, shopper activity levels, order counts, and last purchase logs.
5.  **Settings Preferences**: Custom Theme Switcher supporting Sand/Ocean aesthetics, Dark/Light modes with persistency in LocalStorage, profile settings forms, and toggles for notifications.

---

## Technical Specifications & Architecture

### Mobile-First Design & Layout
*   Built entirely on a **Mobile-First** approach.
*   **CSS Grid** manages overall page containers, column structures, and grid systems.
*   **Flexbox** handles layout component alignings, navigation links, and item details.
*   Transitions automatically:
    *   **Mobile (<768px)**: Bottom sticky navigation bar and card-grid lists for tables.
    *   **Tablet (768px - 1023px)**: Left-docked navigation sidebar, header search inputs, and hybrid grid layouts.
    *   **Desktop (1024px+)**: Full data tables, wide grid alignments, and expanded navigation items.

### Manual CSS Charts
*   **Revenue Trend**: Flexbox containers where heights of bars are adjusted dynamically via Javascript calculation.
*   **Status/Payment Distribution**: Designed using HTML circular layouts powered by Javascript-calculated CSS `conic-gradients`.
*   **Category Performance**: Dynamic progress bars utilizing percentage values adjusted in inline styles.

### Accessibility (A11y) & SEO
*   Uses semantic HTML5 containers exclusively (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`) to prevent structural "div soup".
*   Keyboard accessible layout with explicit `tabindex` and `aria-label` labels.
*   Maintains strict Open Graph metadata structures.
*   Skeleton loaders present during initial data loading states to enhance perceived user performance.

---

## How to Run the Project
Simply open `index.html` in any modern web browser. 

```bash
# Optional: Spin up a quick local python server to avoid CORS constraints in certain browsers
python -m http.server 8000
```
Then navigate to `http://localhost:8000`.
