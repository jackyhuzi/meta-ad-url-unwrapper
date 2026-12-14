# meta-ad-url-unwrapper

Zero-dependency JavaScript/TypeScript utility to decode `l.facebook.com/l.php?u=...` and `l.instagram.com/?u=...` redirect links from the public **Meta Ad Library**, strip `fbclid` and noisy ad-tracking tokens, and pivot destination landing pages by frequency without firing competitor Meta Pixels.

## Live Tools & Official Browser Extensions

- **Free Browser Web Unwrapper (Zero Install):** https://adswipevault.com/tools/facebook-ad-library-url-unwrapper.html
- **Ad Longevity & Creative Naming Calculator:** https://adswipevault.com/tools/ad-longevity-winner-calculator.html
- **Official Chrome Web Store Extension (Free Tier):** https://chromewebstore.google.com/detail/pdmgokdibpaemiblkhdikljoiegkpiom
- **Official Microsoft Edge Add-on (Free Tier):** https://microsoftedge.microsoft.com/addons/detail/ojlkaanoefglehkdbemonelbeghgiafo
- **AdSwipeVault Homepage:** https://adswipevault.com/

## Quick Usage (ESM / Node / Cloudflare Workers / Browser)

```js
import { unwrapMetaAdUrl, pivotLandingPages } from "./index.mjs";

const clean = unwrapMetaAdUrl(
  "https://l.facebook.com/l.php?u=https%3A%2F%2Fhexclad.com%2Fpages%2Fbundle%3Futm_source%3Dfb%26fbclid%3DIwAR99x"
);
// => { cleanUrl: "https://hexclad.com/pages/bundle", domain: "hexclad.com" }
```

## 15-Column Meta Ad Library CSV Standard

Used by [AdSwipeVault](https://adswipevault.com/) for Google Sheets, Excel, and Notion creative brief imports:

```text
library_id,advertiser_name,status,start_date,active_days,duplicate_count,media_type,asset_count,board,tags,creative_brief_note,media_hd_url,clean_landing_page_url,landing_domain,ad_primary_copy
```

## License

MIT
