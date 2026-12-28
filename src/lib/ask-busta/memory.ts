import { prisma } from "@/lib/db";
import { siteConfig } from "@/lib/site-config";

export const ASK_BUSTA_MEMORY_KEY = "ask_busta_memory";

export const defaultAskBustaMemory = `
Genesis Tax & Notary Solutions is operated by Genesis Tax Solutions LLC.
Owner: Maxcieen Telford, Tax Professional and Notary Public, CEO.
Brand line: Life Happens. Relax. We've Got Your Taxes!

Office:
- ${siteConfig.address.line1}, ${siteConfig.address.line2}
- ${siteConfig.address.note}
- Mailing address: ${siteConfig.mailingAddress.line1}, ${siteConfig.mailingAddress.line2}
- Office phone: ${siteConfig.phoneDisplay}
- Cell / text: ${siteConfig.textDisplay}
- Fax: ${siteConfig.faxDisplay}
- Office email: ${siteConfig.email}
- Ask Busta and newsletter email: ${siteConfig.newsletterEmail}
- Hours: call or text the office for current hours and availability.

Services:
- Tax preparation for individuals, families, self-employed clients, and eligible businesses.
- Notary services: in-office, mobile, and remote online notarization when eligible.
- Business support and year-round tax guidance.
- IRS notice, correspondence, audit, and penalty-abatement assistance.
- Prior-year and amended returns, self-employment income, and rental property taxation.
- Nationwide virtual tax service, including clients in New York and Connecticut where Maxcieen is registered.

About Maxcieen:
- Over 20 years of tax preparation experience and 10 years of notary experience.
- Mission: accurate, reliable, affordable service and lasting client relationships.

Appointments:
- Appointments are preferred, not required. Appointments are strongly encouraged so every client receives undivided attention.
- Book online: https://book.squareup.com/appointments/50brfbsr7pcwbp/location/L7CNFS30SRTD5/services
- The appointment request form remains on the website until Square booking is fully verified.

Website:
- Home: https://www.gtsnotarytax.com/
- Newsletter signup: https://www.gtsnotarytax.com/newsletter/
- Ask Busta: https://www.gtsnotarytax.com/ask-busta/
- Forms and resources: https://www.gtsnotarytax.com/resources/
- Contact: https://www.gtsnotarytax.com/contact/
- Schedule C worksheet: https://www.gtsnotarytax.com/forms/schedule-c-worksheet/

Newsletter:
- The Genesis Connection — Beyond the Return.
- Free monthly newsletter for tax updates, deadlines, business resources, notary information, and Ask Busta.
- Email signup and optional SMS consent are separate.
- January newsletter is planned through Proton Mail. Later monthly editions go through Mailchimp.

Forms:
- Public forms are blank worksheets and guides only.
- Fillable PDFs should be opened in Adobe Acrobat Reader.
- Completed tax documents must not be sent through the public website.
- Identity verification checklist is reference-only.
- 1095-A guide helps clients obtain the official Marketplace statement.

Ask Busta:
- Fact or Fiction is the monthly newsletter quiz.
- Email ${siteConfig.newsletterEmail} is the primary way to submit an Ask Busta question.
- Do not collect Social Security numbers, bank details, or confidential tax documents in chat or email.

Seasonal products:
- Republic Bank authorized Easy Advance and Refund Transfer.
- Easy Advance is available January 2 through February 28, 2027, with advertised amounts from $500 to $7,500, subject to eligibility and approval.
- Do not promise approval or a specific loan amount.

Helpful IRS links:
- IRS: https://www.irs.gov/
- Tax Withholding Estimator: https://apps.irs.gov/app/tax-withholding-estimator
- Where's My Refund: https://www.irs.gov/refunds
`.trim();

export async function getAskBustaMemory() {
  try {
    const row = await prisma.siteSetting.findUnique({
      where: { key: ASK_BUSTA_MEMORY_KEY },
    });
    const value = row?.value.trim();
    return value || defaultAskBustaMemory;
  } catch {
    return defaultAskBustaMemory;
  }
}
