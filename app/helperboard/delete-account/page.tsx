import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LegalHeader, LegalSection, LegalList, LegalP } from "@/components/legal";
import { HelperBoardRelatedLinks } from "@/components/helperboard/RelatedLinks";
import {
  HELPERBOARD_DEVELOPER,
  HELPERBOARD_EMAIL,
  HELPERBOARD_EMAIL_DELETION_DAYS,
  HELPERBOARD_PRIVACY_DATE,
  DELETE_ACCOUNT_LOSES,
  HELD_PHOTO_EXCEPTION,
  DELETE_CONFIRM_WORD,
} from "@/lib/helperboard";

const LINK = "text-indigo-300 hover:text-indigo-200 underline underline-offset-2";
const SUBJECT = "HelperBoard account deletion request";
const DESCRIPTION =
  "How to delete your HelperBoard account in the app or by email, and what is deleted: your account and profile, your consents, and the photos and files you uploaded.";

export const metadata: Metadata = {
  title: "Delete your account and data | HelperBoard | J&H Technology",
  description: DESCRIPTION,
  alternates: { canonical: "https://www.jandhtechnology.com/helperboard/delete-account" },
  openGraph: {
    title: "Delete your account and data | HelperBoard | J&H Technology",
    description: DESCRIPTION,
    url: "https://www.jandhtechnology.com/helperboard/delete-account",
    siteName: "J&H Technology",
    type: "article",
  },
};

export default function HelperBoardDeleteAccountPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-screen pt-32 pb-24 px-6">
        <article className="max-w-3xl mx-auto">
          <LegalHeader
            eyebrow="HelperBoard"
            title="Delete your HelperBoard account and data"
            lastUpdated={HELPERBOARD_PRIVACY_DATE}
            effectiveDate={HELPERBOARD_PRIVACY_DATE}
          />

          <LegalSection id="delete-in-app" number="1" title="Delete your account in the app">
            <LegalP>HelperBoard is published by {HELPERBOARD_DEVELOPER}. While you are signed in:</LegalP>
            <LegalList>
              <li>Open HelperBoard and go to the You tab.</li>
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
            <LegalP>{HELD_PHOTO_EXCEPTION}</LegalP>
            <LegalP>
              Your account is deleted straight away, and this cannot be undone. If the app cannot reach
              HelperBoard, your account and data are not deleted, and you can try again.
            </LegalP>
          </LegalSection>

          <LegalSection id="delete-by-email" number="2" title="Ask us to delete it without the app">
            <LegalP>
              If you can&rsquo;t use the app, email{" "}
              <a className={LINK} href={`mailto:${HELPERBOARD_EMAIL}?subject=${encodeURIComponent(SUBJECT)}`}>
                {HELPERBOARD_EMAIL}
              </a>{" "}
              from the email address you use to sign in to HelperBoard, with the subject &ldquo;{SUBJECT}
              &rdquo;. We delete the same data as the app does, complete the request within{" "}
              {HELPERBOARD_EMAIL_DELETION_DAYS} days, and confirm by email.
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
              <a className={LINK} href="/helperboard/privacy">
                HelperBoard privacy policy
              </a>{" "}
              or{" "}
              <a className={LINK} href="/helperboard/support">
                support
              </a>
              .
            </LegalP>
          </LegalSection>
          <HelperBoardRelatedLinks current="/helperboard/delete-account" />
        </article>
      </main>
      <Footer />
    </>
  );
}
