import { NextRequest } from "next/server";
import { generatePet } from "@/lib/petgen";
import { renderBadgeSvg, renderMiniBadgeSvg } from "@/lib/svg";

export async function GET(
  request: NextRequest,
  { params }: { params: { username: string } }
) {
  const username = decodeURIComponent(params.username).replace(
    /[^a-zA-Z0-9_-]/g,
    ""
  );
  if (!username) {
    return new Response("Missing username", { status: 400 });
  }

  const pet = generatePet(username);
  const style = request.nextUrl.searchParams.get("style");
  const svg =
    style === "mini"
      ? renderMiniBadgeSvg(username, pet)
      : renderBadgeSvg(username, pet);

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
