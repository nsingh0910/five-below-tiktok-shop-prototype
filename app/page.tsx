import Link from "next/link";
import { BarChart3, Store, Video } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f7f5fb]">
      <section className="mx-auto grid min-h-screen max-w-6xl items-center gap-8 px-6 py-12 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <div className="mb-4 inline-flex rounded-full bg-black px-4 py-2 text-sm font-bold text-white">Prototype mode</div>
          <h1 className="max-w-3xl text-5xl font-black leading-none tracking-normal text-[#15141a] md:text-7xl">
            Five Below TikTok Shop + UGC storefront
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5f5968]">
            A local demo of TikTok as a marketplace channel: TikTok-native checkout and settlement, Five Below fulfillment,
            mocked integration events, and shoppable TikTok content on a storefront experience.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="inline-flex items-center gap-2 rounded-md bg-[#ff2b8a] px-5 py-3 font-bold text-white" href="/admin">
              <BarChart3 size={20} /> Open Admin
            </Link>
            <Link className="inline-flex items-center gap-2 rounded-md border-2 border-[#15141a] bg-white px-5 py-3 font-bold text-[#15141a] shadow-sm transition hover:bg-[#15141a] hover:text-white" href="/storefront">
              <Store size={20} /> Open Storefront
            </Link>
          </div>
        </div>
        <div className="shadow-soft rounded-lg bg-white p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {["TikTok order webhook", "Catalog review", "Inventory push", "Refund + payout"].map((label, index) => (
              <div key={label} className={`min-h-44 rounded-md p-4 text-white ${index % 2 ? "video-cyan" : "video-pink"}`}>
                <Video />
                <div className="mt-16 text-2xl font-black">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
