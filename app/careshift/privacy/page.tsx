import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LegalHeader, LegalSection, LegalList, LegalP } from "@/components/legal";
import { CareShiftRelatedLinks } from "@/components/careshift/RelatedLinks";
import {
  CARESHIFT_EMAIL,
  CARESHIFT_POLICY_DATE,
  CARESHIFT_POLICY_VERSION,
  DELETE_ACCOUNT_LOSES,
  DELETE_ACCOUNT_SUMMARY,
  PRIVACY_DATA_TYPES,
  PRIVACY_NEVER_SELLS,
  PRIVACY_STORES_SUBTITLE,
  SIGN_UP_CONSENT,
} from "@/lib/careshift";

const LINK = "text-indigo-300 hover:text-indigo-200 underline underline-offset-2";
const DESCRIPTION =
  "The Privacy Policy for CareShift by J & H Technology LLC: what the app stores, that it never sells your information or uses it for advertising, and how to delete your account.";

export const metadata: Metadata = {
  title: "Privacy Policy | CareShift | J&H Technology",
  description: DESCRIPTION,
  alternates: { canonical: "https://www.jandhtechnology.com/careshift/privacy" },
  openGraph: {
    title: "Privacy Policy | CareShift | J&H Technology",
    description: DESCRIPTION,
    url: "https://www.jandhtechnology.com/careshift/privacy",
    siteName: "J&H Technology",
    type: "article",
  },
};

export default function CareShiftPrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-screen pt-32 pb-24 px-6">
        <article className="max-w-3xl mx-auto">
          <LegalHeader
            eyebrow="CareShift"
            title="CareShift Privacy Policy"
            lastUpdated={CARESHIFT_POLICY_DATE}
            effectiveDate={CARESHIFT_POLICY_DATE}
            version={CARESHIFT_POLICY_VERSION}
          />

          <LegalSection id="what-we-store" number="1" title="What We Store">
            <LegalP>{PRIVACY_STORES_SUBTITLE}:</LegalP>
            <LegalList>
              {PRIVACY_DATA_TYPES.map((item) => (
                <li key={item.title}>
                  <strong className="text-white">{item.title}:</strong> {item.description}
                </li>
              ))}
            </LegalList>
          </LegalSection>

          <LegalSection id="never-sold" number="2" title="Selling and advertising">
            <LegalP>{PRIVACY_NEVER_SELLS}</LegalP>
          </LegalSection>

          <LegalSection id="your-data" number="3" title="Your Data">
            <LegalP>
              <strong className="text-white">Delete My Account:</strong> {DELETE_ACCOUNT_SUMMARY} This
              permanently deletes:
            </LegalP>
            <LegalList>
              {DELETE_ACCOUNT_LOSES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </LegalList>
            <LegalP>
              How to delete your account in the app, or by email without it, is on the{" "}
              <a className={LINK} href="/careshift/delete-account">
                delete your CareShift account
              </a>{" "}
              page.
            </LegalP>
          </LegalSection>

          <LegalSection id="consent" number="4" title="What you agree to">
            <LegalP>
              When you sign up, CareShift asks you to confirm this (version {CARESHIFT_POLICY_VERSION}):
            </LegalP>
            <blockquote className="border-l-2 border-indigo-400/60 pl-4 text-white leading-relaxed">
              {SIGN_UP_CONSENT}
            </blockquote>
            <LegalP>
              Read the{" "}
              <a className={LINK} href="/careshift/terms">
                CareShift Terms of Service
              </a>
              .
            </LegalP>
          </LegalSection>

          <LegalSection id="contact" number="5" title="Contact">
            <LegalP>
              Questions about this policy:{" "}
              <a className={LINK} href={`mailto:${CARESHIFT_EMAIL}`}>
                {CARESHIFT_EMAIL}
              </a>
            </LegalP>
          </LegalSection>
          <CareShiftRelatedLinks current="/careshift/privacy" />
        </article>
      </main>
      <Footer />
    </>
  );
}
