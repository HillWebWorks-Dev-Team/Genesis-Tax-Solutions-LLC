import { siteConfig } from "@/lib/site-config";

export type ContentField = {
  key: string;
  label: string;
  section:
    | "business"
    | "banners"
    | "about"
    | "services"
    | "media"
    | "resources"
    | "booking"
    | "visibility";
  rows?: number;
  hint?: string;
  defaultValue: string;
  type?: "text" | "textarea" | "image" | "toggle";
};

export const contentFields: ContentField[] = [
  {
    key: "announcement",
    label: "Announcement bar",
    section: "banners",
    rows: 2,
    defaultValue: siteConfig.announcement,
  },
  {
    key: "promo_enabled",
    label: "Show promo banner",
    section: "banners",
    type: "toggle",
    defaultValue: "false",
    hint: "Turns the homepage promo strip on or off.",
  },
  {
    key: "promo_heading",
    label: "Promo heading",
    section: "banners",
    defaultValue: "Tax season support is available",
  },
  {
    key: "promo_text",
    label: "Promo text",
    section: "banners",
    rows: 3,
    defaultValue:
      "Call or email for tax preparation, notary services, and year-round support.",
  },
  {
    key: "promo_link_label",
    label: "Promo button label",
    section: "banners",
    defaultValue: "Contact Us",
  },
  {
    key: "promo_link_href",
    label: "Promo button link",
    section: "banners",
    defaultValue: "/contact/",
  },
  {
    key: "promo_image",
    label: "Promo image",
    section: "banners",
    type: "image",
    defaultValue: "",
    hint: "Optional. Upload a JPG, PNG, or WebP.",
  },
  {
    key: "phone_display",
    label: "Phone display",
    section: "business",
    defaultValue: siteConfig.phoneDisplay,
  },
  {
    key: "fax_display",
    label: "Fax display",
    section: "business",
    defaultValue: siteConfig.faxDisplay,
  },
  {
    key: "text_display",
    label: "Cell / text number",
    section: "business",
    defaultValue: siteConfig.textDisplay,
  },
  {
    key: "office_hours",
    label: "Office hours",
    section: "business",
    rows: 3,
    defaultValue: "Call or text the office for current hours and availability.",
  },
  {
    key: "email",
    label: "Public email",
    section: "business",
    defaultValue: siteConfig.email,
  },
  {
    key: "office_line1",
    label: "Office address line 1",
    section: "business",
    defaultValue: siteConfig.address.line1,
  },
  {
    key: "office_line2",
    label: "Office address line 2",
    section: "business",
    defaultValue: siteConfig.address.line2,
  },
  {
    key: "office_note",
    label: "Office note",
    section: "business",
    rows: 2,
    defaultValue: siteConfig.address.note,
  },
  {
    key: "mailing_line1",
    label: "Mailing address line 1",
    section: "business",
    defaultValue: siteConfig.mailingAddress.line1,
  },
  {
    key: "mailing_line2",
    label: "Mailing address line 2",
    section: "business",
    defaultValue: siteConfig.mailingAddress.line2,
  },
  {
    key: "owner_name",
    label: "Owner name",
    section: "about",
    defaultValue: siteConfig.ownerName,
  },
  {
    key: "owner_title",
    label: "Owner title",
    section: "about",
    defaultValue: siteConfig.ownerTitle,
  },
  {
    key: "about_headline",
    label: "About headline",
    section: "about",
    defaultValue: "Experience You Can Trust. Service You Deserve.",
  },
  {
    key: "about_body",
    label: "About page body",
    section: "about",
    rows: 8,
    defaultValue:
      "With over 20 years of experience in tax preparation and 10 years of experience in notary services, Maxcieen Telford is the driving force behind Genesis Tax & Notary Solutions.\n\nHer passion for helping others, commitment to integrity, and dedication to financial education are the foundation of her business. She believes that tax preparation should be more than an annual transaction—it should be an opportunity to educate, empower, and position individuals, families, and business owners for greater financial success.\n\nMaxcieen specializes in individual and small business tax preparation, self-employment income, rental property taxation, prior-year and amended tax returns, IRS correspondence, audit assistance, and penalty abatement assistance. She also provides professional, mobile, and remote online notary services.\n\nBased in Jacksonville, Florida, Genesis Tax & Notary Solutions proudly serves tax clients nationwide, including those in New York and Connecticut, where Maxcieen is registered to prepare tax returns. Through convenient virtual services, clients receive personalized, professional assistance regardless of their location.\n\nBeyond her professional accomplishments, Maxcieen is a devoted wife, mother, grandmother, and entrepreneur who understands the importance of financial stability, family, and building a lasting legacy. She brings those same values into every client relationship.\n\nHer mission is simple: to provide accurate, reliable, and affordable services while building lasting relationships based on trust, transparency, and exceptional customer care.\n\nAt Genesis Tax & Notary Solutions, you are not just a number—you are a valued client whose financial well-being matters.\n\n“My goal is not simply to prepare your taxes, but to help you understand your finances, make informed decisions, and move forward with confidence.”\n\n— Maxcieen M. Telford, CEO",
  },
  {
    key: "about_teaser",
    label: "Homepage about teaser",
    section: "about",
    rows: 4,
    defaultValue:
      "Serving clients from Jacksonville, Florida with careful preparation, clear explanations, and practical next steps for tax and notary needs.",
  },
  {
    key: "service_tax-preparation_title",
    label: "Tax Preparation title",
    section: "services",
    defaultValue: "Tax Preparation",
  },
  {
    key: "service_tax-preparation_summary",
    label: "Tax Preparation summary",
    section: "services",
    rows: 3,
    defaultValue: siteConfig.services[0].description,
  },
  {
    key: "service_tax-preparation_body",
    label: "Tax Preparation page body",
    section: "services",
    rows: 5,
    defaultValue:
      "Whether you are an individual filer, a family household, or a self-employed professional, Genesis Tax & Notary Solutions helps you prepare and file with confidence. We focus on organized document intake, careful review, and plain-language explanations.",
  },
  {
    key: "service_notary-services_title",
    label: "Notary Services title",
    section: "services",
    defaultValue: "Notary Services",
  },
  {
    key: "service_notary-services_summary",
    label: "Notary Services summary",
    section: "services",
    rows: 3,
    defaultValue: siteConfig.services[1].description,
  },
  {
    key: "service_notary-services_body",
    label: "Notary Services page body",
    section: "services",
    rows: 5,
    defaultValue:
      "Need a document notarized? We offer general notary services with flexible scheduling. Tell us what you need signed and we will confirm availability, required identification, and the best appointment format.",
  },
  {
    key: "service_business-support_title",
    label: "Business Support title",
    section: "services",
    defaultValue: "Business Support",
  },
  {
    key: "service_business-support_summary",
    label: "Business Support summary",
    section: "services",
    rows: 3,
    defaultValue: siteConfig.services[2].description,
  },
  {
    key: "service_business-support_body",
    label: "Business Support page body",
    section: "services",
    rows: 5,
    defaultValue:
      "Small businesses need clear tax guidance year-round. We help with organized records, practical planning conversations, and support that fits the way you work.",
  },
  {
    key: "service_irs-tax-support_title",
    label: "IRS / Tax Resolution title",
    section: "services",
    defaultValue: "IRS / Tax Resolution Support",
  },
  {
    key: "service_irs-tax-support_summary",
    label: "IRS / Tax Resolution summary",
    section: "services",
    rows: 3,
    defaultValue: siteConfig.services[3].description,
  },
  {
    key: "service_irs-tax-support_body",
    label: "IRS / Tax Resolution page body",
    section: "services",
    rows: 5,
    defaultValue:
      "Received an IRS notice? We help you understand what it means, what documents matter, and what practical next steps look like so you can respond with clarity.",
  },
  {
    key: "tax_reminders",
    label: "Tax reminders and important dates",
    section: "resources",
    rows: 5,
    defaultValue:
      "Watch this page for filing-season reminders and important tax dates.",
  },
  {
    key: "faq_body",
    label: "Frequently asked questions",
    section: "resources",
    rows: 6,
    defaultValue:
      "Appointments are preferred, not required. Call or text the office with tax, notary, or scheduling questions.",
  },
  {
    key: "referral_details",
    label: "Referral program details",
    section: "resources",
    rows: 4,
    defaultValue:
      "Ask the office for current client referral program details.",
  },
  {
    key: "newsletter_archive",
    label: "Newsletter archive",
    section: "resources",
    rows: 4,
    defaultValue:
      "The Genesis Connection is the monthly newsletter. Past editions will be listed here.",
  },
  {
    key: "external_links",
    label: "External resource links",
    section: "resources",
    rows: 4,
    defaultValue:
      "IRS|https://www.irs.gov/\nIRS Tax Withholding Estimator|https://apps.irs.gov/app/tax-withholding-estimator\nWhere's My Refund|https://www.irs.gov/refunds",
    hint: "One link per line, written as Label|https://example.com",
  },
  {
    key: "square_booking_url",
    label: "Square booking link",
    section: "booking",
    defaultValue:
      "https://book.squareup.com/appointments/50brfbsr7pcwbp/location/L7CNFS30SRTD5/services",
    hint: "Public Square booking link. The appointment request form stays available until Square booking is verified.",
  },
  {
    key: "appointment_note",
    label: "Appointment note",
    section: "booking",
    rows: 3,
    defaultValue:
      "Appointments are preferred, not required. To ensure every client receives our undivided attention and quality service, appointments are strongly encouraged.",
  },
  {
    key: "easy_advance_enabled",
    label: "Publish Easy Advance announcement",
    section: "booking",
    type: "toggle",
    defaultValue: "false",
    hint: "Republic Bank authorized Easy Advance for January 2 through February 28, 2027. Turn this on only after the original advertisement artwork is uploaded.",
  },
  {
    key: "easy_advance_text",
    label: "Easy Advance announcement text",
    section: "booking",
    rows: 3,
    defaultValue:
      "Refund advance information will be posted here only after final approval.",
  },
  {
    key: "google_analytics_id",
    label: "Google Analytics measurement ID",
    section: "visibility",
    defaultValue: "",
    hint: "Paste the GA4 measurement ID that starts with G-.",
  },
  {
    key: "google_site_verification",
    label: "Google Search Console verification code",
    section: "visibility",
    defaultValue: "",
    hint: "Paste only the content value from the Google verification meta tag.",
  },
  {
    key: "about_portrait_image",
    label: "About portrait image override",
    section: "media",
    type: "image",
    defaultValue: "",
    hint: "Leave blank to keep the current portrait.",
  },
];

export const contentSections = [
  { id: "business", label: "Business info" },
  { id: "banners", label: "Announcement & promo" },
  { id: "about", label: "About copy" },
  { id: "services", label: "Services" },
  { id: "media", label: "Images" },
  { id: "resources", label: "Resources" },
  { id: "booking", label: "Appointments & announcements" },
  { id: "visibility", label: "Google visibility" },
] as const;

export function phoneTelFromDisplay(display: string) {
  const digits = display.replace(/\D/g, "");
  if (!digits) return siteConfig.phoneTel;
  return digits.startsWith("1") ? `+${digits}` : `+1${digits}`;
}
