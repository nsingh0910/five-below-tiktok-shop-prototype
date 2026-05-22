# Architecture

This prototype is a local full-stack demo. Admin and Storefront surfaces share the same Next.js app, Prisma data model, SQLite database, mock services, and in-process event bus.

```mermaid
flowchart LR
  Admin["Admin Console\nDashboard, Seller, Catalog, Inventory, Orders, Returns, Finance, UGC, Logs"]
  Storefront["Storefront Demo\nTrending, Creator Pages, PDP UGC, Shop-the-Look"]
  API["Next.js API Routes\n/admin, /storefront, /demo"]
  DB[("SQLite\nPrisma Models")]
  Bus["Mock Event Bus\ncatalog, inventory, order, shipment, return, refund, settlement"]
  TikTok["Mock TikTok Services\nSeller, Product, Inventory, Orders, Fulfillment, Returns"]
  OMS["Mock OMS"]
  WMS["Mock ERP/WMS Inventory"]
  Finance["Mock Finance Settlement Feed"]

  Admin --> API
  Storefront --> API
  API --> DB
  API --> Bus
  Bus --> TikTok
  Bus --> OMS
  Bus --> WMS
  Bus --> Finance
  TikTok --> DB
  OMS --> DB
  WMS --> DB
  Finance --> DB
```

## Core Data Areas

- **Seller setup:** `SellerAccount`, `VerificationDocument`, and `CarrierMapping` track onboarding state, required business details, return policy readiness, brand verification, and carrier mapping.
- **Catalog:** `Product`, `ProductVariant`, `TikTokListing`, and `ProductReviewStatus` support eligibility, restricted item rules, TikTok category mapping, review status, price updates, and listing lifecycle.
- **Inventory:** `InventoryPosition`, `InventoryAllocation`, and `SyncEvent` track quantities by location, reserved TikTok units, sync status, out-of-stock state, low-stock alerts, and sync failures.
- **Orders and fulfillment:** `Order`, `OrderLine`, `Fulfillment`, and `Shipment` model TikTok-native paid orders, OMS hold/release, location assignment, split/partial shipment support, tracking, and TikTok fulfillment pushes.
- **Returns and finance:** `ReturnRequest`, `Refund`, `SettlementBatch`, and `LedgerEntry` model return approval/rejection, refund lifecycle, seller-health impact, payout summaries, fees, pending payout, and exceptions.
- **UGC:** `Creator`, `UGCAsset`, and `UGCProductLink` model TikTok content metadata, creator pages, moderation status, trend score, linked SKUs, and optional mocked TikTok Shop listing links.
- **Operations:** `OperationalAlert` and `AuditLog` provide alert banners, dashboard counts, sync logs, and the system log drawer.

## Event Flow

1. UI demo controls call API routes.
2. API routes validate simple prototype inputs and write state through Prisma.
3. Mock services emit events through the local event bus.
4. Event handlers update sync events, audit logs, operational alerts, and affected entities.
5. Dashboard and detail pages read the updated state from SQLite.

## Marketplace Channel Model

The prototype must not represent TikTok Shop as a standard ecommerce redirect. TikTok owns checkout, payment, fraud handling, customer payment status, returns/refunds experience, and settlement. Five Below owns catalog readiness, inventory accuracy, fulfillment execution, shipment confirmation, operations visibility, and reconciliation.

## Replaceability Guidelines

- Keep mock TikTok, OMS, WMS/ERP, and finance modules behind service functions.
- Keep API response shapes stable enough for the demo UI.
- Write audit logs for each state transition so later integration work has clear observability hooks.
- Mark real-integration replacement points with `TODO(real-integration)`.
