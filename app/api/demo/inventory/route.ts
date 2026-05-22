import { NextResponse } from "next/server";
import { pushInventory } from "@/lib/mocks/tiktok";

export async function POST(request: Request) {
  const body = await request.json();
  const position = await pushInventory(body.productId, body.locationCode ?? "PHL-DC", Number(body.onHand ?? 5));
  return NextResponse.json({ ok: true, position });
}
