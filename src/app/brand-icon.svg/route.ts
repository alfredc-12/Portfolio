import { monogram } from "@/data/monogram";

export const dynamic = "force-static";

export function GET() {
  const mark = Object.values(monogram).map((contour) => `<path d="${contour}"/>`).join("");
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#08090c"/><g fill="#f5f5f3" transform="translate(6 15.35) scale(.068)">${mark}</g></svg>`,
    { headers: { "Content-Type": "image/svg+xml" } },
  );
}
