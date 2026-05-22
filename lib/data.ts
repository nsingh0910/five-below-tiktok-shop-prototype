import { prisma } from "@/lib/db";

export async function getAdminData() {
  const [
    seller,
    products,
    listings,
    inventory,
    orders,
    returns,
    settlements,
    creators,
    ugcAssets,
    alerts,
    syncEvents,
    auditLogs
  ] = await Promise.all([
    prisma.sellerAccount.findFirst({ include: { documents: true, carrierMappings: true } }),
    prisma.product.findMany({ include: { listings: true, reviews: { orderBy: { createdAt: "desc" }, take: 1 }, inventory: true, ugcLinks: { include: { ugcAsset: true } } }, orderBy: { title: "asc" } }),
    prisma.tikTokListing.findMany({ include: { product: true } }),
    prisma.inventoryPosition.findMany({ include: { product: true }, orderBy: [{ status: "asc" }, { locationCode: "asc" }] }),
    prisma.order.findMany({ include: { lines: { include: { product: true } }, fulfillments: { include: { shipments: true } }, returns: { include: { refunds: true } } }, orderBy: { createdAt: "desc" } }),
    prisma.returnRequest.findMany({ include: { order: true, refunds: true }, orderBy: { createdAt: "desc" } }),
    prisma.settlementBatch.findMany({ include: { entries: true }, orderBy: { createdAt: "desc" } }),
    prisma.creator.findMany({ include: { assets: true }, orderBy: { linkedRevenue: "desc" } }),
    prisma.uGCAsset.findMany({ include: { creator: true, productLinks: { include: { product: true } } }, orderBy: { trendScore: "desc" } }),
    prisma.operationalAlert.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.syncEvent.findMany({ orderBy: { createdAt: "desc" }, take: 40 }),
    prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 40 })
  ]);

  const approved = listings.filter((listing) => listing.reviewStatus === "approved").length;
  const rejected = listings.filter((listing) => listing.reviewStatus === "rejected").length;
  const orderVolume = orders.length;
  const shippedOrders = orders.filter((order) => order.status === "shipped" || order.status === "delivered").length;
  const latestSettlement = settlements[0];

  return {
    seller,
    products,
    listings,
    inventory,
    orders,
    returns,
    settlements,
    creators,
    ugcAssets,
    alerts,
    syncEvents,
    auditLogs,
    metrics: {
      eligibleSkuCount: products.filter((product) => product.tiktokEligible).length,
      approved,
      rejected,
      pendingReview: listings.filter((listing) => listing.reviewStatus === "pending").length,
      inventoryHealthy: inventory.filter((position) => position.status === "in_sync").length,
      inventoryAtRisk: inventory.filter((position) => position.status !== "in_sync").length,
      orderVolume,
      shippedOrders,
      cancellations: orders.filter((order) => order.status === "cancelled").length,
      returnCount: returns.length,
      refundTotal: returns.flatMap((item) => item.refunds).reduce((sum, refund) => sum + refund.amount, 0),
      netPayout: latestSettlement?.netPayout ?? 0,
      pendingPayout: latestSettlement?.pendingPayout ?? 0,
      alertCount: alerts.filter((alert) => alert.status === "open").length,
      avgShipHours: shippedOrders > 0 ? 18 : 0
    }
  };
}

export async function getStorefrontData() {
  const [assets, creators, products] = await Promise.all([
    prisma.uGCAsset.findMany({ include: { creator: true, productLinks: { include: { product: { include: { listings: true } } } } }, orderBy: { trendScore: "desc" } }),
    prisma.creator.findMany({ include: { assets: { include: { productLinks: { include: { product: true } } } } }, orderBy: { linkedRevenue: "desc" } }),
    prisma.product.findMany({ where: { tiktokEligible: true }, include: { listings: true, ugcLinks: { include: { ugcAsset: { include: { creator: true } } } } }, orderBy: { title: "asc" } })
  ]);
  return { assets, creators, products };
}
