import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LegalHeader, LegalSection, LegalSubSection, LegalP } from "@/components/legal";
import { CareShiftRelatedLinks } from "@/components/careshift/RelatedLinks";
import { CARESHIFT_EMAIL, CARESHIFT_POLICY_DATE } from "@/lib/careshift";

const LINK = "text-indigo-300 hover:text-indigo-200 underline underline-offset-2";
const DESCRIPTION =
  "Get help with the CareShift app: contact us, manage or restore a subscription, report inappropriate content, and delete your account.";

export const metadata: Metadata = {
  title: "Support | CareShift | J&H Technology",
  description: DESCRIPTION,
  alternates: { canonical: "https://www.jandhtechnology.com/careshift/support" },
  openGraph: {
    title: "Support | CareShift | J&H Technology",
    description: DESCRIPTION,
    url: "https://www.jandhtechnology.com/careshift/support",
    siteName: "J&H Technology",
    type: "article",
  },
};

export default function CareShiftSupportPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-screen pt-32 pb-24 px-6">
        <article className="max-w-3xl mx-auto">
          <LegalHeader
            eyebrow="CareShift"
            title="CareShift Support"
            lastUpdated={CARESHIFT_POLICY_DATE}
            effectiveDate={CARESHIFT_POLICY_DATE}
          />

          <LegalSection id="contact" number="1" title="Contact us">
            <LegalP>
              Email{" "}
              <a className={LINK} href={`mailto:${CARESHIFT_EMAIL}`}>
                {CARESHIFT_EMAIL}
              </a>{" "}
              with your question and, if something went wrong, the app version shown at the bottom of
              the You tab.
            </LegalP>
          </LegalSection>

          <LegalSection id="faq" number="2" title="Frequently asked questions">
            <LegalSubSection number="Q" title="How do I manage my subscription?">
              <LegalP>
                On iPhone or iPad: Go to your device Settings &gt; Apple ID &gt; Subscriptions to
                manage, upgrade, or cancel your subscription.
              </LegalP>
              <LegalP>
                On Android: Open the Google Play Store, tap your profile icon, then Payments &amp;
                subscriptions &gt; Subscriptions to manage, upgrade, or cancel your subscription.
              </LegalP>
            </LegalSubSection>
            <LegalSubSection number="Q" title="How do I restore my purchases?">
              <LegalP>
                Open the subscription screen and tap &quot;Restore Purchases&quot; to restore any
                previous purchases associated with your Apple ID or Google account.
              </LegalP>
            </LegalSubSection>
            <LegalSubSection number="Q" title="How is my data handled?">
              <LegalP>
                What CareShift stores, and that it never sells your information or uses it for
                advertising, is in the{" "}
                <a className={LINK} href="/careshift/privacy">
                  CareShift privacy policy
                </a>
                .
              </LegalP>
            </LegalSubSection>
            <LegalSubSection number="Q" title="How do I report inappropriate content?">
              <LegalP>
                Email{" "}
                <a className={LINK} href={`mailto:${CARESHIFT_EMAIL}`}>
                  {CARESHIFT_EMAIL}
                </a>{" "}
                with a description of the content and the user involved. We will review all reports
                within 48 hours.
              </LegalP>
            </LegalSubSection>
            <LegalSubSection number="Q" title="How do I delete my account?">
              <LegalP>
                In the app, open the You tab and tap Delete Account. The steps, what is deleted, and
                how to ask us by email are on the{" "}
                <a className={LINK} href="/careshift/delete-account">
                  delete your CareShift account
                </a>{" "}
                page.
              </LegalP>
            </LegalSubSection>
          </LegalSection>
          <CareShiftRelatedLinks current="/careshift/support" />
        </article>
      </main>
      <Footer />
    </>
  );
}
