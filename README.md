# ⚡ Shop EZ — Full-CRUD E-Commerce Application

Shop EZ is a sleek, modern, and highly responsive frontend e-commerce storefront built using **React**, **React-Bootstrap**, and **React Router Dom**. The application integrates seamlessly with the public **FakeStore API** to manage full CRUD (Create, Read, Update, Delete) product lifecycle workflows, featuring polished layouts, dynamic data routing, and tactile, high-fidelity responsive components optimized for both desktop viewports and mobile touch devices.

---

## 🎨 Visual Interface & User Experience Design

- **Sleek Banner Framework**: Replaces bulky traditional navigational headers with clean, minimalistic breadcrumb-driven header banners that change active typography highlights dynamically to map user locations precisely.
- **Split-Screen Product Showcases**: High-resolution detail screens are engineered around a robust 50/50 split column framework, keeping content proportional, titles fully unabbreviated, and button layouts stable.
- **Custom Controlled Carousels**: Homepage banner slides are locked inside structural grid limits utilizing uniform pixel height boundaries and clean `object-fit: cover` image processing. Arrows and interactive indicator dots are custom positioned entirely outside of the slide boundaries for premium layout gutter alignment.
- **Tactile Touch Controls**: Mobile interactions isolate sticky hover defects by targeting mouse availability via media queries (`@media (hover: hover)`) while providing instant tactile responsive clicks via accelerated `:active` structural scale shifts (`transform: scale(0.96)`).
- **Defensive Intercept Modals**: Destructive workflows like record deletion are guarded behind state-driven confirmation overlays, preventing accidental database mutations while tracking dynamic error/success dialog messaging.

---

## 🛠️ Core Functional Architecture (Full CRUD)

1. **Browse Inventory (Read All)**: Queries the primary `/products` database endpoint using asynchronous `axios` data streaming and maps items cleanly across a fluidly breaking layout grid (`sm={12} md={6} lg={4} xl={3}`).
2. **View Individual Specifications (Read Single)**: Captures dynamic path strings using the `useParams` router hook to fetch unique item properties, mounting a custom CSS animated placeholder spinner while promise threads execute.
3. **Add New Product Profiles (Create)**: Houses fully tracked controlled state inputs inside an organized HTML data form. Collects textual fields, strips prices into precise floats (`parseFloat(price) || 0`), handles automated default image binding, and passes payloads downstream via `axios.post`.
4. **Edit Product Properties (Update)**: Captures dynamic entity IDs, triggers a background pre-population payload fetch via immediate lifecycle hooks (`useEffect`), mounts structural inputs with values, and synchronizes revisions upstream via `axios.put`.
5. **Remove Inventory Records (Delete)**: Executes transactional server clearances using `axios.delete`, catches response success states, pops a stylized dialog confirmation box, and holds routing processes until the user dismisses the success alert.

---

## 📁 Application File Tree Structure

```text
src/
├── components/
│   ├── AddNewProduct.jsx     # State-controlled formulation screen for creating products
│   ├── EditProduct.jsx       # Data pre-populated component to modify existing products
│   ├── HomePage.jsx          # Front landing view featuring custom managed responsive carousels
│   ├── NavBar.jsx            # Global fixed navigational component handling route jumps
│   ├── ProductDetails.jsx    # Split-screen presentation view with double-action modals
│   └── ProductList.jsx       # Grid catalog display featuring line-clamping safeguards
├── App.css                   # Custom global style sheet containing interactive theme overrides
├── App.jsx                   # Central application root handling structural routing mapping
└── main.jsx                  # Virtual DOM node mounting terminal entry point
```
