import { saveContentFieldAction } from "@/lib/content/actions";
import { getContentMap } from "@/lib/content/public-content";

export default async function AdminVisibilityPage() {
  const map = await getContentMap();
  const verification = map.google_site_verification || "";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl text-brand-navy">Visibility</h2>
        <p className="mt-2 max-w-3xl text-sm text-brand-slate">
          These settings help Google and the office see how the website is found.
          Visitor counts appear in the Vercel project after Web Analytics is
          enabled there and the site is deployed.
        </p>
      </div>

      <section className="border border-brand-navy/10 bg-white p-5">
        <h3 className="font-display text-2xl text-brand-navy">Website analytics</h3>
        <p className="mt-2 text-sm text-brand-slate">
          Vercel Web Analytics is installed on the website. It uses the existing
          Vercel hosting account. Open the Vercel project, choose Analytics, and
          enable Web Analytics. No separate Google Analytics account is required
          for this.
        </p>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-brand-navy">
          <li>Newsletter visits can be tracked with links that include the page address.</li>
          <li>Ask Busta visits show up as /ask-busta/ in the analytics pages list.</li>
          <li>Local Jacksonville and nationwide tax searches are reviewed in Google Search Console.</li>
        </ul>
      </section>

      <section className="border border-brand-navy/10 bg-white p-5">
        <h3 className="font-display text-2xl text-brand-navy">Search files</h3>
        <ul className="mt-3 space-y-2 text-sm">
          <li>
            <a className="text-brand-pink underline" href="https://www.gtsnotarytax.com/sitemap.xml">
              Sitemap
            </a>
          </li>
          <li>
            <a className="text-brand-pink underline" href="https://www.gtsnotarytax.com/robots.txt">
              Robots file
            </a>
          </li>
        </ul>
      </section>

      <form action={saveContentFieldAction} className="border border-brand-navy/10 bg-white p-5">
        <input type="hidden" name="key" value="google_site_verification" />
        <label className="block text-sm text-brand-navy">
          Google Search Console verification code
          <input
            name="value"
            defaultValue={verification}
            className="mt-2 w-full border border-brand-navy/15 px-3 py-2"
          />
        </label>
        <p className="mt-2 text-sm text-brand-slate">
          After saving, add the sitemap in Search Console. The code comes from
          the Google account that owns the business listing.
        </p>
        <button type="submit" className="mt-4 bg-brand-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">
          Save verification code
        </button>
      </form>
    </div>
  );
}
