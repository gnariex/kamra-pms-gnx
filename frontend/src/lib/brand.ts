// Orin PMS branding (Gnariex). Orin PMS is based on Kamra PMS (Apache-2.0);
// this file is new in the fork. See ORIN-NOTICE.md.

export const BRAND = "Orin PMS"
export const BRAND_SHORT = "Orin"
export const BASED_ON = "based on Kamra PMS"

// Product name on screen only. Kept as "Kamra": paid services run by the
// Kamra project (Connect wallet, Cloud plans, Verify, Enterprise, support,
// team, marketplace hub) and protocol names like X-Kamra-Signature, so
// nothing claims a service we don't run. Role and DocType names stay
// "Kamra ..." in code and data; only their displayed text changes here.
const PRODUCT = /(?<![\w-])Kamra(?![\w-])(?! (?:Connect|Cloud|Verify|Enterprise|support|team|Marketplace|Hub)\b)/g

export function rebrand(text: string): string {
  return text.replace(PRODUCT, BRAND_SHORT)
}
