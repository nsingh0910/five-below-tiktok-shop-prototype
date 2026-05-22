import { NextResponse } from "next/server";
import { receiveTikTokOrder } from "@/lib/mocks/tiktok";

export async function POST() {
  const order = await receiveTikTokOrder();
  return NextResponse.json({ ok: true, order });
}
