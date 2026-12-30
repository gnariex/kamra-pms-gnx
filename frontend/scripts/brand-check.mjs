// Orin PMS (Gnariex): self-check for the on-screen rename in src/lib/brand.ts.
import assert from "node:assert/strict"
import { rebrand } from "../src/lib/brand.ts"

const cases = [
  ["Kamra Agent", "Orin Agent"],
  ["Can't reach Kamra right now.", "Can't reach Orin right now."],
  ["Kamra's calendar link", "Orin's calendar link"],
  ["Kamra PMS v2.8.17", "Orin PMS v2.8.17"],
  ["Kamra Connect wallet", "Kamra Connect wallet"],
  ["contact Kamra support", "contact Kamra support"],
  ["Kamra Cloud plan", "Kamra Cloud plan"],
  ["Kamra Verify checks", "Kamra Verify checks"],
  ["Kamra Enterprise can answer guests", "Kamra Enterprise can answer guests"],
  ["Send integration requests to the Kamra team", "Send integration requests to the Kamra team"],
  ["X-Kamra-Signature and X-Kamra-Event", "X-Kamra-Signature and X-Kamra-Event"],
  ["Once a day Kamra tells kamrapms.com", "Once a day Orin tells kamrapms.com"],
  ["KamraVerifyCard", "KamraVerifyCard"],
  ["Kamra Enterprise uses Kamra's tools", "Kamra Enterprise uses Orin's tools"],
]
for (const [input, want] of cases) assert.equal(rebrand(input), want, input)
console.log(`brand-check: ${cases.length} cases ok`)
