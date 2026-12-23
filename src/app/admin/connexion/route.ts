import { NextResponse, type NextRequest } from "next/server";
import { startSession, verifyLoginToken } from "@/lib/admin/session";

export const dynamic = "force-dynamic";

/** Ouverture de session depuis le lien reçu par e-mail. */
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token") ?? "";
  if (!verifyLoginToken(token)) return NextResponse.redirect(new URL("/admin/login?lien=expire", req.url));
  await startSession();
  return NextResponse.redirect(new URL("/admin", req.url));
}
