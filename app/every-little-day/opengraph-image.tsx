import { OG_SIZE } from "@/components/OgCard";
import { appOgImage } from "@/components/apps/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Every Little Day: a daily journal for parents, made into books and a look-back calendar";

export default function Image() {
  return appOgImage("every-little-day");
}
