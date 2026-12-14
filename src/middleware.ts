import { NextResponse, type NextRequest } from "next/server";
import { caseHref } from "@/content/kb";

/**
 * Permanent redirects from the old bilingual site (/es/…, /en/…) to the new pages, so old links
 * and search results keep working.
 */
const RENAMED: Record<string, string> = { "firu-walk": "firuwalk" };

export function middleware(req: NextRequest) {
  const [, , section, key] = req.nextUrl.pathname.split("/");
  let to = "/";
  if (section === "servicios") to = "/work/";
  else if (section === "proyectos") to = key ? caseHref(RENAMED[key] ?? key) : "/work/";
  else if (section === "colegios" || section === "restaurantes") to = "/work/";
  else if (section === "contacto") to = "/book/";
  else if (section === "nosotros") to = "/process/";
  const [path, hash] = to.split("#");
  const url = req.nextUrl.clone();
  url.pathname = path;
  url.search = "";
  url.hash = hash ? `#${hash}` : "";
  return NextResponse.redirect(url, 308);
}

export const config = { matcher: ["/es", "/en", "/es/:path*", "/en/:path*"] };
