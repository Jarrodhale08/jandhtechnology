// HelperBoard's legal and account text, copied word for word from the app
// (github.com/Jarrodhale08/elder-care: app/settings/terms.tsx,
// app/settings/privacy.tsx, src/legal/consentTexts.ts, src/utils/deleteAccount.ts).
// The app was renamed from CareShift; its link scheme is still careshift://.
// The app picks one store by platform; the web names both. Change the app
// first; tests/helperboard.test.ts fails when this text drifts from it.

export const HELPERBOARD_POLICY_VERSION = "2026-12-12";
export const HELPERBOARD_POLICY_DATE = "December 12, 2026";
// The Terms changed on their own for payments in the app (Stripe); the consent version did not.
export const HELPERBOARD_TERMS_DATE = "December 13, 2026";
export const HELPERBOARD_PRIVACY_DATE = "December 12, 2026";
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
  contactTitle: "14. Contact Information",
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
      { text: `Our Apps may offer both free and premium (paid) features. Premium subscriptions may be offered as monthly, annual, or lifetime plans. Payments are processed through ${STORE_NAME}. Subscription fees are charged in advance for each billing period.` },
      { kind: "subheading", text: "Free trials" },
      { text: "We may offer free trial periods for premium features. Trial length and terms will be specified at sign-up. If you don't cancel before the trial ends, you will be charged." },
      { kind: "subheading", text: "Auto-renewal" },
      { text: `Subscriptions automatically renew unless cancelled before the renewal date. You can cancel at any time through your ${STORE_ACCOUNT} settings.` },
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
      { text: "You may not post content that is illegal, harmful, threatening, abusive, harassing, defamatory, pornographic, obscene, or otherwise objectionable. We reserve the right to remove any content that violates these Terms." },
      { kind: "subheading", text: "Reporting inappropriate content" },
      { text: "If you encounter inappropriate content or behavior, please report it immediately by emailing jarrod@jandhtechnology.com with a description of the content and the user involved. We will review all reports within 48 hours." },
    ],
  },
  {
    title: "12. Age Requirement",
    paragraphs: [
      { text: "You must be 13 or older to use HelperBoard, in any role, including as a Care Lead. Nobody under 13 may create an account, and we do not knowingly collect personal information from children under 13. If we learn that a child under 13 has created an account, we will delete it. If you believe a child under 13 has given us personal information, please contact us at jarrod@jandhtechnology.com." },
    ],
  },
  {
    title: "13. Payments in the App",
    paragraphs: [
      { text: 'Caregivers can choose to be paid for their invoices by card in the app. Card payments are processed by Stripe, Inc. ("Stripe"), not by HelperBoard. A caregiver who sets up payments in the app agrees to Stripe\'s Connected Account Agreement, and Stripe checks who they are before paying them out.' },
      { text: "A payment in the app is between the person paying and the caregiver. J & H Technology LLC is not a party to it, and is not a payment processor, employer or agency." },
      { kind: "subheading", text: "Fees" },
      { text: "From each payment made in the app, HelperBoard keeps 0.75%, and Stripe's actual processing fees for that payment are also taken. Both come out of the caregiver's share, never on top of the invoice. Before anyone pays or sets up payments, the app shows the fees and the amount the caregiver receives for a US card; if Stripe charges more for a card (for example an international card or a currency conversion), the difference also comes out of the caregiver's share, and if it charges less, the difference goes back to the caregiver." },
      { kind: "subheading", text: "Refunds and disputes" },
      { text: "Refunds and disputes (chargebacks) are handled through Stripe under its rules. When a payment is refunded, HelperBoard gives back its 0.75% on the refunded amount and the rest comes back from the caregiver's share of that payment; Stripe doesn't return its processing fee on a refund, so that stays with the caregiver. A lost dispute is treated like a full refund of the disputed amount: HelperBoard gives back its 0.75% on it, the rest comes back from the caregiver's share, and Stripe's processing fee and dispute fee are the caregiver's. Any of these amounts that the caregiver's share of the payment no longer covers is recovered from the caregiver's future Stripe payouts once HelperBoard turns that on; until then HelperBoard records it and may ask the caregiver to settle it." },
      { text: "Paying outside the app is possible at any time except while a card payment for that invoice is in progress (at most 35 minutes, or until the person paying cancels it). HelperBoard only records payments made outside the app." },
    ],
  },
];

export const SIGN_UP_CONSENT = "I agree to the Terms of Service and Privacy Policy, and I'm 13 or older.";

export const PRIVACY_STORES_SUBTITLE = "The information HelperBoard collects and stores";

export const PRIVACY_DATA_TYPES = [
  {
    title: "Your Account",
    description: "Your name, your email, and how you sign in (email, Apple or Google)",
  },
  {
    title: "Your Consents",
    description:
      "Each time you agree to the Terms and Privacy Policy and confirm you're 13 or older: which version you agreed to, when, and the app version you used",
  },
  {
    title: "This Device",
    description: "Your notification settings and this device's push notification token",
  },
] as const;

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
