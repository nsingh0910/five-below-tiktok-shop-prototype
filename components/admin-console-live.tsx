import Link from "next/link";
import { AlertTriangle, BadgeDollarSign, Bell, Boxes, ClipboardList, Factory, HelpCircle, Home, RotateCcw, Search, Settings2, ShieldCheck, ShoppingBag, UserCircle, Video } from "lucide-react";
import { getAdminData } from "@/lib/data";
import { money, number, shortDate, titleCase } from "@/lib/format";
import { DemoAction } from "@/components/admin-actions";

type Section = "dashboard" | "seller-setup" | "catalog" | "inventory" | "orders" | "returns" | "finance" | "ugc" | "system-logs";

const nav = [
  ["dashboard", "/admin", "Dashboard", Home],
  ["seller-setup", "/admin/seller-setup", "Seller Setup", ShieldCheck],
  ["catalog", "/admin/catalog", "Catalog", Boxes],
  ["inventory", "/admin/inventory", "Inventory", Factory],
  ["orders", "/admin/orders", "Orders", ClipboardList],
  ["returns", "/admin/returns", "Returns", RotateCcw],
  ["finance", "/admin/finance", "Finance", BadgeDollarSign],
  ["ugc", "/admin/ugc", "UGC", Video],
  ["system-logs", "/admin/system-logs", "System Logs", Settings2]
] as const;

export async function AdminConsoleLive({ section }: { section: Section }) {
  const data = await getAdminData();
  const firstProduct = data.products[0];
  const lowStockProduct = data.products.find((product) => product.inventory.some((position) => position.available < 8)) ?? firstProduct;
  const firstOrder = data.orders[0];
  const shippableOrder = data.orders.find((order) => !["shipped", "delivered", "cancelled", "refunded"].includes(order.status)) ?? firstOrder;

  return (
    <main className="min-h-screen bg-[#f8fafc] text-[#1c1b1b]">
      <div className="grid lg:grid-cols-[260px_1fr]">
        <aside className="border-r border-[#c1c6d3] bg-white p-4 lg:sticky lg:top-0 lg:min-h-screen">
          <Link href="/" className="mb-8 flex items-center gap-3 rounded-lg bg-white p-2 text-[#005daa] transition hover:bg-[#f0edec]">
            <span><strong className="block text-3xl font-black leading-none text-current">TikTok Shop</strong><strong className="block text-3xl font-black leading-none text-current">Admin</strong><small className="mt-2 block text-xs font-black uppercase tracking-normal text-[#414751]">Five Below Merchant</small></span>
          </Link>
          <nav className="grid gap-1">
            {nav.map(([id, href, label, Icon]) => (
              <Link key={id} href={href} className={`flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm font-black ${section === id ? "bg-[#005daa] text-white" : "text-[#414751] hover:bg-[#f0edec] hover:text-[#005daa]"}`}>
                <Icon className="h-5 w-5" /> {label}
              </Link>
            ))}
          </nav>
          <Link href="/storefront" className="mt-8 flex min-h-11 items-center gap-2 rounded-lg border border-[#c1c6d3] px-3 py-2 text-sm font-black text-[#1c1b1b] hover:border-[#005daa] hover:text-[#005daa]">
            <ShoppingBag className="h-4 w-4" /> Storefront Demo
          </Link>
        </aside>
        <section>
          <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#c1c6d3] bg-white/95 px-4 py-3 backdrop-blur md:px-8">
            <label className="flex min-h-11 w-full max-w-xl items-center gap-3 rounded-full bg-[#f0edec] px-4 text-sm font-semibold text-[#414751]">
              <Search className="h-5 w-5" />
              <span>Search SKUs, orders, or creators...</span>
            </label>
            <div className="flex items-center gap-3 text-[#1c1b1b]">
              <Bell className="h-5 w-5" />
              <HelpCircle className="h-5 w-5" />
              <UserCircle className="h-6 w-6" />
            </div>
          </div>
          <div className="p-4 md:p-8">
          <Header section={section} alertCount={data.metrics.alertCount} />
          {section === "dashboard" && (
            <div className="grid gap-4">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <Metric label="TikTok eligible SKUs" value={number(data.metrics.eligibleSkuCount)} detail={`${data.metrics.approved} approved, ${data.metrics.pendingReview} pending`} />
                <Metric label="Inventory health" value={`${data.metrics.inventoryHealthy}/${data.inventory.length}`} detail={`${data.metrics.inventoryAtRisk} positions need attention`} />
                <Metric label="Order volume" value={number(data.metrics.orderVolume)} detail={`${data.metrics.shippedOrders} shipped, ${data.metrics.cancellations} cancelled`} />
                <Metric label="Net payout estimate" value={money(data.metrics.netPayout)} detail={`${money(data.metrics.pendingPayout)} pending payout`} />
              </div>
              <Panel title="Demo mode controls">
                <div className="flex flex-wrap gap-3">
                  {firstProduct && <DemoAction label="Submit catalog review" endpoint="/api/demo/catalog" payload={{ productId: firstProduct.id, status: "approved" }} />}
                  {lowStockProduct && <DemoAction label="Push low inventory" endpoint="/api/demo/inventory" payload={{ productId: lowStockProduct.id, locationCode: "PHL-DC", onHand: 3 }} />}
                  <DemoAction label="Receive TikTok order" endpoint="/api/demo/orders" />
                  {shippableOrder && <DemoAction label="Fulfill order" endpoint="/api/demo/fulfillment" payload={{ orderId: shippableOrder.id }} />}
                  {firstOrder && <DemoAction label="Create refund" endpoint="/api/demo/returns" payload={{ orderId: firstOrder.id }} />}
                  <DemoAction label="Run settlement" endpoint="/api/demo/settlement" />
                </div>
              </Panel>
              <div className="grid gap-4 xl:grid-cols-2">
                <Alerts alerts={data.alerts} />
                <Events events={data.syncEvents.slice(0, 6)} />
              </div>
            </div>
          )}
          {section === "seller-setup" && (
            <div className="grid gap-4 xl:grid-cols-2">
              <Panel title="Seller account readiness">
                <dl className="grid gap-3 text-sm">
                  <Row label="Legal business name" value={data.seller?.legalBusinessName ?? "Not configured"} />
                  <Row label="EIN" value={data.seller?.ein ?? "Missing"} />
                  <Row label="Bank placeholder" value={data.seller?.bankAccountPlaceholder ?? "Missing"} />
                  <Row label="Seller status" value={titleCase(data.seller?.status ?? "not_started")} pill />
                  <Row label="Return policy" value={titleCase(data.seller?.returnPolicyStatus ?? "pending")} pill />
                  <Row label="Trademark docs" value={titleCase(data.seller?.trademarkStatus ?? "pending")} pill />
                  <Row label="Carrier mapping" value={titleCase(data.seller?.carrierMappingStatus ?? "pending")} pill />
                  <Row label="Seller health" value={`${data.seller?.sellerHealthScore ?? 0}/100`} />
                </dl>
              </Panel>
              <Panel title="Verification documents">
                <Table headers={["Type", "Status", "Notes"]} rows={(data.seller?.documents ?? []).map((doc) => [titleCase(doc.type), <Pill key={doc.id} value={doc.status} />, doc.notes ?? ""])} />
              </Panel>
            </div>
          )}
          {section === "catalog" && (
            <Panel title="TikTok catalog">
              <Table headers={["SKU", "Title", "Category", "Price", "Mapping", "Review", "Action"]} rows={data.products.map((product) => [
                product.sku,
                product.title,
                product.category,
                money(product.price),
                product.tiktokCategoryMapping ?? "Needs mapping",
                <Pill key={`${product.id}-pill`} value={product.listings[0]?.reviewStatus ?? product.reviews[0]?.status ?? "not_submitted"} />,
                <DemoAction key={product.id} label="Submit" endpoint="/api/demo/catalog" payload={{ productId: product.id, status: product.restricted ? "rejected" : "approved" }} />
              ])} />
            </Panel>
          )}
          {section === "inventory" && (
            <Panel title="Inventory by fulfillment location">
              <Table headers={["SKU", "Product", "Location", "On hand", "Reserved", "Available", "Status", "Demo"]} rows={data.inventory.map((position) => [
                position.product.sku,
                position.product.title,
                position.locationCode,
                number(position.onHand),
                number(position.reservedTikTok),
                number(position.available),
                <Pill key={position.id} value={position.status} />,
                <DemoAction key={`${position.id}-action`} label="Sync" endpoint="/api/demo/inventory" payload={{ productId: position.productId, locationCode: position.locationCode, onHand: Math.max(position.onHand - 6, 0) }} />
              ])} />
            </Panel>
          )}
          {section === "orders" && (
            <Panel title="TikTok Shop OMS queue">
              <div className="mb-4"><DemoAction label="Trigger order webhook" endpoint="/api/demo/orders" /></div>
              <Table headers={["Order", "Customer", "Status", "Total", "Hold until", "Location", "Action"]} rows={data.orders.map((order) => [
                order.tiktokOrderId,
                order.customerHandle,
                <Pill key={order.id} value={order.status} />,
                money(order.subtotal),
                shortDate(order.holdUntil),
                order.assignedLocation ?? "Hold window",
                <DemoAction key={`${order.id}-fulfill`} label="Fulfill" endpoint="/api/demo/fulfillment" payload={{ orderId: order.id }} />
              ])} />
            </Panel>
          )}
          {section === "returns" && (
            <Panel title="Returns and refunds">
              {firstOrder && <div className="mb-4"><DemoAction label="Create return/refund" endpoint="/api/demo/returns" payload={{ orderId: firstOrder.id }} /></div>}
              <Table headers={["Order", "Reason", "Status", "Refunds", "Seller health"]} rows={data.returns.map((ret) => [
                ret.order.tiktokOrderId,
                ret.reason,
                <Pill key={ret.id} value={ret.status} />,
                money(ret.refunds.reduce((sum, refund) => sum + refund.amount, 0)),
                ret.sellerHealthImpact ? "Impact flag" : "No flag"
              ])} />
            </Panel>
          )}
          {section === "finance" && (
            <div className="grid gap-4">
              <div className="grid gap-4 md:grid-cols-4">
                <Metric label="Gross sales" value={money(data.settlements[0]?.grossSales ?? 0)} detail="TikTok marketplace sales" />
                <Metric label="Refunds" value={money(data.settlements[0]?.refunds ?? 0)} detail="Handled in TikTok ecosystem" />
                <Metric label="Fees" value={money(data.settlements[0]?.fees ?? 0)} detail="Marketplace fees" />
                <Metric label="Net payout" value={money(data.settlements[0]?.netPayout ?? 0)} detail="Estimated settlement" />
              </div>
              <Panel title="Settlement ledger">
                <div className="mb-4"><DemoAction label="Regenerate settlement" endpoint="/api/demo/settlement" /></div>
                <Table headers={["Type", "Description", "Amount", "Status"]} rows={(data.settlements[0]?.entries ?? []).map((entry) => [titleCase(entry.type), entry.description, money(entry.amount), <Pill key={entry.id} value={entry.status} />])} />
              </Panel>
            </div>
          )}
          {section === "ugc" && (
            <Panel title="UGC-to-product mapping">
              <Table headers={["Video", "Creator", "Caption", "Trend", "Products", "Revenue", "Moderation"]} rows={data.ugcAssets.map((asset) => [
                asset.tiktokVideoId,
                asset.creator.handle,
                asset.caption,
                String(asset.trendScore),
                asset.productLinks.map((link) => link.product.sku).join(", "),
                money(asset.linkedRevenue),
                <Pill key={asset.id} value={asset.moderationStatus} />
              ])} />
            </Panel>
          )}
          {section === "system-logs" && (
            <div className="grid gap-4 xl:grid-cols-2">
              <Events events={data.syncEvents} />
              <Panel title="Audit log">
                <Table headers={["Actor", "Action", "Entity", "Message", "Time"]} rows={data.auditLogs.map((log) => [log.actor, titleCase(log.action), log.entity, log.message, shortDate(log.createdAt)])} />
              </Panel>
            </div>
          )}
          </div>
        </section>
      </div>
    </main>
  );
}

function Header({ section, alertCount }: { section: string; alertCount: number }) {
  return (
    <header className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-sm font-black uppercase text-[#005daa]">Marketplace-native prototype</p>
        <h1 className="text-3xl font-black text-[#1c1b1b]">{titleCase(section)}</h1>
        <p className="mt-1 max-w-4xl text-[#414751]">TikTok owns checkout, payments, returns/refunds, and settlement; Five Below fulfills and syncs channel operations.</p>
      </div>
      <div className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#c1c6d3] bg-white px-4 py-2 text-sm font-black text-[#1c1b1b]">
        <AlertTriangle className="h-4 w-4 text-[#e6007e]" /> {alertCount} open alerts
      </div>
    </header>
  );
}

function Metric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return <section className="rounded-lg border border-[#c1c6d3] bg-white p-5"><p className="text-xs font-black uppercase text-[#414751]">{label}</p><p className="mt-2 text-3xl font-black text-[#1c1b1b]">{value}</p><p className="mt-2 text-sm text-[#414751]">{detail}</p></section>;
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="overflow-hidden rounded-lg border border-[#c1c6d3] bg-white"><div className="border-b border-[#e5e2e1] px-5 py-4"><h2 className="text-xl font-black text-[#1c1b1b]">{title}</h2></div><div className="p-5">{children}</div></section>;
}

function Pill({ value }: { value: string }) {
  const normalized = value.toLowerCase();
  const classes = normalized.includes("error") || normalized.includes("rejected") || normalized.includes("out") || normalized.includes("critical")
    ? "bg-rose-50 text-rose-700 ring-rose-200"
    : normalized.includes("pending") || normalized.includes("stale") || normalized.includes("hold") || normalized.includes("warning")
      ? "bg-amber-50 text-amber-800 ring-amber-200"
      : "bg-emerald-50 text-emerald-700 ring-emerald-200";
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-black ring-1 ${classes}`}>{titleCase(value)}</span>;
}

function Row({ label, value, pill }: { label: string; value: string; pill?: boolean }) {
  return <div className="flex items-center justify-between gap-4 border-b border-[#e5e2e1] pb-2"><dt className="text-[#414751]">{label}</dt><dd className="font-black">{pill ? <Pill value={value} /> : value}</dd></div>;
}

function Table({ headers, rows }: { headers: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead><tr>{headers.map((header) => <th className="border-b border-[#e5e2e1] bg-[#f6f3f2] px-3 py-3 text-xs font-black uppercase text-[#414751]" key={header}>{header}</th>)}</tr></thead>
        <tbody>{rows.map((row, index) => <tr key={index} className="border-b border-[#e5e2e1]">{row.map((cell, cellIndex) => <td className="px-3 py-4 align-middle font-medium" key={cellIndex}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function Alerts({ alerts }: { alerts: Awaited<ReturnType<typeof getAdminData>>["alerts"] }) {
  return <Panel title="System Health & Alerts"><div className="grid gap-3">{alerts.map((alert) => <div className="rounded-lg border border-[#e5e2e1] p-4" key={alert.id}><div className="flex items-center justify-between gap-3"><strong>{alert.title}</strong><Pill value={alert.severity} /></div><p className="mt-1 text-sm text-[#414751]">{alert.message}</p></div>)}</div></Panel>;
}

function Events({ events }: { events: Awaited<ReturnType<typeof getAdminData>>["syncEvents"] }) {
  return <Panel title="Sync and integration events"><div className="grid gap-3">{events.map((event) => <div className="rounded-lg border border-[#e5e2e1] p-4" key={event.id}><div className="flex items-center justify-between gap-3"><strong>{event.source} {"->"} {event.target}</strong><Pill value={event.status} /></div><p className="mt-1 text-sm text-[#414751]">{event.message}</p><p className="mt-1 text-xs text-[#727782]">{shortDate(event.createdAt)}</p></div>)}</div></Panel>;
}
