"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  BadgeDollarSign,
  Boxes,
  CheckCircle2,
  ClipboardList,
  Factory,
  FileCheck2,
  HeartHandshake,
  Home,
  Loader2,
  PackageCheck,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  UserCheck,
  Video,
  XCircle,
  type LucideIcon,
} from "lucide-react";

type AdminSection =
  | "dashboard"
  | "seller-setup"
  | "catalog"
  | "inventory"
  | "orders"
  | "returns"
  | "finance"
  | "ugc"
  | "system-logs";

type Tone = "green" | "yellow" | "red" | "blue" | "gray" | "purple";

type ActionState = {
  label: string;
  status: "idle" | "running" | "done" | "error";
  message?: string;
};

const navItems = [
  { href: "/admin", label: "Dashboard", section: "dashboard", icon: Home },
  { href: "/admin/seller-setup", label: "Seller Setup", section: "seller-setup", icon: ShieldCheck },
  { href: "/admin/catalog", label: "Catalog", section: "catalog", icon: Boxes },
  { href: "/admin/inventory", label: "Inventory", section: "inventory", icon: Factory },
  { href: "/admin/orders", label: "Orders", section: "orders", icon: ClipboardList },
  { href: "/admin/returns", label: "Returns", section: "returns", icon: RotateCcw },
  { href: "/admin/finance", label: "Finance", section: "finance", icon: BadgeDollarSign },
  { href: "/admin/ugc", label: "UGC", section: "ugc", icon: Video },
  { href: "/admin/system-logs", label: "System Logs", section: "system-logs", icon: Settings2 },
] as const;

const products = [
  {
    sku: "FB-TY-1042",
    title: "Glow Bounce Ball 3-Pack",
    category: "Toys & Games",
    price: "$5.00",
    listing: "TT-FB-9001",
    review: "approved",
    eligibility: "eligible",
    image: "A",
    inventory: 184,
    ugc: 8,
  },
  {
    sku: "FB-BY-2208",
    title: "Cherry Pop Lip Gloss Set",
    category: "Beauty",
    price: "$4.25",
    listing: "TT-FB-9002",
    review: "pending",
    eligibility: "eligible",
    image: "B",
    inventory: 62,
    ugc: 14,
  },
  {
    sku: "FB-TC-3099",
    title: "LED Clip-On Selfie Light",
    category: "Tech",
    price: "$5.55",
    listing: "TT-FB-9003",
    review: "rejected",
    eligibility: "needs mapping",
    image: "C",
    inventory: 19,
    ugc: 5,
  },
  {
    sku: "FB-CN-7330",
    title: "Sour Belt Candy Tower",
    category: "Candy",
    price: "$3.75",
    listing: "Not submitted",
    review: "not submitted",
    eligibility: "restricted review",
    image: "D",
    inventory: 0,
    ugc: 3,
  },
];

const orders = [
  { id: "TTS-104839", customer: "TikTok buyer", status: "on hold", total: "$18.75", lines: 4, location: "Hold window", age: "9 min" },
  { id: "TTS-104821", customer: "TikTok buyer", status: "ready for fulfillment", total: "$11.10", lines: 2, location: "PA DC", age: "34 min" },
  { id: "TTS-104790", customer: "TikTok buyer", status: "shipped", total: "$24.40", lines: 5, location: "AZ DC", age: "2 hr" },
  { id: "TTS-104764", customer: "TikTok buyer", status: "return requested", total: "$5.55", lines: 1, location: "TikTok returns", age: "1 day" },
];

const inventory = [
  { sku: "FB-TY-1042", title: "Glow Bounce Ball 3-Pack", location: "PA DC", available: 112, reserved: 28, status: "in sync" },
  { sku: "FB-BY-2208", title: "Cherry Pop Lip Gloss Set", location: "AZ DC", available: 34, reserved: 12, status: "pending update" },
  { sku: "FB-TC-3099", title: "LED Clip-On Selfie Light", location: "PA DC", available: 7, reserved: 6, status: "stale" },
  { sku: "FB-CN-7330", title: "Sour Belt Candy Tower", location: "OH DC", available: 0, reserved: 0, status: "out of stock" },
];

const returns = [
  { id: "RET-7104", order: "TTS-104764", reason: "Damaged item", status: "approval pending", refund: "$5.55", health: "watch" },
  { id: "RET-7088", order: "TTS-104620", reason: "Wrong item", status: "approved", refund: "$8.50", health: "normal" },
  { id: "RET-7042", order: "TTS-104511", reason: "No longer wanted", status: "refunded", refund: "$4.25", health: "normal" },
];

const ugcAssets = [
  { id: "739018224", creator: "Maya Finds", caption: "Five under-five desk glow up", score: 98, skus: "3 SKUs", revenue: "$2.8k", status: "approved" },
  { id: "739018228", creator: "Jay Shops", caption: "Candy wall haul challenge", score: 91, skus: "5 SKUs", revenue: "$1.9k", status: "approved" },
  { id: "739018231", creator: "Nina DIY", caption: "Dorm shelf reset", score: 86, skus: "4 SKUs", revenue: "$1.4k", status: "needs review" },
];

const logs = [
  { time: "10:42 AM", type: "inventory.update", detail: "FB-BY-2208 reserved TikTok quantity changed from 8 to 12", status: "success" },
  { time: "10:38 AM", type: "order.webhook", detail: "Received mocked TikTok Shop order TTS-104839", status: "success" },
  { time: "10:31 AM", type: "catalog.review", detail: "TT-FB-9003 rejected: image quality below threshold", status: "warning" },
  { time: "10:22 AM", type: "settlement.feed", detail: "Created settlement batch SET-2026-W21", status: "success" },
  { time: "10:17 AM", type: "inventory.sync", detail: "OH DC quantity sync failed for FB-CN-7330", status: "error" },
];

const toneClasses: Record<Tone, string> = {
  green: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  yellow: "bg-amber-50 text-amber-800 ring-amber-200",
  red: "bg-rose-50 text-rose-700 ring-rose-200",
  blue: "bg-sky-50 text-sky-700 ring-sky-200",
  gray: "bg-slate-100 text-slate-700 ring-slate-200",
  purple: "bg-violet-50 text-violet-700 ring-violet-200",
};

function statusTone(status: string): Tone {
  const value = status.toLowerCase();
  if (value.includes("approved") || value.includes("verified") || value.includes("sync") || value.includes("shipped") || value.includes("success") || value.includes("refunded")) return "green";
  if (value.includes("pending") || value.includes("hold") || value.includes("watch") || value.includes("warning") || value.includes("ready") || value.includes("stale")) return "yellow";
  if (value.includes("rejected") || value.includes("blocked") || value.includes("error") || value.includes("out")) return "red";
  if (value.includes("review") || value.includes("submitted")) return "blue";
  return "gray";
}

function StatusPill({ children, tone }: { children: string; tone?: Tone }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${toneClasses[tone ?? statusTone(children)]}`}>
      {children}
    </span>
  );
}

function Card({ title, value, detail, icon: Icon, tone = "blue" }: { title: string; value: string; detail: string; icon: LucideIcon; tone?: Tone }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-bold text-slate-950">{value}</p>
        </div>
        <span className={`rounded-md p-2 ring-1 ${toneClasses[tone]}`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      <p className="mt-3 text-sm text-slate-600">{detail}</p>
    </section>
  );
}

function Panel({ title, eyebrow, action, children }: { title: string; eyebrow?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          {eyebrow ? <p className="text-xs font-semibold uppercase text-slate-500">{eyebrow}</p> : null}
          <h2 className="text-lg font-bold text-slate-950">{title}</h2>
        </div>
        {action}
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}

function DemoButton({ endpoint, label, payload }: { endpoint: string; label: string; payload?: Record<string, unknown> }) {
  const [state, setState] = useState<ActionState>({ label, status: "idle" });

  async function runAction() {
    setState({ label, status: "running", message: "Sending demo event..." });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload ?? {}),
      });
      if (!response.ok) throw new Error(`Demo endpoint returned ${response.status}`);
      setState({ label, status: "done", message: "Demo state updated. Refresh shared views if another worker owns the data layer." });
    } catch {
      setState({ label, status: "error", message: "Endpoint not wired yet. UI is ready for this API contract." });
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={runAction}
        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-slate-950 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-wait disabled:bg-slate-500"
        disabled={state.status === "running"}
      >
        {state.status === "running" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
        {label}
      </button>
      {state.message ? (
        <p className={`text-xs ${state.status === "error" ? "text-amber-700" : "text-slate-500"}`}>{state.message}</p>
      ) : null}
    </div>
  );
}

function DataTable({ columns, rows }: { columns: string[]; rows: Array<Array<ReactNode>> }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
            {columns.map((column) => (
              <th key={column} className="whitespace-nowrap px-3 py-2 font-semibold">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="align-top">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="whitespace-nowrap px-3 py-3 text-slate-700">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MiniBar({ label, value, tone = "blue" }: { label: string; value: number; tone?: Tone }) {
  const color = tone === "green" ? "bg-emerald-500" : tone === "yellow" ? "bg-amber-500" : tone === "red" ? "bg-rose-500" : "bg-sky-500";
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="text-slate-500">{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100">
        <div className={`h-2 rounded-full ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function Header({ section }: { section: AdminSection }) {
  const item = navItems.find((nav) => nav.section === section) ?? navItems[0];
  return (
    <header className="border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-sky-700">Five Below TikTok Shop Control Tower</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">{item.label}</h1>
          <p className="mt-1 max-w-3xl text-sm text-slate-600">
            Marketplace-native operations: TikTok owns checkout and settlement, Five Below manages catalog, inventory, fulfillment, returns visibility, and UGC commerce.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill tone="green">Demo mode active</StatusPill>
          <StatusPill tone="yellow">3 alerts</StatusPill>
          <Link href="/storefront" className="inline-flex min-h-10 items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Storefront Demo
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}

function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="border-b border-slate-200 bg-slate-950 text-white lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r">
      <div className="flex items-center gap-3 px-4 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-sky-400 font-black text-slate-950">5</div>
        <div>
          <p className="font-bold">Five Below</p>
          <p className="text-xs text-slate-300">TikTok channel prototype</p>
        </div>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-4 lg:block lg:space-y-1 lg:overflow-visible">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-h-10 shrink-0 items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold transition ${
                active ? "bg-white text-slate-950" : "text-slate-200 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

function Dashboard() {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card title="TikTok-eligible SKUs" value="428" detail="+31 since last catalog publish" icon={Boxes} tone="blue" />
        <Card title="Review approval rate" value="86%" detail="42 approved, 7 rejected, 11 pending" icon={FileCheck2} tone="green" />
        <Card title="Orders today" value="184" detail="Avg order-to-ship: 3.8 hours" icon={ShoppingBag} tone="purple" />
        <Card title="Net payout estimate" value="$18.4k" detail="$1.2k refunds, $2.6k TikTok fees" icon={BadgeDollarSign} tone="yellow" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <Panel
          title="Channel Health"
          eyebrow="Operations"
          action={<DemoButton endpoint="/api/demo/order-webhook" label="Trigger TikTok order webhook" payload={{ scenario: "new_order" }} />}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <MiniBar label="Inventory sync health" value={91} tone="green" />
            <MiniBar label="Fulfillment pushes accepted" value={96} tone="green" />
            <MiniBar label="Catalog review pass rate" value={86} tone="blue" />
            <MiniBar label="Return SLA compliance" value={74} tone="yellow" />
          </div>
        </Panel>
        <Panel title="Active Alerts" eyebrow="Needs attention">
          <div className="space-y-3">
            {[
              ["Low stock", "FB-TC-3099 has 7 available across eligible locations.", "yellow"],
              ["Sync error", "OH DC failed inventory sync for FB-CN-7330.", "red"],
              ["Catalog rejection", "TT-FB-9003 needs image quality remediation.", "red"],
            ].map(([title, detail, tone]) => (
              <div key={title} className="flex gap-3 rounded-md border border-slate-200 p-3">
                <AlertTriangle className={`mt-0.5 h-4 w-4 ${tone === "red" ? "text-rose-600" : "text-amber-600"}`} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">{title}</p>
                  <p className="text-sm text-slate-600">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <Panel title="Recent Marketplace Activity" eyebrow="Audit stream">
        <DataTable
          columns={["Time", "Event", "Detail", "Status"]}
          rows={logs.slice(0, 4).map((log) => [log.time, log.type, log.detail, <StatusPill key={log.status}>{log.status}</StatusPill>])}
        />
      </Panel>
    </div>
  );
}

function SellerSetup() {
  const fields = [
    ["Legal business name", "Five Below, Inc.", "verified"],
    ["EIN", "Masked tax ID on file", "verified"],
    ["Bank account placeholder", "Settlement account ending 2042", "submitted"],
    ["Return policy status", "TikTok-native return policy mapped", "verified"],
    ["Trademark / brand documents", "Five Below brand package", "documentation pending"],
    ["Carrier mapping", "UPS, FedEx, USPS mapped to TikTok codes", "verified"],
  ];
  return (
    <div className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
      <Panel title="Seller Account Readiness" eyebrow="Seller Center">
        <div className="space-y-4">
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-sm font-medium text-slate-500">Current state</p>
            <div className="mt-2 flex items-center gap-3">
              <StatusPill tone="green">verified</StatusPill>
              <span className="text-sm text-slate-600">Ready for controlled catalog expansion.</span>
            </div>
          </div>
          <DemoButton endpoint="/api/demo/seller-onboarding" label="Advance onboarding state" payload={{ nextState: "verified" }} />
        </div>
      </Panel>
      <Panel title="Business Setup Fields" eyebrow="Verification">
        <DataTable columns={["Field", "Value", "Status"]} rows={fields.map((field) => [field[0], field[1], <StatusPill key={field[2]}>{field[2]}</StatusPill>])} />
      </Panel>
    </div>
  );
}

function Catalog() {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card title="Eligible products" value="428" detail="Restricted categories automatically excluded" icon={CheckCircle2} tone="green" />
        <Card title="Pending review" value="11" detail="TikTok review simulator queue" icon={RefreshCw} tone="yellow" />
        <Card title="Rejected listings" value="7" detail="Most common issue: image quality" icon={XCircle} tone="red" />
      </div>
      <Panel
        title="Catalog Eligibility And Review"
        eyebrow="Product API"
        action={<DemoButton endpoint="/api/demo/catalog-review" label="Submit selected product" payload={{ sku: "FB-BY-2208", action: "submit_for_review" }} />}
      >
        <DataTable
          columns={["SKU", "Product", "Category", "Price", "Listing", "Review", "Eligibility", "UGC"]}
          rows={products.map((product) => [
            product.sku,
            <div key={product.sku} className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-sky-100 font-bold text-sky-800">{product.image}</span>
              <span className="font-semibold text-slate-900">{product.title}</span>
            </div>,
            product.category,
            product.price,
            product.listing,
            <StatusPill key={product.review}>{product.review}</StatusPill>,
            <StatusPill key={product.eligibility}>{product.eligibility}</StatusPill>,
            `${product.ugc} videos`,
          ])}
        />
      </Panel>
    </div>
  );
}

function Inventory() {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-4">
        <Card title="Locations" value="4" detail="PA, AZ, OH, TX fulfillment pools" icon={Factory} tone="blue" />
        <Card title="Reserved for TikTok" value="126" detail="Protected channel quantity" icon={PackageCheck} tone="purple" />
        <Card title="Low-stock SKUs" value="9" detail="Below TikTok safety threshold" icon={AlertTriangle} tone="yellow" />
        <Card title="Out of stock" value="3" detail="Listings marked unavailable" icon={XCircle} tone="red" />
      </div>
      <Panel
        title="Inventory Positions"
        eyebrow="ERP/WMS mock source"
        action={<DemoButton endpoint="/api/demo/inventory-sync" label="Simulate inventory change" payload={{ sku: "FB-TC-3099", delta: -6 }} />}
      >
        <DataTable
          columns={["SKU", "Product", "Location", "Available", "Reserved", "TikTok Status"]}
          rows={inventory.map((item) => [item.sku, item.title, item.location, item.available, item.reserved, <StatusPill key={item.status}>{item.status}</StatusPill>])}
        />
      </Panel>
    </div>
  );
}

function Orders() {
  return (
    <div className="space-y-5">
      <Panel
        title="OMS Marketplace Queue"
        eyebrow="TikTok order webhooks"
        action={
          <div className="flex flex-col gap-2 sm:flex-row">
            <DemoButton endpoint="/api/demo/order-webhook" label="Receive order" payload={{ scenario: "standard" }} />
            <DemoButton endpoint="/api/demo/fulfillment-push" label="Ship selected order" payload={{ orderId: "TTS-104821" }} />
          </div>
        }
      >
        <DataTable
          columns={["Order", "Customer", "Status", "Total", "Lines", "Assignment", "Age"]}
          rows={orders.map((order) => [order.id, order.customer, <StatusPill key={order.status}>{order.status}</StatusPill>, order.total, order.lines, order.location, order.age])}
        />
      </Panel>
      <Panel title="Fulfillment Contract" eyebrow="Shipment confirmation to TikTok">
        <div className="grid gap-3 md:grid-cols-4">
          {["ready_for_fulfillment", "packed", "shipped", "delivered"].map((event) => (
            <div key={event} className="rounded-md border border-slate-200 p-3">
              <Truck className="h-5 w-5 text-sky-700" aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold text-slate-900">{event}</p>
              <p className="mt-1 text-xs text-slate-500">Pushed to mocked TikTok Fulfillment API.</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function Returns() {
  return (
    <div className="space-y-5">
      <Panel
        title="Returns And Refund Queue"
        eyebrow="TikTok-native customer flow"
        action={<DemoButton endpoint="/api/demo/return-refund" label="Create return/refund" payload={{ orderId: "TTS-104764", amount: 5.55 }} />}
      >
        <DataTable
          columns={["Return", "Order", "Reason", "Status", "Refund", "Seller Health"]}
          rows={returns.map((item) => [item.id, item.order, item.reason, <StatusPill key={item.status}>{item.status}</StatusPill>, item.refund, <StatusPill key={item.health}>{item.health}</StatusPill>])}
        />
      </Panel>
      <div className="grid gap-4 sm:grid-cols-3">
        <Card title="Return SLA" value="48 hr" detail="Approval assumption for prototype" icon={HeartHandshake} tone="blue" />
        <Card title="Refunds this week" value="$1.2k" detail="Reflected in settlement ledger" icon={BadgeDollarSign} tone="yellow" />
        <Card title="Seller-health flags" value="2" detail="Finance visibility only, no real enforcement" icon={AlertTriangle} tone="red" />
      </div>
    </div>
  );
}

function Finance() {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <Card title="Gross sales" value="$22.2k" detail="Current settlement period" icon={BadgeDollarSign} tone="green" />
        <Card title="Refunds" value="$1.2k" detail="Approved and completed" icon={RotateCcw} tone="yellow" />
        <Card title="Fees" value="$2.6k" detail="Mock TikTok commission" icon={ClipboardList} tone="blue" />
        <Card title="Net payout" value="$18.4k" detail="Estimated, not real money movement" icon={CheckCircle2} tone="green" />
        <Card title="Exceptions" value="4" detail="Refund and settlement mismatches" icon={AlertTriangle} tone="red" />
      </div>
      <Panel
        title="Settlement Ledger"
        eyebrow="Finance settlement feed"
        action={<DemoButton endpoint="/api/demo/settlement" label="Generate settlement batch" payload={{ period: "2026-W21" }} />}
      >
        <DataTable
          columns={["Batch", "Period", "Gross", "Refunds", "Fees", "Net", "Status"]}
          rows={[
            ["SET-2026-W21", "May 18-24", "$22,210", "$1,245", "$2,620", "$18,345", <StatusPill key="pending payout">pending payout</StatusPill>],
            ["SET-2026-W20", "May 11-17", "$19,804", "$884", "$2,182", "$16,738", <StatusPill key="paid">paid</StatusPill>],
          ]}
        />
      </Panel>
    </div>
  );
}

function UgcAdmin() {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card title="Mapped UGC assets" value="146" detail="Videos connected to SKUs/listings" icon={Video} tone="purple" />
        <Card title="Top creator conversion" value="8.4%" detail="Maya Finds leads this period" icon={UserCheck} tone="green" />
        <Card title="Linked revenue" value="$9.7k" detail="Attribution estimate from UGC clicks" icon={Sparkles} tone="yellow" />
      </div>
      <Panel
        title="UGC-To-Product Mapping"
        eyebrow="Storefront content operations"
        action={<DemoButton endpoint="/api/demo/ugc-ingest" label="Ingest TikTok metadata" payload={{ source: "mock_feed" }} />}
      >
        <DataTable
          columns={["Video ID", "Creator", "Caption", "Trend Score", "Linked SKUs", "Revenue", "Moderation"]}
          rows={ugcAssets.map((asset) => [asset.id, asset.creator, asset.caption, asset.score, asset.skus, asset.revenue, <StatusPill key={asset.status}>{asset.status}</StatusPill>])}
        />
      </Panel>
    </div>
  );
}

function SystemLogs() {
  const [query, setQuery] = useState("");
  const filteredLogs = useMemo(() => logs.filter((log) => `${log.type} ${log.detail} ${log.status}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return (
    <div className="space-y-5">
      <Panel
        title="Sync And Audit Logs"
        eyebrow="Mock event bus"
        action={
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search logs"
              className="min-h-10 rounded-md border border-slate-300 pl-9 pr-3 text-sm outline-none ring-sky-500 focus:ring-2"
            />
          </label>
        }
      >
        <DataTable
          columns={["Time", "Type", "Detail", "Status"]}
          rows={filteredLogs.map((log) => [log.time, log.type, log.detail, <StatusPill key={log.status}>{log.status}</StatusPill>])}
        />
        {filteredLogs.length === 0 ? <p className="py-8 text-center text-sm text-slate-500">No log events match this filter.</p> : null}
      </Panel>
    </div>
  );
}

export function AdminConsole({ section }: { section: AdminSection }) {
  const content = {
    dashboard: <Dashboard />,
    "seller-setup": <SellerSetup />,
    catalog: <Catalog />,
    inventory: <Inventory />,
    orders: <Orders />,
    returns: <Returns />,
    finance: <Finance />,
    ugc: <UgcAdmin />,
    "system-logs": <SystemLogs />,
  }[section];

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="lg:flex">
        <Sidebar />
        <main className="min-w-0 flex-1">
          <Header section={section} />
          <div className="px-4 py-5 sm:px-6">{content}</div>
        </main>
      </div>
    </div>
  );
}
