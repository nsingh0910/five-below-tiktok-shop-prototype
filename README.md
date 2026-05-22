# Five Below TikTok Shop + UGC Prototype

Polished local prototype for a Five Below TikTok Shop channel plus a TikTok UGC storefront demo. The prototype treats TikTok Shop as a marketplace channel: shoppers check out inside TikTok, TikTok handles payment/fraud/settlement, Five Below fulfills orders, and shipment/return/refund events flow back through mocked TikTok services.

This app uses mocked integrations and seeded data only. It does not connect to real TikTok, OMS, ERP, WMS, payment, carrier, middleware, or customer identity systems.

## Stack

- Next.js App Router with TypeScript
- Tailwind CSS
- Prisma with SQLite
- Local mock services for TikTok, OMS, WMS/ERP, and finance
- In-process mock event bus for catalog, inventory, order, fulfillment, return, refund, and settlement events

## Quick Start

```bash
npm install
npm run setup
npm run dev
```

Open `http://localhost:3005`. The prototype defaults to port `3005` so it can run alongside another app on `3000`.

`npm run setup` creates the local SQLite database from the Prisma schema, generates the Prisma client, and loads seed data. The setup script keeps generated database artifacts inside the project so it does not need global Prisma cache writes.

## Prototype Areas

- **Admin Console:** Dashboard, Seller Setup, Catalog, Inventory, Orders, Returns, Finance, UGC, and System Logs.
- **TikTok Shop Simulator:** Seller onboarding, product submission/review, inventory sync, order webhook ingestion, fulfillment push, cancellations, returns/refunds, and settlement simulation.
- **UGC Storefront:** Trending TikTok content, creator storefronts, product detail UGC modules, shop-the-look, cart drawer, and mocked TikTok Shop listing modal.

## Demo Journeys

1. **Catalog review:** Mark a product TikTok eligible, map required TikTok fields, submit it, and resolve the review as approved or rejected.
2. **Inventory sync:** Change inventory for a SKU, update listing availability, and generate low-stock or sync-error alerts when applicable.
3. **Order ingestion:** Trigger a mocked TikTok Shop order webhook and view the order in the Admin/OMS queue.
4. **Fulfillment push:** Release an order, assign a fulfillment location, create shipment/tracking, and push shipment status back to mocked TikTok.
5. **Return/refund:** Create a return/refund, update seller-health flags, and reflect the refund in finance and settlement views.
6. **UGC shopping:** Browse trending UGC, open a creator page, view linked products, and use either shop-the-look/cart or a mocked TikTok Shop listing CTA.

## Demo Data

Seed data should include:

- Five Below-style products across toys, beauty, tech, candy, room, sports, party, and seasonal categories
- Creators and TikTok-style UGC assets
- UGC-to-product links and TikTok listing mappings
- Multi-location inventory positions and TikTok allocations
- Orders, order lines, fulfillment events, split/partial shipment examples, returns, refunds, settlement batches, ledger entries, alerts, sync events, and audit logs

## Mocked Systems

All external integrations are replaceable local mocks:

- TikTok Seller Center
- TikTok Product API
- TikTok Inventory API
- TikTok Order webhook source
- TikTok Fulfillment API
- TikTok Returns/Refunds API
- OMS
- ERP/WMS inventory source
- Finance settlement feed

Mock modules should keep clear boundaries so real integrations can replace them later without rewriting the UI flows.

## Business Assumptions

- TikTok checkout, payment authorization/capture, fraud handling, and customer payment status are TikTok-native.
- Five Below receives paid marketplace orders for fulfillment.
- Shipment events pushed to TikTok are `ready_for_fulfillment`, `packed`, `shipped`, and `delivered`.
- Return approval SLA defaults to 48 hours.
- Settlement is simulated by period-based batches and ledger entries.
- Chargebacks and fraud liability are represented as finance and seller-health flags only.
- Partial and split shipments are represented in the data model and lightly surfaced in the UI.
- Generated local placeholder visuals are acceptable for product and UGC media.

## Non-Goals

- Real TikTok auth or credentials
- Real payment processing, fraud workflows, chargeback handling, or settlement movement
- Real carrier APIs
- Real OMS, ERP, WMS, Feedonomics, Pipe17, or other middleware integrations
- Real customer identity, loyalty, internationalization, or in-store pickup
- Full enterprise security hardening

## TODOs For Real Integration

- Replace TikTok mocks with Seller Center OAuth and official API clients.
- Replace seeded catalog export with governed product feed and approval workflows.
- Replace local inventory events with ERP/WMS source-of-truth inventory feeds.
- Replace mocked OMS with real order orchestration, hold windows, fulfillment routing, and cancellation rules.
- Replace shipment mocks with carrier-confirmed tracking events.
- Replace return/refund mocks with TikTok-native return/refund lifecycle handling.
- Replace settlement seed data with TikTok payout reports and reconciliation logic.
- Add production observability, access controls, data retention, and error recovery policies.

## Related Docs

- [Architecture](docs/architecture.md)
- [API Contracts](docs/api-contracts.md)
- [Demo Script](docs/demo-script.md)
