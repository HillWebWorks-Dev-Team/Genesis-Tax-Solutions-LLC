import Script from "next/script";

const MEASUREMENT_ID = /^G-[A-Z0-9]+$/;

export function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  const id = measurementId.trim().toUpperCase();
  if (!MEASUREMENT_ID.test(id)) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${id}');
        `}
      </Script>
    </>
  );
}

export function readGoogleAnalyticsId(value?: string | null) {
  const fromSetting = value?.trim() || "";
  const fromEnv = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";
  return fromSetting || fromEnv;
}

export function readGoogleSiteVerification(value?: string | null) {
  const fromSetting = value?.trim() || "";
  const fromEnv = process.env.GOOGLE_SITE_VERIFICATION?.trim() || "";
  return fromSetting || fromEnv;
}
