// HelperBoard's legal and account text, copied word for word from the app
// (github.com/Jarrodhale08/elder-care: app/settings/terms.tsx,
// app/settings/privacy.tsx, src/legal/consentTexts.ts, src/utils/deleteAccount.ts).
// The app was renamed from CareShift; its link scheme is still careshift://.
// The app picks one store by platform; the web names both. Change the app
// first; tests/helperboard.test.ts fails when this text drifts from it.

export const HELPERBOARD_POLICY_VERSION = "2026-12-12";
export const HELPERBOARD_POLICY_DATE = "December 12, 2026";
export const HELPERBOARD_PRIVACY_DATE = "December 12, 2026";
export const HELPERBOARD_EMAIL_DELETION_DAYS = 30;
export const HELPERBOARD_EMAIL = "jarrod@jandhtechnology.com";
export const HELPERBOARD_APP_URL = "careshift://";
export const HELPERBOARD_DEVELOPER = "J & H Technology LLC";

export const WEB_STORE_NAME = "the Apple App Store or the Google Play Store";
export const WEB_STORE_ACCOUNT = "Apple ID or Google Play account";
export const WEB_FAMILY_CONTROLS =
  "Apple's Family Sharing controls, such as Ask to Buy, or Google Play's parental controls, such as purchase approvals in Google Family Link";
const STORE_NAME = WEB_STORE_NAME;
const STORE_ACCOUNT = WEB_STORE_ACCOUNT;
const FAMILY_CONTROLS = WEB_FAMILY_CONTROLS;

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
      { text: "By accessing or using our Apps, you confirm that you are 13 or older and will comply with these Terms and all applicable laws. If you are under 18, you also confirm that your parent or legal guardian has agreed to these Terms (see section 12)." },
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
    title: "12. Age Requirement and Users Under 18",
    paragraphs: [
      { text: "You must be 13 or older to use HelperBoard, in any role, including as a Care Lead. Nobody under 13 may create an account, and we do not knowingly collect personal information from children under 13. If we learn that a child under 13 has created an account, we will delete it. If you believe a child under 13 has given us personal information, please contact us at jarrod@jandhtechnology.com." },
      { kind: "subheading", text: "Users aged 13 to 17" },
      { text: "If you are under 18, you may use HelperBoard only if your parent or legal guardian agrees to these Terms. By agreeing, your parent or guardian accepts these Terms on your behalf and accepts responsibility for your use of the Apps, including the care shifts you take and the content you post." },
      { kind: "subheading", text: "Purchases by users under 18" },
      { text: `Purchases in the Apps are made only through ${STORE_NAME}. If you are under 18, they are subject to ${FAMILY_CONTROLS}, which your parent or guardian manages for your ${STORE_ACCOUNT}.` },
    ],
  },
];

export const SIGN_UP_CONSENT =
  "I agree to the Terms of Service and Privacy Policy. I'm 13 or older, and if I'm under 18, my parent or guardian agrees too.";

export const PRIVACY_STORES_SUBTITLE = "The information HelperBoard collects and stores";

export const PRIVACY_DATA_TYPES = [
  {
    title: "Your Account",
    description: "Your name, your email, and how you sign in (email, Apple or Google)",
  },
  {
    title: "Your Consents",
    description:
      "Each time you agree to the Terms and Privacy Policy and confirm you're 13 or older (with a parent or guardian's agreement if you're under 18): which version you agreed to, when, and the app version you used",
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

export const DELETE_CONFIRM_WORD = "DELETE";

// Copied word for word from the app's list of approved not-covered sentences; no other wording may name that law.
export const NOT_A_COVERED_ENTITY =
  "HelperBoard is not a HIPAA covered entity or business associate, and information you put in the app is not protected health information under HIPAA.";
