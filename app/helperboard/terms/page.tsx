import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LegalHeader, LegalP, LegalSection } from "@/components/legal";
import { HelperBoardRelatedLinks } from "@/components/helperboard/RelatedLinks";
import {
  HELPERBOARD_EMAIL,
  HELPERBOARD_POLICY_DATE,
  HELPERBOARD_POLICY_VERSION,
  TERMS_PAGE,
  TERMS_SECTIONS,
} from "@/lib/helperboard";

const LINK = "text-indigo-300 hover:text-indigo-200 underline underline-offset-2";
const DESCRIPTION =
  "The Terms of Service for HelperBoard by J & H Technology LLC: the same Terms you agree to in the app, version 2026-12-08.";

export const metadata: Metadata = {
  title: "Terms of Service | HelperBoard | J&H Technology",
  description: DESCRIPTION,
  alternates: { canonical: "https://www.jandhtechnology.com/helperboard/terms" },
  openGraph: {
    title: "Terms of Service | HelperBoard | J&H Technology",
    description: DESCRIPTION,
    url: "https://www.jandhtechnology.com/helperboard/terms",
    siteName: "J&H Technology",
    type: "article",
  },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  const [number, ...rest] = title.split(". ");
  return (
    <LegalSection id={`section-${number}`} number={number} title={rest.join(". ")}>
      {children}
    </LegalSection>
  );
}

function withPrivacyLink(text: string) {
  const phrase = "our Privacy Policy";
  const at = text.indexOf(phrase);
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <a className={LINK} href="/helperboard/privacy">
        {phrase}
      </a>
      {text.slice(at + phrase.length)}
    </>
  );
}

export default function HelperBoardTermsPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-screen pt-32 pb-24 px-6">
        <article className="max-w-3xl mx-auto">
          <LegalHeader
            eyebrow="HelperBoard"
            title="HelperBoard Terms of Service"
            lastUpdated={HELPERBOARD_POLICY_DATE}
            effectiveDate={HELPERBOARD_POLICY_DATE}
            version={HELPERBOARD_POLICY_VERSION}
          />

          <div className="space-y-5">
            <LegalP>{TERMS_PAGE.intro}</LegalP>
            <div role="note" aria-label="Important notice" className="rounded-xl border border-amber-400/40 bg-amber-400/[0.06] p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-amber-300 mb-2">Important Notice</p>
              <p className="text-amber-100 leading-relaxed">{TERMS_PAGE.notice}</p>
            </div>
            <LegalP emphasis>{TERMS_PAGE.agreement}</LegalP>
          </div>

          {TERMS_SECTIONS.map((section) => (
            <Section key={section.title} title={section.title}>
              {section.paragraphs.map((p, idx) =>
                p.kind === "subheading" ? (
                  <h3 key={idx} className="text-base md:text-lg font-semibold text-white">
                    {p.text}
                  </h3>
                ) : (
                  <LegalP key={idx}>{section.title === "6. Privacy" ? withPrivacyLink(p.text) : p.text}</LegalP>
                ),
              )}
            </Section>
          ))}

          <Section title={TERMS_PAGE.contactTitle}>
            <LegalP>{TERMS_PAGE.contact}</LegalP>
            <LegalP>
              <a className={LINK} href={`mailto:${HELPERBOARD_EMAIL}`}>
                {HELPERBOARD_EMAIL}
              </a>
            </LegalP>
          </Section>
          <HelperBoardRelatedLinks current="/helperboard/terms" />
        </article>
      </main>
      <Footer />
    </>
  );
}
