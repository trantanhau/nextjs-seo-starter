import Script from "next/script";
import { getAnalyticsConfig } from "@/lib/env";
import { getActiveAnalyticsProvider } from "@/lib/analytics";

export function Analytics() {
  const provider = getActiveAnalyticsProvider();
  const config = getAnalyticsConfig();

  if (!provider) return null;

  if (provider === "plausible") {
    if (!config.plausibleDomain) return null;
    return (
      <Script
        defer
        data-domain={config.plausibleDomain}
        src={config.plausibleSrc}
        strategy="afterInteractive"
      />
    );
  }

  if (provider === "umami") {
    if (!config.umamiWebsiteId) return null;
    return (
      <Script
        defer
        data-website-id={config.umamiWebsiteId}
        src={config.umamiSrc}
        strategy="afterInteractive"
      />
    );
  }

  if (provider === "posthog") {
    if (!config.posthogKey) return null;
    return (
      <Script id="posthog-analytics" strategy="afterInteractive">
        {`
          !(function(t,e){var o,n,p,r;e.__SV=1,window.posthog=e,e._i=[],e.init=function(i,s,a){
          function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){
          t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",
          p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);
          var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){
          var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){
          return u.toString(1)+".people (stub)"},o="capture identify alias people.set people.set_once register register_once unregister opt_in_capturing opt_out_capturing has_opted_out_capturing".split(" "),
          n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)})(document,window.posthog||[]);
          posthog.init('${config.posthogKey}', { api_host: '${config.posthogHost}' });
        `}
      </Script>
    );
  }

  if (provider === "ga" || provider === "ga4") {
    if (!config.gaId) return null;
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${config.gaId}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${config.gaId}');
          `}
        </Script>
      </>
    );
  }

  return null;
}
