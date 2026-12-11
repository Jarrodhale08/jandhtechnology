import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LegalHeader, LegalSection, LegalList, LegalP } from "@/components/legal";
import { CareShiftRelatedLinks } from "@/components/careshift/RelatedLinks";
import {
  CARESHIFT_DEVELOPER,
  CARESHIFT_EMAIL,
  CARESHIFT_EMAIL_DELETION_DAYS,
  CARESHIFT_PRIVACY_DATE,
  DELETE_ACCOUNT_LOSES,
  DELETE_CONFIRM_WORD,
} from "@/lib/careshift";

const LINK = "text-indigo-300 hover:text-indigo-200 underline underline-offset-2";
const SUBJECT = "CareShift account deletion request";
const DESCRIPTION =
  "How to delete your CareShift account in the app or by email, and what is deleted: your account and profile, your consents, and the photos and files you uploaded.";

export const metadata: Metadata = {
  title: "Delete your account and data | CareShift | J&H Technology",
  description: DESCRIPTION,
  alternates: { canonical: "https://www.jandhtechnology.com/careshift/delete-account" },
  openGraph: {
    title: "Delete your account and data | CareShift | J&H Technology",
    description: DESCRIPTION,
    url: "https://www.jandhtechnology.com/careshift/delete-account",
    siteName: "J&H Technology",
    type: "article",
  },
};

export default function CareShiftDeleteAccountPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-screen pt-32 pb-24 px-6">
        <article className="max-w-3xl mx-auto">
          <LegalHeader
            eyebrow="CareShift"
            title="Delete your CareShift account and data"
            lastUpdated={CARESHIFT_PRIVACY_DATE}
            effectiveDate={CARESHIFT_PRIVACY_DATE}
          />

          <LegalSection id="delete-in-app" number="1" title="Delete your account in the app">
            <LegalP>CareShift is published by {CARESHIFT_DEVELOPER}. While you are signed in:</LegalP>
            <LegalList>
              <li>Open CareShift and go to the You tab.</li>
              <li>Tap Delete Account.</li>
              <li>
                Type {DELETE_CONFIRM_WORD} to confirm, then tap Delete Account.
              </li>
            </LegalList>
            <LegalP>This permanently deletes:</LegalP>
            <LegalList>
              {DELETE_ACCOUNT_LOSES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </LegalList>
            <LegalP>
              Your account is deleted straight away, and this cannot be undone. If the app cannot reach
              CareShift, your account and data are not deleted, and you can try again.
            </LegalP>
          </LegalSection>

          <LegalSection id="delete-by-email" number="2" title="Ask us to delete it without the app">
            <LegalP>
              If you can&rsquo;t use the app, email{" "}
              <a className={LINK} href={`mailto:${CARESHIFT_EMAIL}?subject=${encodeURIComponent(SUBJECT)}`}>
                {CARESHIFT_EMAIL}
              </a>{" "}
              from the email address you use to sign in to CareShift, with the subject &ldquo;{SUBJECT}
              &rdquo;. We delete the same data as the app does, complete the request within{" "}
              {CARESHIFT_EMAIL_DELETION_DAYS} days, and confirm by email.
            </LegalP>
          </LegalSection>

          <LegalSection id="subscriptions" number="3" title="Subscriptions">
            <LegalP>
              Deleting your account does not cancel a subscription bought through the Apple App Store or
              Google Play. Cancel it in your Apple ID or Google Play account settings.
            </LegalP>
          </LegalSection>

          <LegalSection id="more" number="4" title="More information">
            <LegalP>
              See the{" "}
              <a className={LINK} href="/careshift/privacy">
                CareShift privacy policy
              </a>{" "}
              or{" "}
              <a className={LINK} href="/careshift/support">
                support
              </a>
              .
            </LegalP>
          </LegalSection>
          <CareShiftRelatedLinks current="/careshift/delete-account" />
        </article>
      </main>
      <Footer />
    </>
  );
}
