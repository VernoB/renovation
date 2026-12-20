import Script from "next/script";
import { gaMeasurementId } from "@/lib/analytics";
import { getNonce } from "@/lib/nonce";

export async function GoogleAnalytics() {
  const id = gaMeasurementId();
  if (!id) return null;
  const nonce = await getNonce();
  return <>
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" nonce={nonce} />
    <Script id="ga4-init" strategy="afterInteractive" nonce={nonce}>{`
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${id}', { anonymize_ip: true });
    `}</Script>
  </>;
}
