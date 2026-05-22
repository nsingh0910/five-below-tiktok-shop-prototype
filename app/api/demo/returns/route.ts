import { NextResponse } from "next/server";
import { createReturnAndRefund } from "@/lib/mocks/tiktok";

export async function POST(request: Request) {
  const body = await request.json();
  const returnRequest = await createReturnAndRefund(body.orderId);
  return NextResponse.json({ ok: true, returnRequest });
}
