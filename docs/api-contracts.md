# API Contracts

Representative API contracts for the prototype. Field names may be expanded by implementation, but the core marketplace-native behavior should remain stable.

## Catalog Review

`POST /api/admin/catalog/:productId/submit-review`

```json
{
  "eligible": true,
  "tiktokCategory": "Beauty & Personal Care > Nails",
  "mappedFields": {
    "title": "Glow Pop Nail Set",
    "description": "Five Below nail kit with bright colors",
    "price": 5.55
  }
}
```

Response:

```json
{
  "productId": "prod_001",
  "listingId": "tt_list_001",
  "reviewStatus": "pending",
  "syncEventId": "sync_101"
}
```

`POST /api/demo/catalog/:listingId/resolve-review`

```json
{
  "status": "approved",
  "reason": "Meets TikTok Shop category and image requirements"
}
```

## Inventory Sync

`POST /api/demo/inventory/update`

```json
{
  "sku": "FB-BEAUTY-NAIL-001",
  "locationCode": "FC-OH-01",
  "availableQuantity": 18,
  "reservedForTikTok": 4
}
```

Response:

```json
{
  "sku": "FB-BEAUTY-NAIL-001",
  "listingAvailability": "in_stock",
  "syncStatus": "in_sync",
  "alertsCreated": []
}
```

Failure or low-stock examples should return `syncStatus` values such as `pending_update`, `stale`, `error`, or `out_of_stock`.

## Order Webhook

`POST /api/demo/orders/tiktok-webhook`

```json
{
  "tiktokOrderId": "TT-100045",
  "buyerHandle": "@demo_buyer",
  "paymentStatus": "paid_by_tiktok",
  "lines": [
    {
      "sku": "FB-TECH-LIGHT-002",
      "quantity": 2,
      "unitPrice": 5.55
    }
  ]
}
```

Response:

```json
{
  "orderId": "ord_100045",
  "status": "on_hold",
  "source": "tiktok_shop",
  "auditLogId": "audit_201"
}
```

## Fulfillment Push

`POST /api/admin/orders/:orderId/release`

```json
{
  "fulfillmentLocation": "FC-OH-01"
}
```

Response:

```json
{
  "orderId": "ord_100045",
  "status": "ready_for_fulfillment",
  "fulfillmentId": "ful_001"
}
```

`POST /api/admin/orders/:orderId/ship`

```json
{
  "carrier": "UPS",
  "trackingNumber": "1ZMOCK12345",
  "lineIds": ["line_001"],
  "status": "shipped"
}
```

Response:

```json
{
  "shipmentId": "ship_001",
  "orderStatus": "shipped",
  "pushedToTikTok": true,
  "syncEventId": "sync_301"
}
```

## Returns And Refunds

`POST /api/demo/returns/create`

```json
{
  "orderId": "ord_100045",
  "lineId": "line_001",
  "reason": "Changed mind",
  "sellerHealthImpact": true
}
```

Response:

```json
{
  "returnRequestId": "ret_001",
  "status": "requested",
  "approvalDueHours": 48
}
```

`POST /api/admin/returns/:returnRequestId/approve-refund`

```json
{
  "refundAmount": 5.55,
  "refundReason": "TikTok return approved"
}
```

Response:

```json
{
  "returnStatus": "approved",
  "refundId": "ref_001",
  "refundStatus": "completed",
  "ledgerEntryId": "ledger_401"
}
```

## Settlement

`GET /api/admin/finance/settlements?period=2026-05`

Response:

```json
{
  "period": "2026-05",
  "grossSales": 842.25,
  "refunds": 37.75,
  "fees": 92.46,
  "netPayout": 712.04,
  "pendingPayout": 180.55,
  "exceptionItems": 3
}
```

## UGC Queries

`GET /api/storefront/ugc/trending`

Response:

```json
{
  "items": [
    {
      "tiktokVideoId": "735000111",
      "creatorId": "creator_mia",
      "caption": "Dorm glow-up under $20",
      "thumbnailUrl": "/demo-media/ugc/dorm-glow.png",
      "trendScore": 94,
      "moderationStatus": "approved",
      "linkedSkus": ["FB-ROOM-LAMP-004", "FB-TECH-LIGHT-002"],
      "linkedTikTokShopProductId": "tt_prod_004"
    }
  ]
}
```

`GET /api/storefront/creators/:creatorId`

Response:

```json
{
  "creator": {
    "id": "creator_mia",
    "handle": "@miafinds",
    "displayName": "Mia Finds",
    "bio": "Budget-friendly room, beauty, and candy hauls"
  },
  "videos": [],
  "linkedProducts": []
}
```
