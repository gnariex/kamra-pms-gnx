// GnX PMS (Gnariex): self-check for the on-screen rename in src/lib/brand.ts.
import assert from "node:assert/strict"
import { rebrand } from "../src/lib/brand.ts"

const cases = [
  ["Kamra Agent", "GnX Agent"],
  ["Can't reach Kamra right now.", "Can't reach GnX right now."],
  ["Kamra's calendar link", "GnX's calendar link"],
  ["Kamra PMS v2.8.17", "GnX PMS v2.8.17"],
  ["Kamra Connect wallet", "Kamra Connect wallet"],
  ["contact Kamra support", "contact Kamra support"],
  ["Kamra Cloud plan", "Kamra Cloud plan"],
  ["Kamra Verify checks", "Kamra Verify checks"],
  ["Kamra Enterprise can answer guests", "Kamra Enterprise can answer guests"],
  ["Send integration requests to the Kamra team", "Send integration requests to the Kamra team"],
  ["X-Kamra-Signature and X-Kamra-Event", "X-Kamra-Signature and X-Kamra-Event"],
  ["Once a day Kamra tells kamrapms.com", "Once a day GnX tells kamrapms.com"],
  ["KamraVerifyCard", "KamraVerifyCard"],
  ["Kamra Enterprise uses Kamra's tools", "Kamra Enterprise uses GnX's tools"],
]
for (const [input, want] of cases) assert.equal(rebrand(input), want, input)
console.log(`brand-check: ${cases.length} cases ok`)
