import type { Metadata } from "next";
import { AppPageView, appPageMetadata } from "@/components/apps/AppPage";

// Smart App Banner on this route even before launch (Safari shows nothing until the listing is live).
// Set through `other`, not `itunes`: the root layout's `other` carries the Slang Decoder banner, and only
// replacing `other` keeps the page to a single apple-itunes-app tag.
export const metadata: Metadata = {
  ...appPageMetadata("dear-kiddo"),
  other: { "apple-itunes-app": "app-id=6850465858" },
};

export default function DearKiddoPage() {
  return <AppPageView slug="dear-kiddo" />;
}
