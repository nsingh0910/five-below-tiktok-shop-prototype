import { NextResponse } from "next/server";
import { submitProductForReview } from "@/lib/mocks/tiktok";

export async function POST(request: Request) {
  const body = await request.json();
  const listing = await submitProductForReview(body.productId, body.status);
  return NextResponse.json({ ok: true, listing });
}
