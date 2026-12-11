import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LegalHeader, LegalP, LegalSection } from "@/components/legal";
import { CareShiftRelatedLinks } from "@/components/careshift/RelatedLinks";
import {
  CARESHIFT_EMAIL,
  CARESHIFT_POLICY_DATE,
  CARESHIFT_POLICY_VERSION,
  TERMS_PAGE,
  TERMS_SECTIONS,
} from "@/lib/careshift";

const LINK = "text-indigo-300 hover:text-indigo-200 underline underline-offset-2";
const DESCRIPTION =
  "The Terms of Service for CareShift by J & H Technology LLC: the same Terms you agree to in the app, version 2026-12-08.";

export const metadata: Metadata = {
  title: "Terms of Service | CareShift | J&H Technology",
  description: DESCRIPTION,
  alternates: { canonical: "https://www.jandhtechnology.com/careshift/terms" },
  openGraph: {
    title: "Terms of Service | CareShift | J&H Technology",
    description: DESCRIPTION,
    url: "https://www.jandhtechnology.com/careshift/terms",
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
      <a className={LINK} href="/careshift/privacy">
        {phrase}
      </a>
      {text.slice(at + phrase.length)}
    </>
  );
}

export default function CareShiftTermsPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-screen pt-32 pb-24 px-6">
        <article className="max-w-3xl mx-auto">
          <LegalHeader
            eyebrow="CareShift"
            title="CareShift Terms of Service"
            lastUpdated={CARESHIFT_POLICY_DATE}
            effectiveDate={CARESHIFT_POLICY_DATE}
            version={CARESHIFT_POLICY_VERSION}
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
              <a className={LINK} href={`mailto:${CARESHIFT_EMAIL}`}>
                {CARESHIFT_EMAIL}
              </a>
            </LegalP>
          </Section>
          <CareShiftRelatedLinks current="/careshift/terms" />
        </article>
      </main>
      <Footer />
    </>
  );
}
