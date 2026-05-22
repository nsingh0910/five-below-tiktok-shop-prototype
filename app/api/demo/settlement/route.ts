import { NextResponse } from "next/server";
import { simulateSettlement } from "@/lib/mocks/tiktok";

export async function POST() {
  const batch = await simulateSettlement();
  return NextResponse.json({ ok: true, batch });
}
