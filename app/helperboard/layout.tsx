import type { Metadata } from "next";
import type { ReactNode } from "react";

// The root layout's Safari banner advertises Slang Decoder. HelperBoard has no
// App Store ID yet, so its pages show no app banner; an empty value renders no tag.
export const metadata: Metadata = {
  other: { "apple-itunes-app": [] },
};

export default function HelperBoardLayout({ children }: { children: ReactNode }) {
  return children;
}
