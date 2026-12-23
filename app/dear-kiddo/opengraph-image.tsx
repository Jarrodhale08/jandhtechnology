import { OG_SIZE } from "@/components/OgCard";
import { appOgImage } from "@/components/apps/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Dear Kiddo: a private parent journal for iPhone and iPad, made into print-ready keepsake books";

export default function Image() {
  return appOgImage("dear-kiddo");
}
