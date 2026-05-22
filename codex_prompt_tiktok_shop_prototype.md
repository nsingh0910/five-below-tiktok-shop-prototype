Paste the following into Codex as the build spec.

# Build a working prototype for Five Below TikTok Shop + UGC storefront

Build a full-stack prototype for Five Below that combines:
1. a marketplace-style TikTok Shop integration thin slice, and
2. a TikTok UGC storefront demo on fivebelow.com.

This is a prototype only. Optimize for speed, clarity, and a convincing end-to-end demo. Use mocked external systems and sample data. Do not connect to real TikTok, OMS, ERP, WMS, payments, or middleware services.

## Product context

TikTok Shop must be treated like a marketplace-style channel, not a normal traffic redirect flow. In the target model, the customer checks out natively in TikTok, TikTok handles payments/fraud/settlement, the order is sent to Five Below for fulfillment, shipment status is pushed back to TikTok, and returns/refunds are handled within TikTok’s ecosystem.

The requirements discussed internally center on seller setup, product catalog sync, inventory accuracy, OMS order ingestion, fulfillment updates, returns/refunds, customer service, finance, and analytics.

A parallel concept also exists for a TikTok UGC integration on fivebelow.com that pulls TikTok content metadata, maps UGC to products, and exposes storefront-style experiences like trending content, creator pages, and shop-the-look flows.

## What to build

Create a working prototype with these major surfaces:

### 1. Admin console
Build an internal admin experience for managing the TikTok Shop channel. Include:
- seller account status
- business verification status
- catalog eligibility rules
- restricted/excluded product rules
- inventory sync status
- order ingestion status
- fulfillment push status
- return/refund queue
- low-stock and sync error alerts
- simple analytics dashboard

### 2. TikTok Shop integration simulator
Build a mocked TikTok Shop integration service that supports:
- seller account onboarding state
- product create/update/deactivate
- product review status
- inventory update events
- order webhook ingestion
- shipment confirmation back to TikTok
- cancellation handling
- returns/refunds handling
- payout/settlement simulation

### 3. UGC storefront demo
Build a fivebelow.com-style storefront demo that includes:
- trending TikTok content feed
- creator storefront page
- product detail module with related TikTok videos
- shop-the-look experience
- UGC-to-product mapping
- optional links from UGC items to mocked TikTok Shop listings

### 4. Demo data layer
Seed realistic sample data for:
- products across Five Below categories
- creators
- UGC videos
- TikTok product mappings
- inventory by location
- orders
- fulfillment events
- returns
- settlements
- operational alerts

## Recommended technical implementation

Use a modern JavaScript/TypeScript stack and keep setup simple.

Preferred default:
- Next.js with TypeScript for UI and API routes
- SQLite or Postgres-lite for local persistence
- Prisma or equivalent ORM
- Tailwind for fast UI
- a small mock event bus abstraction for inventory/order/shipment events
- local JSON fixtures or seed scripts for demo data

If you prefer a different but equivalent stack, keep the same product behavior and data model.

## Core prototype scope

### A. Seller onboarding and account setup
Represent the following states in the admin console:
- not started
- documentation pending
- submitted
- verified
- blocked

Model required business setup fields:
- legal business name
- EIN
- bank account placeholder
- return policy status
- trademark / brand verification documents
- carrier mapping status

The source material explicitly calls out seller verification, business setup, carrier mapping, and account readiness as required workstreams.

### B. Product catalog management
Build catalog workflows for:
- marking products as TikTok Shop eligible
- excluding restricted products/categories
- mapping product fields to TikTok-required fields
- submitting products for TikTok review
- tracking approved/rejected/pending review status
- bulk create/update/deactivate
- price updates
- image presence/quality indicators

Required product data should include at minimum:
- SKU
- product title
- description
- category
- price
- images
- variants
- status
- TikTok category mapping
- restricted-item flag
- UGC references

The draft requirements and epic both call for eligibility rules, field mapping, catalog sync, bulk updates, pricing sync, and review/rejection handling.

### C. Inventory synchronization
Build a mocked inventory sync engine that:
- tracks inventory by SKU
- supports multiple fulfillment locations
- exposes quantity reserved for TikTok Shop
- updates availability in near real time
- marks items out of stock when quantity hits zero
- creates low-stock alerts
- logs sync failures

Support these states:
- in sync
- pending update
- stale
- error
- out of stock

The requirements explicitly call for fast inventory sync, multi-location handling, oversell prevention, out-of-stock status updates, and low-stock alerting.

### D. Order ingestion and fulfillment
Build a mocked OMS flow that:
- receives TikTok Shop orders
- places orders into an initial hold state
- releases orders to fulfillment
- assigns warehouse/location
- creates shipment records
- pushes tracking/status updates back to TikTok
- supports seller-initiated cancellation
- supports split shipment and partial shipment scenarios in the data model, even if UI support is basic

Suggested order statuses:
- received
- on hold
- ready for fulfillment
- picking
- packed
- shipped
- delivered
- cancelled
- return requested
- refunded

The internal draft specifies OMS ingestion, a hold window, TikTok-native payment handling, shipment confirmation back to TikTok, seller cancellations, and future support for different fulfillment models.

### E. Returns, refunds, and settlement simulation
Build prototype support for:
- return request creation
- approval / rejection
- refund initiation
- refund completion
- seller health impact flags
- payout ledger
- settlement summary by period

Model a very simple finance view showing:
- gross sales
- refunds
- fees
- net payout
- pending payout
- exception items

This is important because TikTok Shop changes the commercial flow: TikTok handles payments and settlement, while returns/refunds and reconciliation are part of the channel model rather than FiveBelow.com checkout flows.

### F. UGC storefront
Build these customer-facing experiences:
- home page module for trending TikTok content
- creator storefront page with creator profile and linked products
- product detail page section showing related videos
- shop-the-look bundle/cart drawer
- CTA from UGC content into either fivebelow.com cart or mocked TikTok Shop listing modal

Each UGC item should store:
- TikTok video ID
- creator ID
- caption
- thumbnail/video asset
- trend score
- linked SKUs
- linked TikTok Shop product ID
- moderation status

The UGC integration concept explicitly calls for API ingestion of TikTok content metadata, UGC-to-product mapping, and storefront endpoints for trending, creator, and video-based shopping experiences.

### G. Analytics and operations dashboard
Build simple dashboards/cards for:
- live TikTok-eligible SKU count
- review approved vs rejected
- inventory sync health
- order volume
- average time from order to ship
- cancellations
- returns/refunds
- net payout estimate
- top UGC content by linked revenue
- top creators by conversion
- alert count

This aligns to the internal expectation that the channel support analytics/reporting plus operational visibility across catalog, fulfillment, finance, and customer support.

## Data model requirements

At minimum, create entities for:
- SellerAccount
- VerificationDocument
- CarrierMapping
- Product
- ProductVariant
- TikTokListing
- ProductReviewStatus
- InventoryPosition
- InventoryAllocation
- SyncEvent
- Order
- OrderLine
- Fulfillment
- Shipment
- ReturnRequest
- Refund
- SettlementBatch
- LedgerEntry
- Creator
- UGCAsset
- UGCProductLink
- OperationalAlert
- AuditLog

Include timestamps and status fields on all major entities.

## Mock integrations to implement

Create fake services or modules for:
- TikTok Seller Center
- TikTok Product API
- TikTok Inventory API
- TikTok Order webhook source
- TikTok Fulfillment API
- TikTok Returns/Refunds API
- OMS
- ERP/WMS inventory source
- Finance settlement feed

These can all be local mocks with seeded responses and no real credentials.

## User journeys to support

Implement these demoable flows end to end:

1. Merchandiser marks a product as TikTok eligible, maps attributes, submits it, and sees it become approved/rejected.
2. Inventory changes for a SKU and the TikTok listing availability updates.
3. A mocked TikTok Shop order arrives and appears in the OMS/admin queue.
4. Ops fulfills the order and shipment confirmation is pushed back to TikTok.
5. A return/refund is created and reflected in finance and seller health views.
6. A customer browses trending TikTok content on the UGC storefront, opens a creator page, clicks a product, and reaches either a mocked TikTok Shop listing view or a shop-the-look/cart experience.

## UI requirements

The app should feel like a polished internal demo, not a wireframe.
- responsive layout
- clear navigation between Admin and Storefront
- seeded charts/cards/tables
- status pills and alert banners
- usable empty/loading/error states
- audit/log drawer for sync events
- demo mode controls to trigger sample webhooks/events

Suggested nav:
- Dashboard
- Seller Setup
- Catalog
- Inventory
- Orders
- Returns
- Finance
- UGC
- Storefront Demo
- System Logs

## Non-goals

Do not implement:
- real TikTok auth
- real payment processing
- real fraud workflows
- real carrier APIs
- real middleware like Feedonomics or Pipe17
- real customer identity / loyalty integration
- internationalization
- in-store pickup
- full enterprise security hardening

The internal material notes that loyalty/unified identity and in-store pickup are out of scope for this effort, and that middleware exploration existed but should not block a prototype.

## Open questions to encode as assumptions

Because the source requirements leave several business details unresolved, implement these as clearly labeled assumptions/configuration values:
- payment auth vs capture timing
- exact settlement trigger
- required tracking events
- return approval SLA
- chargeback handling
- fraud liability rules
- partial shipment behavior

These are explicitly called out as unresolved design questions in the email thread.

## Deliverables

Produce:
1. full project structure
2. runnable local app
3. seed script
4. README with setup steps
5. architecture diagram in markdown
6. sample API contracts
7. demo script describing how to walk through the flows
8. clear TODO markers where real integrations would later replace mocks

## Acceptance criteria

The prototype is complete when:
- the app runs locally with one command or simple setup
- both Admin and Storefront areas are functional
- the six user journeys above can be demoed without external dependencies
- the system includes realistic data and state transitions
- UGC content is visibly tied to products
- TikTok Shop flows are represented as marketplace-native rather than standard ecommerce checkout
- all external systems are mocked cleanly and replaceably

Build the code now, not just the spec. If anything is ambiguous, choose the simplest implementation that preserves the business model above and document the assumption in the README.
