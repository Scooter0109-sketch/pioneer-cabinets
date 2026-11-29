import Script from "next/script";

/** Loads GA4 and/or Google Ads tags only when their IDs are configured. */
export function Analytics() {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  const ads = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  const primary = ga || ads;
  if (!primary) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${primary}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());${
          ga ? `gtag('config','${ga}',{anonymize_ip:true});` : ""
        }${ads ? `gtag('config','${ads}');` : ""}`}
      </Script>
    </>
  );
}
