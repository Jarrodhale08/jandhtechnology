import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LegalHeader, LegalSection, LegalList, LegalP } from "@/components/legal";
import { HelperBoardRelatedLinks } from "@/components/helperboard/RelatedLinks";
import {
  HELPERBOARD_EMAIL,
  HELPERBOARD_HEALTH_PRIVACY_DATE,
  HELPERBOARD_HEALTH_REQUEST_DAYS,
  HELD_PHOTO_EXCEPTION,
  NOT_A_COVERED_ENTITY,
  NO_BUSINESS_ASSOCIATE_AGREEMENTS,
} from "@/lib/helperboard";

const LINK = "text-indigo-300 hover:text-indigo-200 underline underline-offset-2";
const TITLE = "Consumer Health Data Privacy Policy | HelperBoard | J&H Technology";
const DESCRIPTION =
  "How HelperBoard handles health information in a care circle: what is collected, who can see it, who we share it with, consent, and your rights to access, delete and correct it.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://www.jandhtechnology.com/helperboard/health-privacy" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.jandhtechnology.com/helperboard/health-privacy",
    siteName: "J&H Technology",
    type: "article",
  },
};

const EMAIL_LINK = (
  <a className={LINK} href={`mailto:${HELPERBOARD_EMAIL}`}>
    {HELPERBOARD_EMAIL}
  </a>
);

export default function HelperBoardHealthPrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-screen pt-32 pb-24 px-6">
        <article className="max-w-3xl mx-auto">
          <LegalHeader
            eyebrow="HelperBoard"
            title="HelperBoard Consumer Health Data Privacy Policy"
            lastUpdated={HELPERBOARD_HEALTH_PRIVACY_DATE}
            effectiveDate={HELPERBOARD_HEALTH_PRIVACY_DATE}
          />

          <LegalSection id="who-this-covers" number="1" title="Who this covers">
            <LegalP>
              HelperBoard, by J &amp; H Technology LLC, helps a family organize care for a loved one at
              home. This policy covers the health information people put in the app. HelperBoard is
              offered in the US only. Everyone using it is 13 or older.
            </LegalP>
          </LegalSection>

          <LegalSection id="what-we-collect" number="2" title="The health information we collect">
            <LegalP>
              We collect only what a Care Lead turns on for a care circle. That can include:
            </LegalP>
            <LegalList>
              <li>
                Medications: names, doses and instructions as written, times, and records of each dose
                given, skipped or refused.
              </li>
              <li>Mood.</li>
              <li>Sleep: naps, night sleep, and times woken.</li>
              <li>
                Vitals typed in by hand: blood pressure, pulse, temperature, weight, blood sugar and
                oxygen.
              </li>
              <li>Conditions and care notes.</li>
              <li>Appointment types: doctor, dentist, therapy, or other medical.</li>
              <li>Injury details on incident reports.</li>
              <li>Any health details people write in notes, messages or photos.</li>
            </LegalList>
            <LegalP>
              We don&rsquo;t collect a date of birth or age, GPS location, or Apple Health (HealthKit)
              data. HelperBoard shows values exactly as they were entered. It never interprets them.
            </LegalP>
          </LegalSection>

          <LegalSection id="where-it-comes-from" number="3" title="Where it comes from">
            <LegalP>
              The Care Lead, and the caregivers and family members in the care circle, type it into the
              app.
            </LegalP>
          </LegalSection>

          <LegalSection id="why-we-use-it" number="4" title="Why we use it">
            <LegalP>
              We use health information only to show it to the people in that care circle, and to run
              the app&rsquo;s features for them: history, charts, and reminders to the person on shift.
            </LegalP>
            <LegalList>
              <li>Push notifications and emails never contain health details.</li>
              <li>No advertising.</li>
              <li>No selling.</li>
              <li>No profiling.</li>
              <li>No server-side AI.</li>
            </LegalList>
          </LegalSection>

          <LegalSection id="who-can-see-it" number="5" title="Who can see it">
            <LegalP>
              Only current members of the care circle who have acknowledged that the circle holds
              health information can see it.
            </LegalP>
            <LegalList>
              <li>A tracker that&rsquo;s switched off is hidden from everyone at once.</li>
              <li>Removed members lose access immediately.</li>
              <li>HelperBoard staff don&rsquo;t browse it.</li>
            </LegalList>
          </LegalSection>

          <LegalSection id="who-we-share-it-with" number="6" title="Who we share it with">
            <LegalP>
              These service providers store or carry data for us, under contract. Nobody else gets it.
            </LegalP>
            <LegalList>
              <li>
                <strong className="text-white">Supabase</strong>: database and file storage.
              </li>
              <li>
                <strong className="text-white">Expo</strong>: app updates and push routing. Pushes
                contain no health details.
              </li>
              <li>
                <strong className="text-white">Apple and Google</strong>: push delivery, sign-in and
                payments.
              </li>
              <li>
                <strong className="text-white">Sentry</strong>: crash reports, scrubbed of health
                information and typed text.
              </li>
              <li>
                <strong className="text-white">Microsoft</strong>: our email provider, for account
                emails.
              </li>
              <li>
                <strong className="text-white">Microsoft PhotoDNA</strong>: checks uploaded photos for
                known illegal images.
              </li>
            </LegalList>
            <LegalP>
              We never sell health information and never use it for ads. We would disclose it only if
              the law requires it.
            </LegalP>
          </LegalSection>

          <LegalSection id="consent" number="7" title="Consent">
            <LegalP>
              The Care Lead gives consent to collect health information, and to share it within the
              circle, when creating the circle. This consent has its own screen, and it is never
              pre-ticked. Each person who joins the circle acknowledges it before they see anything.
            </LegalP>
          </LegalSection>

          <LegalSection id="withdrawing-consent" number="8" title="Withdrawing consent">
            <LegalP>The Care Lead can switch any tracker off. They choose what happens to its records:</LegalP>
            <LegalList>
              <li>deleted right away, or</li>
              <li>hidden, then deleted after 30 days, with a reminder 7 days before.</li>
            </LegalList>
            <LegalP>
              The Care Lead can also withdraw the circle&rsquo;s health consent. That closes the circle.
              It is locked against new entries at once, and everyone in it is told. It is deleted after
              30 days unless consent is given again. Paid caregivers keep their own pay records.
            </LegalP>
          </LegalSection>

          <LegalSection id="your-rights" number="9" title="Your rights">
            <LegalList>
              <li>
                <strong className="text-white">Access:</strong> the Care Lead can export the whole
                circle&rsquo;s data in the app, including health records. Anyone can export their own
                data in the app.
              </li>
              <li>
                <strong className="text-white">Deletion:</strong> delete your account in the app.
                Deleting a Care Lead&rsquo;s account deletes the circles they lead.
              </li>
              <li>
                <strong className="text-white">Correction:</strong> edit entries in the app, or ask us.
              </li>
            </LegalList>
            <LegalP>
              Anyone, including the loved one, can email a request to {EMAIL_LINK}. We answer within{" "}
              {HELPERBOARD_HEALTH_REQUEST_DAYS} days.
            </LegalP>
            <LegalP>
              <strong className="text-white">Appeal:</strong> if we refuse a request, reply with
              &ldquo;Appeal&rdquo; in the subject. We answer the appeal within{" "}
              {HELPERBOARD_HEALTH_REQUEST_DAYS} days. If we refuse the appeal, you can complain to the
              Washington State Attorney General.
            </LegalP>
          </LegalSection>

          <LegalSection id="deletion-and-backups" number="10" title="Deletion and backups">
            <LegalP>
              Deleted data is removed from the live database and storage, including photos.{" "}
              {HELD_PHOTO_EXCEPTION} Backups expire within our database provider&rsquo;s backup retention
              period.
            </LegalP>
          </LegalSection>

          <LegalSection id="hipaa" number="11" title="HIPAA">
            <LegalP>
              {NOT_A_COVERED_ENTITY} {NO_BUSINESS_ASSOCIATE_AGREEMENTS}
            </LegalP>
            <LegalP>
              HelperBoard is not a medical device and doesn&rsquo;t give medical advice. In an
              emergency, call 911.
            </LegalP>
          </LegalSection>

          <LegalSection id="contact" number="12" title="Contact">
            <LegalP>
              J &amp; H Technology LLC: {EMAIL_LINK}
            </LegalP>
            <LegalP>
              Read the{" "}
              <a className={LINK} href="/helperboard/privacy">
                HelperBoard Privacy Policy
              </a>{" "}
              and the{" "}
              <a className={LINK} href="/helperboard/terms">
                HelperBoard Terms of Service
              </a>
              .
            </LegalP>
          </LegalSection>
          <HelperBoardRelatedLinks current="/helperboard/health-privacy" />
        </article>
      </main>
      <Footer />
    </>
  );
}
