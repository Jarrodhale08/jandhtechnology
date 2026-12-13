// HelperBoard's legal and account text, copied word for word from the app
// (github.com/Jarrodhale08/elder-care:
// src/legal/termsOfService.ts, src/legal/privacyPolicy.ts, src/legal/consentTexts.ts,
// src/utils/deleteAccount.ts).
// The app was renamed from CareShift; its link scheme is still careshift://.
// The app picks one store by platform; the web names both. Change the app
// first; tests/helperboard.test.ts fails when this text drifts from it.

export const HELPERBOARD_POLICY_VERSION = "2026-12-15";
export const HELPERBOARD_POLICY_DATE = "December 15, 2026";
export const HELPERBOARD_PRIVACY_DATE = "December 15, 2026";
export const HELPERBOARD_HEALTH_PRIVACY_DATE = "December 12, 2026";
export const HELPERBOARD_HEALTH_REQUEST_DAYS = 45;
export const HELPERBOARD_EMAIL_DELETION_DAYS = 30;
export const HELPERBOARD_EMAIL = "jarrod@jandhtechnology.com";
export const HELPERBOARD_APP_URL = "careshift://";
export const HELPERBOARD_DEVELOPER = "J & H Technology LLC";

export const WEB_STORE_NAME = "the Apple App Store or the Google Play Store";
export const WEB_STORE_ACCOUNT = "Apple ID or Google Play account";
const STORE_NAME = WEB_STORE_NAME;
const STORE_ACCOUNT = WEB_STORE_ACCOUNT;

export const TERMS_PAGE = {
  intro:
    'These Terms of Service ("Terms") govern your use of HelperBoard and all related services ("Apps") developed and published by J & H Technology LLC.',
  notice:
    "These Terms may be updated at any time without prior notice. Users should check this page regularly for updates. Continued use of our Apps after any changes constitutes acceptance of the updated Terms.",
  agreement:
    "BY DOWNLOADING, INSTALLING, OR USING ANY OF OUR APPS, YOU AGREE TO BE BOUND BY THESE TERMS. IF YOU DO NOT AGREE TO THESE TERMS, DO NOT USE OUR APPS.",
  contactTitle: "13. Contact Information",
  contact: "For questions about these Terms, to report inappropriate content, or for support:",
} as const;

export type TermsSection = { title: string; paragraphs: { kind?: "subheading"; text: string }[] };

export const TERMS_SECTIONS: TermsSection[] = [
  {
    title: "1. Acceptance of Terms",
    paragraphs: [
      { text: "By accessing or using our Apps, you confirm that you are 13 or older and will comply with these Terms and all applicable laws." },
    ],
  },
  {
    title: "2. Account Registration",
    paragraphs: [
      { text: "To access certain features, you may need to create an account. You agree to provide accurate, current, and complete information; maintain and update your information as needed; keep your login credentials confidential; and accept responsibility for all activities under your account." },
    ],
  },
  {
    title: "3. Subscriptions and Payments",
    paragraphs: [
      { text: `Our Apps may offer both free and premium (paid) features. Premium subscriptions may be offered as monthly, annual, or lifetime plans. Premium is paid through ${STORE_NAME}, in the app. Subscription fees are charged in advance for each billing period.` },
      { kind: "subheading", text: "Free trials" },
      { text: "We may offer free trial periods for premium features. Trial length and terms will be specified at sign-up. If you don't cancel before the trial ends, you will be charged." },
      { kind: "subheading", text: "Auto-renewal" },
      { text: `Subscriptions automatically renew unless cancelled before the renewal date. You can cancel at any time through your ${STORE_ACCOUNT} settings.` },
      { kind: "subheading", text: "Paying for care" },
      { text: `Care invoices between a family and a caregiver are separate from Premium and are never paid through ${STORE_NAME}. Families can always pay a caregiver outside the app, and HelperBoard only records those payments. Card payments for care invoices are processed by Stripe, Inc. ("Stripe") when in-app payment is available; HelperBoard then keeps 0.75% of each payment, and the Payments in the App section of these Terms sets out the fees, refunds and disputes.` },
    ],
  },
  {
    title: "4. User Conduct",
    paragraphs: [
      { text: "You agree not to use the Apps for any unlawful purpose or in any way that violates these Terms. Prohibited activities include but are not limited to: impersonating others, harassing users, uploading harmful content, or attempting to gain unauthorized access to our systems." },
    ],
  },
  {
    title: "5. Intellectual Property",
    paragraphs: [
      { text: "All content, features, and functionality of the Apps are owned by J & H Technology LLC and are protected by copyright, trademark, and other intellectual property laws. You may not copy, modify, distribute, or create derivative works without our express written permission." },
    ],
  },
  {
    title: "6. Privacy",
    paragraphs: [
      { text: "Your use of the Apps is also governed by our Privacy Policy. Please review our Privacy Policy to understand how we collect, use, and protect your information." },
    ],
  },
  {
    title: "7. Disclaimers and Limitations of Liability",
    paragraphs: [
      { text: "THE APPS ARE PROVIDED \"AS IS\" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. WE DO NOT GUARANTEE THAT THE APPS WILL BE ERROR-FREE, SECURE, OR UNINTERRUPTED. TO THE FULLEST EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES ARISING FROM YOUR USE OF THE APPS." },
    ],
  },
  {
    title: "8. Termination",
    paragraphs: [
      { text: "We reserve the right to suspend or terminate your access to the Apps at any time, with or without notice, for any reason, including violation of these Terms." },
    ],
  },
  {
    title: "9. Changes to Terms",
    paragraphs: [
      { text: "We may modify these Terms at any time. Changes become effective immediately upon posting. Your continued use of the Apps after changes constitutes acceptance of the modified Terms." },
    ],
  },
  {
    title: "10. Governing Law",
    paragraphs: [
      { text: "These Terms are governed by the laws of the United States and the state where J & H Technology LLC is located, without regard to conflict of law principles." },
    ],
  },
  {
    title: "11. User-Generated Content Policy",
    paragraphs: [
      { text: "HelperBoard lets people in a care circle create and share content such as care notes, photos and messages (\"User Content\"). By posting User Content, you grant us a license to use, store, and display that content as necessary to provide the service." },
      { kind: "subheading", text: "Prohibited content" },
      { text: "You may not post content that is illegal, harmful, threatening, abusive, harassing, defamatory, pornographic, obscene, or otherwise objectionable, and you may not abuse other people in HelperBoard. HelperBoard has zero tolerance for objectionable content and abusive users: when content breaks these Terms, we remove the content and remove the person who posted it from HelperBoard." },
      { kind: "subheading", text: "Reporting and blocking" },
      { text: "Tap Report on anything another person shares: messages, photos, care log entries, incident reports, items in the feed, handover notes, visit photos and profiles. Tap Block on a person's profile or in a chat to stop them contacting you. A report reaches us straight away, with a copy of what was reported." },
      { text: "We review every report within 24 hours. You can also contact us through Help & Support in the app, or by emailing jarrod@jandhtechnology.com with a description of the content and the person involved." },
    ],
  },
  {
    title: "12. Age Requirement",
    paragraphs: [
      { text: "You must be 13 or older to use HelperBoard, in any role, including as a Care Lead. Nobody under 13 may create an account, and we do not knowingly collect personal information from children under 13. If we learn that a child under 13 has created an account, we will delete it. If you believe a child under 13 has given us personal information, please contact us at jarrod@jandhtechnology.com." },
    ],
  },
];

export const SIGN_UP_CONSENT = "I agree to the Terms of Service and Privacy Policy, and I'm 13 or older.";

export const PRIVACY_STORES_SUBTITLE = "The information HelperBoard collects and stores";

export const PRIVACY_DATA_TYPES = [
  {
    title: "Your Account",
    description:
      "Your name, your email, and how you sign in (email, Apple or Google, or as a guest who joined with an invite code)",
  },
  {
    title: "Your Consents",
    description:
      "Each time you agree to the Terms and Privacy Policy and confirm you're 13 or older: which version you agreed to, when, and the app version you used",
  },
  {
    title: "This Device",
    description:
      "Your notification settings, this device's push notification token, and a random install code that ties the token to this device",
  },
  {
    title: "Care Circles and Your Loved One",
    description:
      "The care circles you create or join, and each member's name and role. About your loved one, what the Care Lead enters: their name, their address, an \"about me\" note and household notes, and their emergency contacts' names and phone numbers. HelperBoard never records your location.",
  },
  {
    title: "Schedule, Visits and Care Logs",
    description:
      "The schedule (shifts, appointments and who covers them), visits with their check-in and check-out times, routines and tasks, care log entries, incident reports and handover notes, as people in the circle write them.",
  },
  {
    title: "Photos",
    description:
      "Photos you choose to share in a message, a care log or a visit. Each photo is checked on your device, then by Microsoft PhotoDNA against known illegal images, and it stays hidden from everyone until that check is done. A photo that matched a known illegal image is kept, out of everyone's view, as evidence for the period the law sets, and then deleted.",
  },
  {
    title: "Messages and Reports",
    description:
      "Messages you send in a care circle, kept for the circle. If you report something, we keep the report and a copy of the reported content so we can review it, even if it is later edited or deleted; the reported content is kept for up to one year after a report is resolved, then deleted.",
  },
  {
    title: "Invoices and Payments",
    description:
      "For paid caregivers: rates, hours, expenses and invoices, and the business name and payment instructions they add. Families can always pay outside the app. When in-app payment is available, card payments for care invoices are processed by Stripe: Stripe receives the payer's card details (HelperBoard never sees or stores them), the amount and the invoice, and the caregiver's identity and bank details, which Stripe checks before it pays them out. HelperBoard keeps 0.75% of each payment made in the app, and stores only each payment's amounts and status.",
  },
  {
    title: "Premium Purchases",
    description:
      "If you buy HelperBoard Premium, Apple or Google takes the payment. We receive the product, the purchase ID and the renewal dates, to unlock Premium on your account, and never your card details.",
  },
  {
    title: "Health Trackers",
    description:
      "If the Care Lead turns them on: medications and each dose recorded as given, skipped or refused; mood; sleep; vitals; conditions and care notes. HelperBoard stores and shows them exactly as entered and never interprets them. Our Consumer Health Data Privacy Policy explains how this information is handled.",
  },
  {
    title: "Notifications",
    description:
      "Push notifications say only that something needs your attention, such as a new message or a schedule change. They never contain health details or message text.",
  },
  {
    title: "Crash Reports",
    description:
      "If the app crashes, a report goes to Sentry with the error, the app and system version and the device model. It is scrubbed before it leaves your phone: no name, email, health information or anything people type.",
  },
  {
    title: "Export and Deletion",
    description:
      "You can download a copy of your information from You → Privacy → Export your data, and the Care Lead can export everything in the circle. You can delete your account at any time with Delete My Account. Deleting a Care Lead's account deletes the circles they lead; when a caregiver deletes their account, what they recorded stays in the circle under \"Former caregiver\".",
  },
  {
    title: "How Long We Keep It",
    description:
      "We keep your information while your account is open. When you delete something, or your account, it is removed from our live systems straight away, photos included. A closed care circle is deleted 30 days after it closes. Reported content is kept until one year after the report is resolved. Paid caregivers keep their own records of hours, invoices and payments. Copies in our database provider's backups are deleted after a limited period.",
  },
  {
    title: "Service Providers",
    description:
      "Supabase (database, sign-in and file storage); Stripe (card payments for care invoices, when in-app payment is available); Microsoft PhotoDNA (checks shared photos); Expo (app updates and routing push notifications); Apple and Google (sign-in, push notifications and Premium purchases); Sentry (crash reports); Microsoft Graph (account emails and report alerts). They may use information only to provide their service to us.",
  },
] as const;

export const REPORT_HOW =
  "Tap Report on anything another person shares: messages, photos, care log entries, incident reports, items in the feed, handover notes, visit photos and profiles. Tap Block on a person's profile or in a chat to stop them contacting you.";

export const REPORT_PROMISE =
  "We review every report within 24 hours. HelperBoard has zero tolerance for objectionable content and abusive users: we remove the content and the person who posted it.";

export const PRIVACY_NEVER_SELLS = "HelperBoard never sells your information and never uses it for advertising.";

export const DELETE_ACCOUNT_SUMMARY = "Your account, your profile and everything you uploaded.";

export const DELETE_ACCOUNT_LOSES = [
  "your account and your profile",
  "the consents you gave in HelperBoard",
  "photos and files you uploaded",
] as const;

export const HELD_PHOTO_EXCEPTION =
  "The one exception is a photo that matched a known illegal image when it was checked: the law requires us to keep it, out of everyone's view, as evidence for the period the law sets, and then it is deleted.";

export const DELETE_CONFIRM_WORD = "DELETE";

// Copied word for word from the app's list of approved not-covered sentences; no other wording may name that law.
export const NOT_A_COVERED_ENTITY =
  "HelperBoard is not a HIPAA covered entity or business associate, and information you put in the app is not protected health information under HIPAA.";

export const NO_BUSINESS_ASSOCIATE_AGREEMENTS = "We don't sign Business Associate Agreements.";
