# meta-ad-url-unwrapper

Zero-dependency JavaScript/TypeScript utility to decode `l.facebook.com/l.php?u=...` and `l.instagram.com/?u=...` redirect links from the public **Meta Ad Library**, strip `fbclid` and noisy ad-tracking tokens, and pivot destination landing pages by frequency without firing competitor Meta Pixels.

## Live Free Tools, Open Specs & Official Browser Extensions

- **Free Browser Web Unwrapper (Zero Install):** https://adswipevault.com/tools/facebook-ad-library-url-unwrapper
- **Free Shopify Store & 28-Pixel Stack X-Ray:** https://adswipevault.com/tools/shopify-store-ad-stack-xray
- **Ad Longevity & 0–99 Anti-Zombie Winner Calculator:** https://adswipevault.com/tools/ad-longevity-winner-calculator
- **2026 Meta Ad Library Benchmark & MIT Sample Dataset:** https://adswipevault.com/meta-ad-library-2026-creative-dom-benchmark
- **Companion MIT Repo (17-Column UTF-8 BOM CSV Spec):** https://github.com/jackyhuzi/meta-ad-library-csv-schema
- **Official Chrome Web Store Extension (Free Tier):** https://chromewebstore.google.com/detail/pdmgokdibpaemiblkhdikljoiegkpiom
- **Official Microsoft Edge Add-on (Free Tier):** https://microsoftedge.microsoft.com/addons/detail/ojlkaanoefglehkdbemonelbeghgiafo
- **AdSwipeVault Homepage:** https://adswipevault.com/

## Quick Usage (ESM / Node / Cloudflare Workers / Browser)

```js
import { unwrapMetaAdUrl, pivotLandingPages } from "./index.mjs";

const clean = unwrapMetaAdUrl(
  "https://l.facebook.com/l.php?u=https%3A%2F%2Fvervecookware.co%2Fpages%2Fbundle%3Futm_source%3Dfb%26fbclid%3DIwAR99x"
);
// => { cleanUrl: "https://vervecookware.co/pages/bundle", domain: "vervecookware.co" }
```

## 17-Column UTF-8 BOM Meta Ad Library CSV Standard (v2.8)

Used by [AdSwipeVault v2.8](https://adswipevault.com/) for zero-mojibake Windows Excel, Google Sheets, and Notion creative brief imports:

```text
library_id,advertiser_name,status,start_date,active_days,duplicate_count,winner_score,eu_reach,media_type,asset_count,board,tags,creative_brief_note,media_hd_url,clean_landing_page_url,landing_domain,ad_primary_copy
```

## License

MIT
