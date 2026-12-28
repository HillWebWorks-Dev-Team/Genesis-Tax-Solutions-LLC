import { saveContentFieldAction } from "@/lib/content/actions";
import { getContentMap } from "@/lib/content/public-content";
import {
  readGoogleAnalyticsId,
  readGoogleSiteVerification,
} from "@/components/analytics/GoogleAnalytics";

export default async function AdminVisibilityPage() {
  const map = await getContentMap();
  const verification = readGoogleSiteVerification(map.google_site_verification);
  const measurementId = readGoogleAnalyticsId(map.google_analytics_id);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl text-brand-navy">Visibility</h2>
        <p className="mt-2 max-w-3xl text-sm text-brand-slate">
          Google Analytics and Search Console are ready. Paste the IDs from the
          GTS Google account. Visitor counts appear after the measurement ID is
          saved and the site is published.
        </p>
      </div>

      <section className="border border-brand-navy/10 bg-white p-5">
        <h3 className="font-display text-2xl text-brand-navy">Google Analytics</h3>
        <p className="mt-2 text-sm text-brand-slate">
          Create a GA4 property in the GTS Google account, then paste the
          measurement ID that starts with G-. No password is stored on the
          website.
        </p>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-brand-navy">
          <li>Newsletter visits show up as /newsletter/.</li>
          <li>Ask Busta visits show up as /ask-busta/.</li>
          <li>Search Console uses the same Google account and the sitemap below.</li>
        </ul>
      </section>

      <form action={saveContentFieldAction} className="border border-brand-navy/10 bg-white p-5">
        <input type="hidden" name="key" value="google_analytics_id" />
        <label className="block text-sm text-brand-navy">
          Google Analytics measurement ID
          <input
            name="value"
            defaultValue={measurementId}
            placeholder="G-XXXXXXXXXX"
            className="mt-2 w-full border border-brand-navy/15 px-3 py-2"
          />
        </label>
        <button type="submit" className="mt-4 bg-brand-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">
          Save measurement ID
        </button>
      </form>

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
          Paste only the content value from the Google verification meta tag.
          After saving, add the sitemap in Search Console.
        </p>
        <button type="submit" className="mt-4 bg-brand-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">
          Save verification code
        </button>
      </form>
    </div>
  );
}
