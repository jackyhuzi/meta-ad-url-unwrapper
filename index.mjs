const DEFAULT_STRIP_KEYS = new Set([
  "fbclid", "gclid", "ttclid", "msclkid", "_ga", "_gl",
  "h", "__tn__", "h_ad_id", "fbc_id", "ad_id", "adset_id", "campaign_id"
]);

export function unwrapMetaAdUrl(rawHref, options = { stripUtm: true }) {
  if (!rawHref || typeof rawHref !== "string") return { cleanUrl: "", domain: "" };
  try {
    let target = rawHref.trim();
    const outer = new URL(target);
    if ((outer.hostname.includes("l.facebook.com") || outer.hostname.includes("lm.facebook.com") || outer.hostname.includes("l.instagram.com")) && outer.searchParams.get("u")) {
      target = outer.searchParams.get("u");
    }
    const clean = new URL(target);
    for (const key of [...clean.searchParams.keys()]) {
      const lower = key.toLowerCase();
      if (lower === "fbclid" || lower === "h" || lower === "__tn__" || (options.stripUtm !== false && (lower.startsWith("utm_") || DEFAULT_STRIP_KEYS.has(lower)))) {
        clean.searchParams.delete(key);
      }
    }
    return { cleanUrl: clean.toString(), domain: clean.hostname.replace(/^www\./i, "") };
  } catch {
    return { cleanUrl: rawHref.trim(), domain: "" };
  }
}

export function pivotLandingPages(rawUrls, options = { stripUtm: true }) {
  const counts = new Map();
  let validTotal = 0;
  for (const raw of rawUrls || []) {
    const { cleanUrl, domain } = unwrapMetaAdUrl(raw, options);
    if (!cleanUrl || !domain) continue;
    validTotal++;
    const prev = counts.get(cleanUrl) || { cleanUrl, domain, count: 0 };
    prev.count++;
    counts.set(cleanUrl, prev);
  }
  return [...counts.values()]
    .sort((a, b) => b.count - a.count)
    .map((row) => ({ ...row, sharePct: validTotal > 0 ? Math.round((row.count / validTotal) * 100) : 0 }));
}
