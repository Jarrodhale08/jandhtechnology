import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LegalHeader, LegalSection, LegalSubSection, LegalList, LegalP } from "@/components/legal";
import { HelperBoardRelatedLinks } from "@/components/helperboard/RelatedLinks";
import {
  HELPERBOARD_EMAIL,
  HELPERBOARD_EMAIL_DELETION_DAYS,
  HELPERBOARD_POLICY_VERSION,
  HELPERBOARD_PRIVACY_DATE,
  DELETE_ACCOUNT_LOSES,
  HELD_PHOTO_EXCEPTION,
  NOT_A_COVERED_ENTITY,
  PRIVACY_DATA_TYPES,
  PRIVACY_NEVER_SELLS,
  PRIVACY_STORES_SUBTITLE,
  SIGN_UP_CONSENT,
} from "@/lib/helperboard";

const LINK = "text-indigo-300 hover:text-indigo-200 underline underline-offset-2";
const DESCRIPTION =
  "How HelperBoard handles your data: care circles, the schedule, photos, messages and reports, invoices and payments, health trackers, push, export and deletion, how long we keep it, and the service providers we use.";

export const metadata: Metadata = {
  title: "Privacy Policy | HelperBoard | J&H Technology",
  description: DESCRIPTION,
  alternates: { canonical: "https://www.jandhtechnology.com/helperboard/privacy" },
  openGraph: {
    title: "Privacy Policy | HelperBoard | J&H Technology",
    description: DESCRIPTION,
    url: "https://www.jandhtechnology.com/helperboard/privacy",
    siteName: "J&H Technology",
    type: "article",
  },
};

export default function HelperBoardPrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-screen pt-32 pb-24 px-6">
        <article className="max-w-3xl mx-auto">
          <LegalHeader
            eyebrow="HelperBoard"
            title="HelperBoard Privacy Policy"
            lastUpdated={HELPERBOARD_PRIVACY_DATE}
            effectiveDate={HELPERBOARD_PRIVACY_DATE}
          />

          <LegalSection id="summary" number="1" title="Summary">
            <LegalP>
              HelperBoard, by J &amp; H Technology LLC, helps families and caregivers look after a loved
              one together. Section 2 lists everything HelperBoard collects and stores, word for word as
              the app shows it under You &rarr; Privacy. {PRIVACY_NEVER_SELLS} The app has no ads, no
              analytics and no tracking. You can export your information and delete your account in the
              app at any time.
            </LegalP>
          </LegalSection>

          <LegalSection id="what-we-collect" number="2" title="What we collect and why">
            <LegalP>{PRIVACY_STORES_SUBTITLE}:</LegalP>
            {PRIVACY_DATA_TYPES.map((item, i) => (
              <LegalSubSection key={item.title} number={`2.${i + 1}`} title={item.title}>
                <LegalP>{item.description}</LegalP>
              </LegalSubSection>
            ))}
            <LegalSubSection number={`2.${PRIVACY_DATA_TYPES.length + 1}`} title="More about your account">
              <LegalList>
                <li>
                  Your display name is the name you enter at sign-up, or the name Apple or Google
                  shares when you sign in with them.
                </li>
                <li>
                  If you sign up with an email address and password, the password is handled by
                  Supabase Auth, our sign-in provider. We never see it.
                </li>
                <li>
                  If you use Sign in with Apple and choose to hide your email, we receive an Apple
                  private relay address instead of your own email address.
                </li>
              </LegalList>
            </LegalSubSection>
            <LegalSubSection number={`2.${PRIVACY_DATA_TYPES.length + 2}`} title="More about your consents">
              <LegalP>
                Each consent record holds which agreement it is, which version, a fingerprint of the
                exact wording you were shown, the app version, whether you agreed, and when. Records
                can&rsquo;t be changed afterwards. When you sign up, HelperBoard asks you to confirm this
                (version {HELPERBOARD_POLICY_VERSION}):
              </LegalP>
              <blockquote className="border-l-2 border-indigo-400/60 pl-4 text-white leading-relaxed">
                {SIGN_UP_CONSENT}
              </blockquote>
            </LegalSubSection>
            <LegalSubSection number={`2.${PRIVACY_DATA_TYPES.length + 3}`} title="More about this device">
              <LegalP>
                If you allow notifications, the app saves this phone&rsquo;s push notification token
                with your account. A random install secret kept on the phone ties the token to this
                device, so HelperBoard alerts reach only that phone. The token is removed when you sign
                out or delete your account.
              </LegalP>
            </LegalSubSection>
            <LegalSubSection number={`2.${PRIVACY_DATA_TYPES.length + 4}`} title="App update checks">
              <LegalP>
                When the app opens, it checks Expo&rsquo;s update service (expo.dev) for app updates.
                That request includes the app version, your platform (iOS or Android), and runtime and
                update identifiers, and, as with any internet request, your IP address reaches
                Expo&rsquo;s servers. It contains no account details.
              </LegalP>
            </LegalSubSection>
            <LegalSubSection number={`2.${PRIVACY_DATA_TYPES.length + 5}`} title="Photos that matched a known illegal image">
              <LegalP>{HELD_PHOTO_EXCEPTION}</LegalP>
            </LegalSubSection>
          </LegalSection>

          <LegalSection id="crash-reports" number="3" title="Crash reports">
            <LegalP>
              When the app crashes or hits an error, it sends a report to Sentry, our crash-reporting
              service. This version has no setting to turn crash reports off. A report contains
              technical details: the error and its stack trace, the app version and update
              identifiers, the operating system version, and the device model. Sentry also receives
              anonymous session start and end data, which shows how many sessions ended in a crash.
            </LegalP>
            <LegalP>Before a report leaves your phone, the app removes personal details:</LegalP>
            <LegalList>
              <li>no user identifier, name or email address is attached to the report</li>
              <li>request bodies, cookies, headers and query strings are removed</li>
              <li>text in quotes inside error messages, where typed words can appear, is removed</li>
              <li>email addresses, phone numbers and sign-in tokens are replaced with placeholders</li>
              <li>what you type and the app&rsquo;s console messages are never included</li>
              <li>no screenshots or screen layouts are attached, and performance tracing is off</li>
            </LegalList>
            <LegalP>
              The app also tells Sentry not to collect its default personal data. As with any internet
              request, Sentry receives the IP address the report was sent from and may store it with the
              report. We use crash reports only to find and fix bugs. Reports are kept for the retention
              period set in our Sentry organization, and then deleted.
            </LegalP>
          </LegalSection>

          <LegalSection id="service-providers" number="4" title="Service providers">
            <LegalP>
              They may use information only to provide their service to us. None of them receives health
              information except Supabase, which stores everything in the app, and Microsoft PhotoDNA,
              which receives each shared photo only to check it.
            </LegalP>
            <LegalList>
              <li>
                <strong className="text-white">Supabase</strong> hosts our database, sign-in and file
                storage: everything described in section 2.
              </li>
              <li>
                <strong className="text-white">Stripe</strong> processes card payments for care invoices
                when in-app payment is available. Stripe receives the payer&rsquo;s card details, the
                amount and the invoice, and the caregiver&rsquo;s identity and bank details for payouts.
                HelperBoard never sees or stores card numbers. Families can always pay outside the app.
              </li>
              <li>
                <strong className="text-white">Microsoft PhotoDNA</strong> checks each shared photo
                against known illegal images before anyone else can see it.
              </li>
              <li>
                <strong className="text-white">Microsoft 365 (Microsoft Graph)</strong> sends account
                emails, such as sign-up confirmation and password reset, from
                welcome@jandhtechnology.com, and alerts us when someone reports content. Microsoft
                processes your email address and the message to deliver it. Report alerts never contain
                what was reported. We don&rsquo;t keep a copy in the sending mailbox.
              </li>
              <li>
                <strong className="text-white">Expo</strong> provides app update checks and routes push
                notifications.
              </li>
              <li>
                <strong className="text-white">Apple and Google</strong> provide sign-in, deliver push
                notifications and take Premium payments.
              </li>
              <li>
                <strong className="text-white">Sentry</strong> receives the scrubbed crash reports
                described above.
              </li>
            </LegalList>
          </LegalSection>

          <LegalSection id="what-we-dont-do" number="5" title="What we don't do">
            <LegalList>
              <li>No advertising.</li>
              <li>No analytics or usage statistics, and no analytics or tracking SDKs in the app.</li>
              <li>No tracking across apps or websites.</li>
              <li>{PRIVACY_NEVER_SELLS} We don&rsquo;t share it for advertising.</li>
            </LegalList>
          </LegalSection>

          <LegalSection id="health-information" number="6" title="Health information">
            <LegalP>
              HelperBoard can hold health information when a care circle uses it, such as medications,
              sleep or vitals that the Care Lead turns on. How we collect, use, share and delete it is set
              out in the{" "}
              <a className={LINK} href="/helperboard/health-privacy">
                HelperBoard Consumer Health Data Privacy Policy
              </a>
              . {NOT_A_COVERED_ENTITY}
            </LegalP>
          </LegalSection>

          <LegalSection id="deleting-your-data" number="7" title="Deleting your data">
            <LegalP>
              In the app, open the You tab, tap Delete Account and type DELETE to confirm. Your account
              is deleted straight away. This permanently deletes:
            </LegalP>
            <LegalList>
              {DELETE_ACCOUNT_LOSES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </LegalList>
            <LegalP>{HELD_PHOTO_EXCEPTION}</LegalP>
            <LegalP>
              Your push token goes with your account, and if you signed in with Apple, HelperBoard&rsquo;s
              access to your Apple sign-in is revoked. If the app cannot reach HelperBoard, nothing is
              deleted and you can try again.
            </LegalP>
            <LegalP>
              Without the app, email{" "}
              <a className={LINK} href={`mailto:${HELPERBOARD_EMAIL}`}>
                {HELPERBOARD_EMAIL}
              </a>{" "}
              from the email address on your account. We complete the request within{" "}
              {HELPERBOARD_EMAIL_DELETION_DAYS} days and confirm by email. Crash reports carry no account
              details, so they cannot be looked up or removed individually; they are deleted at the end
              of the Sentry retention period. More detail is on the{" "}
              <a className={LINK} href="/helperboard/delete-account">
                delete your HelperBoard account
              </a>{" "}
              page.
            </LegalP>
          </LegalSection>

          <LegalSection id="children" number="8" title="Children">
            <LegalP>
              HelperBoard is for anyone 13 or older, in any role. Nobody under 13 may use HelperBoard,
              and we do not knowingly collect personal information from children under 13. If we learn
              that a child under 13 has signed up, we delete their account. If you believe a child under
              13 has given us personal information, please contact us at {HELPERBOARD_EMAIL}.
            </LegalP>
            <LegalP>
              Nobody&rsquo;s information is ever sold or used for advertising. {NOT_A_COVERED_ENTITY}
            </LegalP>
          </LegalSection>

          <LegalSection id="changes" number="9" title="Changes">
            <LegalP>
              If we change how HelperBoard handles data, we will update this page and its Last Updated
              date before the change takes effect. When a new version of the Terms of Service or
              Privacy Policy needs your agreement, the app asks you to agree to it. Read the{" "}
              <a className={LINK} href="/helperboard/terms">
                HelperBoard Terms of Service
              </a>
              .
            </LegalP>
          </LegalSection>

          <LegalSection id="contact" number="10" title="Contact">
            <LegalP>
              Questions about this policy:{" "}
              <a className={LINK} href={`mailto:${HELPERBOARD_EMAIL}`}>
                {HELPERBOARD_EMAIL}
              </a>
            </LegalP>
          </LegalSection>
          <HelperBoardRelatedLinks current="/helperboard/privacy" />
        </article>
      </main>
      <Footer />
    </>
  );
}
