import { NextResponse } from "next/server";
import { fulfillOrder } from "@/lib/mocks/tiktok";

export async function POST(request: Request) {
  const body = await request.json();
  const fulfillment = await fulfillOrder(body.orderId);
  return NextResponse.json({ ok: true, fulfillment });
}
