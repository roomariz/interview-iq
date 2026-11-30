import { NextRequest, NextResponse } from "next/server";
import { ProxyError, proxyInterview } from "../../../../lib/proxy";
import { visitorTTL } from "../../../../lib/visitor";
export const runtime = "nodejs";
export const maxDuration = 300;
const cookie = "interviewiq_visitor";
export async function POST(request: NextRequest, context: { params: Promise<{ action: string }> }) {
  try {
    const { action } = await context.params;
    const result = await proxyInterview(request, action, request.cookies.get(cookie)?.value || "");
    const response = NextResponse.json(result.data, { headers: { "Cache-Control": "no-store" } });
    response.cookies.set(cookie, result.visitor, { httpOnly: true, secure: request.nextUrl.protocol === "https:",
      sameSite: "strict", path: "/", maxAge: visitorTTL });
    return response;
  } catch (error) {
    const status = error instanceof ProxyError ? error.status : 503;
    const message = error instanceof ProxyError ? error.message : "The interview service is unavailable.";
    return NextResponse.json({ error: { code: "request_failed", message } }, { status,
      headers: { "Cache-Control": "no-store" } });
  }
}
