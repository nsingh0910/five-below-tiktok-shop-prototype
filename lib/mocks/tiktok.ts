import { prisma } from "@/lib/db";
import { audit, publishEvent } from "@/lib/events";

export async function submitProductForReview(productId: string, forcedStatus?: "approved" | "rejected" | "pending") {
  const product = await prisma.product.findUniqueOrThrow({ where: { id: productId } });
  const status = forcedStatus ?? (product.restricted || product.imageQuality === "needs_more_images" ? "rejected" : "approved");
  const reason = status === "rejected" ? "Restricted category or missing image quality requirements." : status === "pending" ? "TikTok manual review is still pending." : null;

  await prisma.product.update({
    where: { id: productId },
    data: { tiktokEligible: true, tiktokCategoryMapping: product.tiktokCategoryMapping ?? `${product.category} > General` }
  });

  await prisma.productReviewStatus.create({
    data: { productId, status, reason, reviewedAt: status === "pending" ? null : new Date() }
  });

  const listing = await prisma.tikTokListing.upsert({
    where: { tiktokProductId: `TT-${product.sku}` },
    update: { status: status === "approved" ? "active" : "review_hold", reviewStatus: status, price: product.price, lastSyncedAt: new Date() },
    create: {
      productId,
      tiktokProductId: `TT-${product.sku}`,
      status: status === "approved" ? "active" : "review_hold",
      reviewStatus: status,
      availability: 0,
      price: product.price,
      lastSyncedAt: new Date()
    }
  });

  await publishEvent({
    type: "catalog",
    source: "Five Below PIM",
    target: "TikTok Product API",
    status,
    message: `${product.sku} submitted to TikTok review and resolved as ${status}.`,
    payload: { productId, listingId: listing.id }
  });
  await audit("demo-admin", "submit_review", "Product", productId, `Submitted ${product.sku} to TikTok review.`);
  return listing;
}

export async function pushInventory(productId: string, locationCode: string, onHand: number) {
  const product = await prisma.product.findUniqueOrThrow({ where: { id: productId }, include: { listings: true } });
  const reservedTikTok = Math.min(Math.max(Math.floor(onHand * 0.2), 0), 12);
  const available = Math.max(onHand - reservedTikTok, 0);
  const status = available === 0 ? "out_of_stock" : available < 8 ? "stale" : "in_sync";

  const position = await prisma.inventoryPosition.upsert({
    where: { id: `${productId}:${locationCode}` },
    update: { onHand, reservedTikTok, available, status },
    create: { id: `${productId}:${locationCode}`, productId, locationCode, onHand, reservedTikTok, available, status }
  });

  const totalAvailable = await prisma.inventoryPosition.aggregate({ where: { productId }, _sum: { available: true } });
  await prisma.tikTokListing.updateMany({
    where: { productId },
    data: { availability: totalAvailable._sum.available ?? 0, status: (totalAvailable._sum.available ?? 0) === 0 ? "out_of_stock" : "active", lastSyncedAt: new Date() }
  });

  if (available < 8) {
    await prisma.operationalAlert.create({
      data: {
        type: "inventory",
        severity: available === 0 ? "critical" : "warning",
        title: `${product.title} ${available === 0 ? "out of stock" : "low stock"}`,
        message: `${locationCode} has ${available} units available after TikTok reserve.`,
        status: "open"
      }
    });
  }

  await publishEvent({
    type: "inventory",
    source: "ERP/WMS",
    target: "TikTok Inventory API",
    status,
    message: `${product.sku} inventory pushed from ${locationCode}: ${available} available.`,
    payload: { productId, locationCode, onHand, available }
  });
  await audit("demo-admin", "inventory_push", "Product", productId, `Updated ${product.sku} inventory for ${locationCode}.`);
  return position;
}

export async function receiveTikTokOrder() {
  const products = await prisma.product.findMany({ where: { tiktokEligible: true }, take: 2 });
  const subtotal = products.reduce((sum, product) => sum + product.price, 0);
  const order = await prisma.order.create({
    data: {
      tiktokOrderId: `TT-ORDER-${Math.floor(90000 + Math.random() * 9999)}`,
      status: "on_hold",
      customerHandle: "@demohaul",
      holdUntil: new Date(Date.now() + 3 * 60 * 60 * 1000),
      subtotal,
      fees: Number((subtotal * 0.09).toFixed(2)),
      lines: { create: products.map((product) => ({ productId: product.id, quantity: 1, unitPrice: product.price, status: "reserved" })) }
    }
  });
  await publishEvent({ type: "order", source: "TikTok Webhook", target: "OMS", status: "success", message: `${order.tiktokOrderId} ingested and placed on hold.`, payload: { orderId: order.id } });
  await audit("TikTok webhook", "order_ingested", "Order", order.id, `${order.tiktokOrderId} received from TikTok Shop.`);
  return order;
}

export async function fulfillOrder(orderId: string) {
  const order = await prisma.order.update({ where: { id: orderId }, data: { status: "shipped", assignedLocation: "PHL-DC" } });
  const fulfillment = await prisma.fulfillment.create({
    data: {
      orderId,
      locationCode: "PHL-DC",
      status: "shipped",
      splitGroup: "A",
      shipments: {
        create: {
          trackingNumber: `1ZFB${Math.floor(100000 + Math.random() * 899999)}`,
          carrier: "UPS",
          status: "shipped",
          pushedToTikTok: true,
          shippedAt: new Date()
        }
      }
    },
    include: { shipments: true }
  });
  await prisma.orderLine.updateMany({ where: { orderId }, data: { status: "shipped" } });
  await publishEvent({ type: "fulfillment", source: "OMS", target: "TikTok Fulfillment API", status: "success", message: `${order.tiktokOrderId} shipment confirmation pushed to TikTok.`, payload: { orderId, tracking: fulfillment.shipments[0]?.trackingNumber } });
  await audit("ops-demo", "fulfill_order", "Order", orderId, `Shipment pushed to TikTok for ${order.tiktokOrderId}.`);
  return fulfillment;
}

export async function createReturnAndRefund(orderId: string) {
  const order = await prisma.order.findUniqueOrThrow({ where: { id: orderId } });
  const amount = Number(Math.min(order.subtotal, order.subtotal / 2).toFixed(2));
  const ret = await prisma.returnRequest.create({
    data: { orderId, status: "approved", reason: "TikTok customer return request approved in demo.", sellerHealthImpact: true, decidedAt: new Date() }
  });
  await prisma.refund.create({ data: { returnRequestId: ret.id, status: "completed", amount, initiatedAt: new Date(), completedAt: new Date() } });
  await prisma.order.update({ where: { id: orderId }, data: { status: "refunded", refundTotal: { increment: amount } } });
  const seller = await prisma.sellerAccount.findFirst();
  if (seller) await prisma.sellerAccount.update({ where: { id: seller.id }, data: { sellerHealthScore: { decrement: 1 } } });
  await publishEvent({ type: "return", source: "TikTok Returns/Refunds API", target: "Finance", status: "success", message: `${order.tiktokOrderId} refund completed for ${amount}.`, payload: { orderId, amount } });
  await audit("support-demo", "refund_completed", "Order", orderId, `Refund completed inside TikTok ecosystem.`);
  return ret;
}

export async function simulateSettlement() {
  const orders = await prisma.order.findMany();
  const grossSales = orders.reduce((sum, order) => sum + order.subtotal, 0);
  const refunds = orders.reduce((sum, order) => sum + order.refundTotal, 0);
  const fees = Number((grossSales * 0.087).toFixed(2));
  const batch = await prisma.settlementBatch.create({
    data: {
      periodStart: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      periodEnd: new Date(),
      status: "pending",
      grossSales,
      refunds,
      fees,
      netPayout: Number((grossSales - refunds - fees).toFixed(2)),
      pendingPayout: Number(((grossSales - refunds - fees) * 0.35).toFixed(2))
    }
  });
  await publishEvent({ type: "settlement", source: "TikTok Settlement Feed", target: "Finance", status: "success", message: "Settlement batch regenerated for demo reconciliation.", payload: { batchId: batch.id } });
  return batch;
}
