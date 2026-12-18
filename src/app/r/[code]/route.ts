import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  context: { params: Promise<{ code: string }> },
) {
  const { code } = await context.params;
  const target = new URL("/waitlist", request.url);
  if (code?.trim()) {
    target.searchParams.set("ref", code.trim().toUpperCase());
  }
  return NextResponse.redirect(target, 307);
}
