import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const daysAgo = (days: number) => new Date(Date.now() - days * 24 * 60 * 60 * 1000);
const hoursFromNow = (hours: number) => new Date(Date.now() + hours * 60 * 60 * 1000);

async function main() {
  await prisma.auditLog.deleteMany();
  await prisma.operationalAlert.deleteMany();
  await prisma.uGCProductLink.deleteMany();
  await prisma.uGCAsset.deleteMany();
  await prisma.creator.deleteMany();
  await prisma.ledgerEntry.deleteMany();
  await prisma.settlementBatch.deleteMany();
  await prisma.refund.deleteMany();
  await prisma.returnRequest.deleteMany();
  await prisma.shipment.deleteMany();
  await prisma.fulfillment.deleteMany();
  await prisma.orderLine.deleteMany();
  await prisma.order.deleteMany();
  await prisma.syncEvent.deleteMany();
  await prisma.inventoryAllocation.deleteMany();
  await prisma.inventoryPosition.deleteMany();
  await prisma.productReviewStatus.deleteMany();
  await prisma.tikTokListing.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.carrierMapping.deleteMany();
  await prisma.verificationDocument.deleteMany();
  await prisma.sellerAccount.deleteMany();

  const seller = await prisma.sellerAccount.create({
    data: {
      legalBusinessName: "Five Below, Inc.",
      ein: "23-3044151",
      bankAccountPlaceholder: "TikTok settlement account ending 4405",
      returnPolicyStatus: "approved",
      trademarkStatus: "submitted",
      carrierMappingStatus: "mapped",
      status: "verified",
      sellerHealthScore: 94,
      documents: {
        create: [
          { type: "business_license", status: "approved", notes: "Seller Center verification accepted." },
          { type: "brand_trademark", status: "submitted", notes: "Awaiting final brand document review." }
        ]
      },
      carrierMappings: {
        create: [
          { fiveBelowCode: "UPS-G", tiktokCode: "UPS_GROUND", status: "active" },
          { fiveBelowCode: "FDX-H", tiktokCode: "FEDEX_HOME", status: "active" }
        ]
      }
    }
  });

  const products = await Promise.all([
    product("FB-TY-1001", "Glow Sketch Studio", "Neon gel pens, stickers, and doodle pad for late-night creativity.", "Toys & Games", 5.55, "bg-pop-pink", true, "Toys > Art Sets", false, "excellent"),
    product("FB-BE-2040", "Candy Cloud Lip Balm Trio", "Three scented lip balms with a glossy candy-cloud finish.", "Beauty", 4.25, "bg-mint", true, "Beauty > Lips", false, "good"),
    product("FB-TE-3302", "LED Phone Stand Speaker", "Compact phone stand with soft LED glow and mini speaker.", "Tech", 5.95, "bg-cyan", true, "Electronics > Phone Accessories", false, "excellent"),
    product("FB-RM-4451", "Dorm Glow Strip Lights", "Colorful peel-and-stick LED strip lights for shelves and desks.", "Room", 5.95, "bg-yellow", true, "Home > Lighting", false, "good"),
    product("FB-CN-5500", "Mega Sour Candy Mix", "A bold sour candy share bag for snack hauls and movie nights.", "Candy", 3.75, "bg-purple", true, "Food > Candy", false, "excellent"),
    product("FB-SP-8120", "Mini Pickleball Set", "Two compact paddles, two balls, and a carry pouch.", "Sports", 5.95, "bg-lime", false, null, false, "needs_more_images"),
    product("FB-PR-6670", "Confetti Party Cannon", "Handheld party popper for celebrations.", "Party", 4.95, "bg-orange", false, null, true, "good")
  ]);

  for (const p of products) {
    await prisma.productVariant.createMany({
      data: [
        { productId: p.id, sku: `${p.sku}-A`, name: "Color", value: "Assorted", status: "active" },
        { productId: p.id, sku: `${p.sku}-B`, name: "Pack", value: p.category === "Candy" ? "Share bag" : "Single", status: "active" }
      ]
    });
    await prisma.inventoryPosition.createMany({
      data: [
        { productId: p.id, locationCode: "PHL-DC", onHand: p.sku.endsWith("5500") ? 4 : 38, reservedTikTok: p.tiktokEligible ? 8 : 0, available: p.sku.endsWith("5500") ? 2 : 30, status: p.sku.endsWith("5500") ? "stale" : "in_sync" },
        { productId: p.id, locationCode: "DFW-DC", onHand: p.sku.endsWith("3302") ? 0 : 24, reservedTikTok: p.tiktokEligible ? 5 : 0, available: p.sku.endsWith("3302") ? 0 : 19, status: p.sku.endsWith("3302") ? "out_of_stock" : "in_sync" }
      ]
    });
    if (p.tiktokEligible) {
      await prisma.tikTokListing.create({
        data: {
          productId: p.id,
          tiktokProductId: `TT-${p.sku}`,
          status: "active",
          reviewStatus: p.sku.endsWith("2040") ? "pending" : "approved",
          availability: p.sku.endsWith("3302") ? 30 : 49,
          price: p.price,
          lastSyncedAt: daysAgo(0)
        }
      });
      await prisma.productReviewStatus.create({
        data: {
          productId: p.id,
          status: p.sku.endsWith("2040") ? "pending" : "approved",
          reason: p.sku.endsWith("2040") ? "TikTok category review in progress." : null,
          reviewedAt: p.sku.endsWith("2040") ? null : daysAgo(2)
        }
      });
    }
  }

  const creatorA = await prisma.creator.create({
    data: { handle: "glowupgia", displayName: "Gia Glow", bio: "Beauty and dorm glow finds under $6.", avatar: "avatar-pink", conversionRate: 8.7, linkedRevenue: 1840 }
  });
  const creatorB = await prisma.creator.create({
    data: { handle: "snackdash", displayName: "Milo Snacks", bio: "Candy hauls, desk toys, and chaotic taste tests.", avatar: "avatar-cyan", conversionRate: 6.3, linkedRevenue: 1225 }
  });

  const [lip, tech, room, candy, toy] = await Promise.all([
    prisma.product.findUniqueOrThrow({ where: { sku: "FB-BE-2040" } }),
    prisma.product.findUniqueOrThrow({ where: { sku: "FB-TE-3302" } }),
    prisma.product.findUniqueOrThrow({ where: { sku: "FB-RM-4451" } }),
    prisma.product.findUniqueOrThrow({ where: { sku: "FB-CN-5500" } }),
    prisma.product.findUniqueOrThrow({ where: { sku: "FB-TY-1001" } })
  ]);

  await ugc("735000111", creatorA.id, "Dorm desk glow-up with a $5 LED find and candy lip balm finish.", "video-pink", 94, "approved", "TT-FB-RM-4451", 912000, 980, [room.id, lip.id]);
  await ugc("735000222", creatorB.id, "Sour candy ranking before the movie starts.", "video-yellow", 88, "approved", "TT-FB-CN-5500", 621000, 720, [candy.id]);
  await ugc("735000333", creatorA.id, "Tiny speaker, huge desk vibe.", "video-cyan", 82, "approved", "TT-FB-TE-3302", 455000, 510, [tech.id, room.id]);
  await ugc("735000444", creatorB.id, "The art kit that saved my rainy Saturday.", "video-lime", 76, "approved", "TT-FB-TY-1001", 301000, 360, [toy.id]);

  const order = await prisma.order.create({
    data: {
      tiktokOrderId: "TT-ORDER-90041",
      status: "on_hold",
      customerHandle: "@sparklecart",
      holdUntil: hoursFromNow(3),
      subtotal: 15.65,
      fees: 1.42,
      lines: {
        create: [
          { productId: lip.id, quantity: 2, unitPrice: 4.25, status: "reserved" },
          { productId: candy.id, quantity: 1, unitPrice: 3.75, status: "reserved" }
        ]
      }
    }
  });

  await prisma.order.create({
    data: {
      tiktokOrderId: "TT-ORDER-90039",
      status: "shipped",
      customerHandle: "@deskfinds",
      assignedLocation: "PHL-DC",
      subtotal: 11.90,
      fees: 1.01,
      lines: { create: [{ productId: tech.id, quantity: 2, unitPrice: 5.95, status: "shipped" }] },
      fulfillments: {
        create: {
          locationCode: "PHL-DC",
          status: "shipped",
          splitGroup: "A",
          shipments: { create: { trackingNumber: "1ZFBTIKTOK42", carrier: "UPS", status: "shipped", pushedToTikTok: true, shippedAt: daysAgo(1) } }
        }
      }
    }
  });

  const ret = await prisma.returnRequest.create({
    data: { orderId: order.id, status: "pending", reason: "Customer selected wrong scent.", sellerHealthImpact: false }
  });
  await prisma.refund.create({ data: { returnRequestId: ret.id, status: "initiated", amount: 4.25, initiatedAt: daysAgo(0) } });

  const batch = await prisma.settlementBatch.create({
    data: { periodStart: daysAgo(7), periodEnd: daysAgo(1), status: "pending", grossSales: 4380.25, refunds: 184.75, fees: 391.12, netPayout: 3804.38, pendingPayout: 1460.50 }
  });
  await prisma.ledgerEntry.createMany({
    data: [
      { settlementBatchId: batch.id, type: "sale", description: "TikTok Shop gross merchandise sales", amount: 4380.25, status: "posted" },
      { settlementBatchId: batch.id, type: "refund", description: "Approved returns and refunds", amount: -184.75, status: "posted" },
      { settlementBatchId: batch.id, type: "fee", description: "Marketplace referral and transaction fees", amount: -391.12, status: "posted" }
    ]
  });

  await prisma.operationalAlert.createMany({
    data: [
      { type: "inventory", severity: "warning", title: "Mega Sour Candy Mix low stock", message: "PHL-DC available quantity is below TikTok reserve threshold.", status: "open" },
      { type: "catalog", severity: "info", title: "Candy Cloud Lip Balm Trio pending review", message: "TikTok category mapping is waiting on review.", status: "open" },
      { type: "sync", severity: "critical", title: "DFW tech inventory out of stock", message: "LED Phone Stand Speaker has zero available at DFW-DC.", status: "open" }
    ]
  });

  await prisma.syncEvent.createMany({
    data: [
      { type: "catalog", source: "Five Below PIM", target: "TikTok Product API", status: "success", message: "Bulk listing sync completed for 5 SKUs." },
      { type: "inventory", source: "ERP/WMS", target: "TikTok Inventory API", status: "warning", message: "Candy low-stock threshold reached." },
      { type: "order", source: "TikTok Webhook", target: "OMS", status: "success", message: "Order TT-ORDER-90041 ingested and placed on hold." },
      { type: "settlement", source: "TikTok Settlement Feed", target: "Finance", status: "success", message: "Settlement batch staged for reconciliation." }
    ]
  });
  await prisma.auditLog.create({ data: { actor: "seed", action: "bootstrap", entity: "SellerAccount", entityId: seller.id, message: "Seeded verified TikTok Shop seller account." } });
}

async function product(sku: string, title: string, description: string, category: string, price: number, image: string, eligible: boolean, mapping: string | null, restricted: boolean, imageQuality: string) {
  return prisma.product.create({
    data: { sku, title, description, category, price, image, status: "active", tiktokEligible: eligible, tiktokCategoryMapping: mapping, restricted, imageQuality }
  });
}

async function ugc(tiktokVideoId: string, creatorId: string, caption: string, thumbnail: string, trendScore: number, moderationStatus: string, linkedTikTokProductId: string, views: number, linkedRevenue: number, productIds: string[]) {
  const asset = await prisma.uGCAsset.create({
    data: { tiktokVideoId, creatorId, caption, thumbnail, trendScore, moderationStatus, linkedTikTokProductId, views, linkedRevenue }
  });
  await prisma.uGCProductLink.createMany({
    data: productIds.map((productId, position) => ({ ugcAssetId: asset.id, productId, position }))
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
