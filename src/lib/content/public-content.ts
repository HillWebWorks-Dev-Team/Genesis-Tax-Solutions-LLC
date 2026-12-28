import { cacheTag } from "next/cache";
import { contentFields, phoneTelFromDisplay } from "@/lib/content/catalog";
import { prisma } from "@/lib/db";
import { siteConfig } from "@/lib/site-config";

export const SITE_CONTENT_TAG = "site-content";

export type PublicContent = {
  announcement: string;
  promoEnabled: boolean;
  promoHeading: string;
  promoText: string;
  promoLinkLabel: string;
  promoLinkHref: string;
  promoImage: string;
  phoneDisplay: string;
  phoneTel: string;
  faxDisplay: string;
  textDisplay: string;
  textTel: string;
  officeHours: string;
  email: string;
  taxReminders: string;
  faqBody: string;
  referralDetails: string;
  newsletterArchive: string;
  externalLinks: Array<{ label: string; href: string }>;
  squareBookingUrl: string;
  appointmentNote: string;
  easyAdvanceEnabled: boolean;
  easyAdvanceText: string;
  address: {
    line1: string;
    line2: string;
    note: string;
  };
  mailingAddress: {
    line1: string;
    line2: string;
  };
  ownerName: string;
  ownerTitle: string;
  aboutHeadline: string;
  aboutBody: string;
  aboutTeaser: string;
  aboutPortraitImage: string;
  services: Array<{
    slug: string;
    title: string;
    summary: string;
    body: string;
    href: string;
    icon: "calculator" | "pen" | "chart" | "landmark";
  }>;
};

function valueMap(rows: { key: string; value: string }[]) {
  return Object.fromEntries(rows.map((row) => [row.key, row.value]));
}

function pick(
  map: Record<string, string>,
  key: string,
  fallback: string,
) {
  const value = map[key];
  return typeof value === "string" && value.trim() ? value : fallback;
}

const STALE_ABOUT_HEADLINE =
  "A client-first approach to tax and notary support";
const STALE_ABOUT_BODY_PREFIX =
  "Genesis Tax Solutions LLC, operating as Genesis Tax";

function catalogDefault(key: string) {
  return contentFields.find((field) => field.key === key)?.defaultValue ?? "";
}

function replaceStaleAboutCopy(map: Record<string, string>) {
  const headline = map.about_headline?.trim() ?? "";
  const body = map.about_body?.trim() ?? "";
  if (
    headline !== STALE_ABOUT_HEADLINE &&
    !body.startsWith(STALE_ABOUT_BODY_PREFIX)
  ) {
    return map;
  }

  return {
    ...map,
    about_headline:
      headline === STALE_ABOUT_HEADLINE
        ? catalogDefault("about_headline")
        : map.about_headline,
    about_body: body.startsWith(STALE_ABOUT_BODY_PREFIX)
      ? catalogDefault("about_body")
      : map.about_body,
  };
}

const requiredResourceLinks = [
  {
    label: "IRS Tax Withholding Estimator",
    href: "https://apps.irs.gov/app/tax-withholding-estimator",
  },
  {
    label: "Where's My Refund",
    href: "https://www.irs.gov/refunds",
  },
];

function withRequiredResourceLinks(value: string) {
  const links = value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [label, href] = line.split("|").map((part) => part.trim());
      return { label: label || href, href: href || label };
    })
    .filter((link) => link.href.startsWith("http"));

  for (const required of requiredResourceLinks) {
    if (!links.some((link) => link.href === required.href)) {
      links.push(required);
    }
  }

  return links;
}

function publicLink(href: string) {
  if (href === "/book-appointment" || href === "/book-appointment/") {
    return "/contact/";
  }
  return href;
}

export async function getContentMap() {
  "use cache";
  cacheTag(SITE_CONTENT_TAG);

  const defaults = Object.fromEntries(
    contentFields.map((field) => [field.key, field.defaultValue]),
  );

  try {
    const rows = await prisma.siteSetting.findMany();
    return replaceStaleAboutCopy({ ...defaults, ...valueMap(rows) });
  } catch {
    return replaceStaleAboutCopy(defaults);
  }
}

export async function getPublicContent(): Promise<PublicContent> {
  "use cache";
  cacheTag(SITE_CONTENT_TAG);

  const map = await getContentMap();

  return {
    announcement: pick(map, "announcement", siteConfig.announcement),
    promoEnabled: pick(map, "promo_enabled", "false") === "true",
    promoHeading: pick(map, "promo_heading", "Tax season support is available"),
    promoText: pick(
      map,
      "promo_text",
      "Call or email for tax preparation, notary services, and year-round support.",
    ),
    promoLinkLabel: pick(map, "promo_link_label", "Contact Us"),
    promoLinkHref: publicLink(
      pick(map, "promo_link_href", "/contact/"),
    ),
    promoImage: pick(map, "promo_image", ""),
    phoneDisplay: pick(map, "phone_display", siteConfig.phoneDisplay),
    phoneTel: phoneTelFromDisplay(
      pick(map, "phone_display", siteConfig.phoneDisplay),
    ),
    faxDisplay: pick(map, "fax_display", siteConfig.faxDisplay),
    textDisplay: pick(map, "text_display", siteConfig.textDisplay),
    textTel: phoneTelFromDisplay(
      pick(map, "text_display", siteConfig.textDisplay),
    ),
    officeHours: pick(
      map,
      "office_hours",
      "Call or text the office for current hours and availability.",
    ),
    email: pick(map, "email", siteConfig.email),
    taxReminders: pick(map, "tax_reminders", catalogDefault("tax_reminders")),
    faqBody: pick(map, "faq_body", catalogDefault("faq_body")),
    referralDetails: pick(
      map,
      "referral_details",
      catalogDefault("referral_details"),
    ),
    newsletterArchive: pick(
      map,
      "newsletter_archive",
      catalogDefault("newsletter_archive"),
    ),
    externalLinks: withRequiredResourceLinks(
      pick(map, "external_links", catalogDefault("external_links")),
    ),
    squareBookingUrl: pick(map, "square_booking_url", ""),
    appointmentNote: pick(
      map,
      "appointment_note",
      catalogDefault("appointment_note"),
    ),
    easyAdvanceEnabled: pick(map, "easy_advance_enabled", "false") === "true",
    easyAdvanceText: pick(
      map,
      "easy_advance_text",
      catalogDefault("easy_advance_text"),
    ),
    address: {
      line1: pick(map, "office_line1", siteConfig.address.line1),
      line2: pick(map, "office_line2", siteConfig.address.line2),
      note: pick(map, "office_note", siteConfig.address.note),
    },
    mailingAddress: {
      line1: pick(map, "mailing_line1", siteConfig.mailingAddress.line1),
      line2: pick(map, "mailing_line2", siteConfig.mailingAddress.line2),
    },
    ownerName: pick(map, "owner_name", siteConfig.ownerName),
    ownerTitle: pick(map, "owner_title", siteConfig.ownerTitle),
    aboutHeadline: pick(
      map,
      "about_headline",
      catalogDefault("about_headline"),
    ),
    aboutBody: pick(map, "about_body", ""),
    aboutTeaser: pick(map, "about_teaser", ""),
    aboutPortraitImage: pick(map, "about_portrait_image", ""),
    services: siteConfig.services.map((service) => ({
      slug: service.slug,
      title: pick(map, `service_${service.slug}_title`, service.title),
      summary: pick(
        map,
        `service_${service.slug}_summary`,
        service.description,
      ),
      body: pick(map, `service_${service.slug}_body`, service.description),
      href: service.href,
      icon: service.icon,
    })),
  };
}
