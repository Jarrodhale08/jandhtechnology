import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LegalHeader, LegalSection, LegalSubSection, LegalP } from "@/components/legal";
import { HelperBoardRelatedLinks } from "@/components/helperboard/RelatedLinks";
import { HELPERBOARD_EMAIL, HELPERBOARD_POLICY_DATE, REPORT_HOW, REPORT_PROMISE } from "@/lib/helperboard";

const LINK = "text-indigo-300 hover:text-indigo-200 underline underline-offset-2";
const DESCRIPTION =
  "Get help with the HelperBoard app: contact us, report content or a person (reviewed within 24 hours), manage or restore a subscription, and delete your account.";

export const metadata: Metadata = {
  title: "Support | HelperBoard | J&H Technology",
  description: DESCRIPTION,
  alternates: { canonical: "https://www.jandhtechnology.com/helperboard/support" },
  openGraph: {
    title: "Support | HelperBoard | J&H Technology",
    description: DESCRIPTION,
    url: "https://www.jandhtechnology.com/helperboard/support",
    siteName: "J&H Technology",
    type: "article",
  },
};

export default function HelperBoardSupportPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-screen pt-32 pb-24 px-6">
        <article className="max-w-3xl mx-auto">
          <LegalHeader
            eyebrow="HelperBoard"
            title="HelperBoard Support"
            lastUpdated={HELPERBOARD_POLICY_DATE}
            effectiveDate={HELPERBOARD_POLICY_DATE}
          />

          <LegalSection id="contact" number="1" title="Contact us">
            <LegalP>
              Email{" "}
              <a className={LINK} href={`mailto:${HELPERBOARD_EMAIL}`}>
                {HELPERBOARD_EMAIL}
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
                What HelperBoard stores, and that it never sells your information or uses it for
                advertising, is in the{" "}
                <a className={LINK} href="/helperboard/privacy">
                  HelperBoard privacy policy
                </a>
                .
              </LegalP>
            </LegalSubSection>
            <LegalSubSection number="Q" title="How do I report content or a person?">
              <LegalP>{REPORT_HOW}</LegalP>
              <LegalP>{REPORT_PROMISE}</LegalP>
              <LegalP>
                You can also email{" "}
                <a className={LINK} href={`mailto:${HELPERBOARD_EMAIL}`}>
                  {HELPERBOARD_EMAIL}
                </a>{" "}
                with a description of the content and the person involved. The{" "}
                <a className={LINK} href="/helperboard/terms">
                  HelperBoard Terms of Service
                </a>{" "}
                (section 11) set out what is not allowed.
              </LegalP>
            </LegalSubSection>
            <LegalSubSection number="Q" title="How do I delete my account?">
              <LegalP>
                In the app, open the You tab and tap Delete Account. The steps, what is deleted, and
                how to ask us by email are on the{" "}
                <a className={LINK} href="/helperboard/delete-account">
                  delete your HelperBoard account
                </a>{" "}
                page.
              </LegalP>
            </LegalSubSection>
          </LegalSection>
          <HelperBoardRelatedLinks current="/helperboard/support" />
        </article>
      </main>
      <Footer />
    </>
  );
}
