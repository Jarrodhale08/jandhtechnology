import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { HelperBoardRelatedLinks } from "@/components/helperboard/RelatedLinks";
import { HELPERBOARD_APP_URL } from "@/lib/helperboard";

// Sign-up confirmation emails land here, and the link can carry auth tokens.
// The page is static: it never reads, shows or sends the URL it was opened with.
export const metadata: Metadata = {
  title: "Email confirmed | HelperBoard | J&H Technology",
  description: "Your email is confirmed. Open HelperBoard and sign in.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function HelperBoardConfirmedPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-screen pt-32 pb-24 px-6">
        <article className="max-w-3xl mx-auto">
          <header className="mb-10">
            <p className="text-xs uppercase tracking-[0.25em] text-indigo-400 mb-4">HelperBoard</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Your email is confirmed</h1>
            <p className="text-lg text-[#c8c8d0] leading-relaxed">Open HelperBoard and sign in.</p>
          </header>

          <a
            href={HELPERBOARD_APP_URL}
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-lg transition-colors shadow-lg shadow-indigo-500/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Open HelperBoard
          </a>

          <p className="mt-6 text-[#c8c8d0] leading-relaxed">
            If HelperBoard isn&rsquo;t installed on this device, open HelperBoard on your phone and sign in
            there.
          </p>
          <HelperBoardRelatedLinks />
        </article>
      </main>
      <Footer />
    </>
  );
}
