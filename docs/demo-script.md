# Demo Script

Use this walkthrough to show the prototype end to end without external dependencies.

## 1. Open The Demo

1. Start the app with `npm run dev`.
2. Open `http://localhost:3000`.
3. Show the navigation between Admin and Storefront Demo.
4. Call out that all TikTok, OMS, WMS/ERP, finance, and carrier interactions are local mocks.

## 2. Admin Dashboard

1. Open **Dashboard**.
2. Review live TikTok-eligible SKU count, review approved/rejected counts, inventory sync health, order volume, cancellations, returns/refunds, net payout estimate, top UGC, top creators, and alert count.
3. Open the audit/log drawer or System Logs view to show recent seeded events.

## 3. Seller Setup

1. Open **Seller Setup**.
2. Show seller account state, business verification, legal business name, EIN placeholder, bank placeholder, return policy status, trademark/brand documents, and carrier mapping status.
3. Mention supported states: not started, documentation pending, submitted, verified, and blocked.

## 4. Catalog Review Flow

1. Open **Catalog**.
2. Pick a product that is not yet approved for TikTok Shop.
3. Mark it TikTok eligible.
4. Confirm TikTok category mapping and required field mapping.
5. Submit it for TikTok review.
6. Use the demo control to resolve the review as approved or rejected.
7. Confirm the listing status, review status, sync event, and audit log update.

Talking point: this is marketplace listing readiness, not a redirect to fivebelow.com checkout.

## 5. Inventory Sync Flow

1. Open **Inventory**.
2. Select a SKU with inventory across multiple fulfillment locations.
3. Trigger an inventory change.
4. Confirm reserved TikTok quantity and listing availability update.
5. Trigger a low-stock or sync-error scenario.
6. Confirm the low-stock or sync-error alert appears and the sync state changes.

Expected states include `in_sync`, `pending_update`, `stale`, `error`, and `out_of_stock`.

## 6. Order Ingestion Flow

1. Open **Orders**.
2. Use the demo control to trigger a mocked TikTok Shop order webhook.
3. Confirm the new TikTok order appears in the queue with payment already handled by TikTok.
4. Confirm initial status is `on_hold`.
5. Open order details and show order lines, buyer handle, source channel, and audit log.

Talking point: Five Below receives an already-paid marketplace order for fulfillment.

## 7. Fulfillment Push Flow

1. From the order detail view, release the order from hold.
2. Assign a fulfillment location.
3. Move the order through picking/packed if controls are available.
4. Create shipment tracking.
5. Push shipment confirmation to mocked TikTok.
6. Confirm order status, shipment record, sync event, and TikTok push indicator update.

Mention that the data model supports partial and split shipments, even if the UI only shows a simple example.

## 8. Return, Refund, And Finance Flow

1. Open **Returns**.
2. Create or select a return request for a TikTok order.
3. Approve the return and initiate/complete the refund.
4. Confirm seller-health impact flags if enabled.
5. Open **Finance**.
6. Confirm gross sales, refunds, fees, net payout, pending payout, exception items, settlement batch, and ledger entries update.

Talking point: returns/refunds and settlement live in the TikTok channel model rather than FiveBelow.com checkout.

## 9. UGC Storefront Flow

1. Open **Storefront Demo**.
2. Browse the trending TikTok content feed.
3. Open a creator storefront page.
4. Select a linked product.
5. Show the product detail page UGC module with related videos.
6. Open shop-the-look and add linked products to the cart drawer.
7. Open the mocked TikTok Shop listing modal from a UGC item.

Talking point: UGC assets store TikTok video ID, creator, caption, thumbnail, trend score, linked SKUs, moderation status, and optional TikTok listing ID.

## 10. Wrap-Up

Close by showing System Logs and the dashboard again. The main proof points are:

- Admin and Storefront share seeded local data.
- Marketplace-native TikTok Shop flows are represented end to end.
- UGC visibly maps creators and videos to products.
- All external systems are mocked and replaceable.
