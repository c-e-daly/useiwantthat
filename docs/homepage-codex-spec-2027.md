# Specification: `useiwantthat.com` Homepage Overhaul & Cold Outreach Engine
**Document Version:** 1.0.0  
**Target Audience:** Codex / Engineering & Front-End Implementation Team  
**Scope:** Complete structural, copy, and UI component update for `useiwantthat.com`, plus ICP cold outreach targeting matrix.

---

## 1. Executive Implementation Brief & Brand Voice

### 1.1 The Positioning Pivot
We are transitioning `useiwantthat.com` from passive, polite SaaS copy to an aggressive, operator-grounded platform for the **99.5% of independent Shopify merchants doing under $1MM GMV**. 

The tone is:
* **Uncompromisingly Direct:** We expose the absurdity of paper gross margins when working capital is locked in unsold inventory.
* **Anti-DTC Bro Dogma:** We explicitly reject the over-engineered "CM1/CM2/CM3" model that tells merchants to decline 80% of ready-to-buy traffic.
* **Pro-Cash & Velocity:** We champion fast inventory turn, cash generation, customer acquisition, and protected margin floors.
* **Category Definition:** We are not a "discount app," "exit pop-up," or "markdown widget." We are **The Negotiated Commerce Layer for Shopify**—core transaction infrastructure.

### 1.2 Target Personas (ICPs)
* **ICP 1: The Scrappy Solofounder (Launch to $150k GMV, 10–75 SKUs)**: Struggling to get traction, lost money on Meta ads because Reddit told them to run ads on Day 1, challenged by a 98% visitor bounce rate, needs willingness-to-pay discovery without cheapening brand.
* **ICP 2: The Inventory-Trapped Operator ($150k to $1MM GMV, 100–500+ SKUs)**: Sitting on boxes of dead stock with 85% paper markups while bank cash hits zero ("Diana of The Mascara" syndrome), hesitant to run public clearance sales, squeezed by Meta CPMs and Amazon take-rates.




---

## 2. Section-by-Section Homepage Component & Copy Spec

```
┌────────────────────────────────────────────────────────────────────────┐
│ SECTION 1: HERO VIEWPORT (The Reality Check + 3-Step Setup)            │
├────────────────────────────────────────────────────────────────────────┤
│ SECTION 2: REALITY STAT STRIP (The 99.5% Trap)                         │
├────────────────────────────────────────────────────────────────────────┤
│ SECTION 3: H2 #1 — Capture Buyer Intent & Willingness to Pay           │
│            ──► Feature 1: Exit Intent Offer Capture                    │
├────────────────────────────────────────────────────────────────────────┤
│ SECTION 4: H2 #2 — Sharpen Dynamic Pricing to Drive Customer Yield     │
│            ──► Feature 2: The Price Builder Engine (Cost Floors)       │
├────────────────────────────────────────────────────────────────────────┤
│ SECTION 5: H2 #3 — Don't Clearance Inventory, Sell Through It          │
│            ──► Feature 3: Concurrent Programs (Standard vs. Clearance) │
├────────────────────────────────────────────────────────────────────────┤
│ SECTION 6: H2 #4 — Negotiation Is a 2-Way Street: Counter Offers       │
│            ──► Feature 4: Automated Counter-Offer Engine               │
├────────────────────────────────────────────────────────────────────────┤
│ SECTION 7: H2 #5 — Sharpen Processing to Lower CAC via Customer Yield  │
│            ──► Feature 5: Offer Processing & Ad-Aware Rules            │
│            ──► Feature 6: Conversion Optimization & Pixel Tracking     │
├────────────────────────────────────────────────────────────────────────┤
│ SECTION 8: H2 #6 — Unlock Cash on the Machine-Readable Web             │
│            ──► Feature 7: Agentic Offers & Autonomous Counter-Agents   │
│            ──► Feature 8: The Ask Rami Consumer Network Integration    │
├────────────────────────────────────────────────────────────────────────┤
│ SECTION 9: THE PARABLE — Diana of The Mascara vs. The Operator         │
├────────────────────────────────────────────────────────────────────────┤
│ SECTION 10: INTERACTIVE TOOLS — Live CAC & Price Calculators           │
├────────────────────────────────────────────────────────────────────────┤
│ SECTION 11: FINAL CTA & 1,000-STORE ONBOARDING                         │
└────────────────────────────────────────────────────────────────────────┘
```

### Section 1: Hero Viewport

#### Component Layout
* **Eyebrow Tag:** Uppercase, tracked monospace/sans, high contrast accent badge.
* **H1 Title:** Max 8 words, bold, high visual hierarchy.
* **Sub-headline:** 2 sentences maximum. Sentence 1 hooks the pain; Sentence 2 delivers the exact mechanism.
* **CTA Button Group:** Primary solid high-contrast button + secondary ghost text link.
* **Micro-Trust Banner:** 3 bulleted trust proofs separated by bullets.
* **Quick-Start 3-Step Card:** Compact, clean cards below the primary CTA to eliminate onboarding friction.

#### Copy Specification
* **Eyebrow:** `THE NEGOTIATED COMMERCE LAYER FOR SHOPIFY`
* **H1:** **Paper Margins Don’t Pay Rent. Cash Does.**
* **Subhead:** Every day, 98% of your traffic leaves because retail prices are static, ad costs keep climbing, and Amazon is one click away. **I Want That!** adds an autonomous negotiation layer to your Shopify store—letting ready-to-buy shoppers and AI agents submit private offers above your protected cost floor.
* **Primary CTA Button:** `Install on Shopify — Free Setup`
* **Secondary Link:** `Watch 2-Min Demo →`
* **Micro-Trust Line:** `Zero brand erosion · You control your floor · 5-minute Shopify install`
* **3-Step Setup Card:**
  * **Step 1: Connect Your Store** — 1-click install on any Shopify theme.
  * **Step 2: Set Your Floor** — Lock in your non-negotiable profit floor per SKU or collection.
  * **Step 3: Start Trading** — Capture immediate cash offers from visitors who would have bounced.


### Section 2: Reality Stat Strip (The 99.5% Trap)

#### Component Layout
* 4-column metrics grid. Minimalist, monochrome border styling with oversized numbers.

#### Copy Specification
1. **$0.00**  
   *The real cash contribution of an unsold SKU sitting on a pallet at an 85% paper margin.*
2. **98%**  
   *The average percentage of store traffic that leaves without buying when your only option is "pay full MSRP or leave."*
3. **100%**  
   *The amount of your own working capital trapped in dead stock while you wait for the "perfect" buyer.*
4. **35%+**  
   *The take-rate Amazon extracts after referral fees, FBA fulfillment, and forced PPC ads reduce your margins.*

---

### Section 3: H2 #1 — Capture Buyer Intent and Willingness to Pay
*(Targets: ICP 1 & ICP 2)*

#### Narrative Focus
Stop treating exit intent as an email harvesting scheme with 10% coupons that devalue your brand.

#### Component Specification
* **Section Tag:** `FEATURE 01: INTENT CAPTURE`
* **H2 Headline:** **Capture Buyer Intent and Willingness to Pay**
* **Body Copy:**  
  When 98 out of 100 visitors leave your store, they don't dislike your product. They hesitated at your price point, and your only response was a desperate 10% pop-up that trains buyers to wait for holiday sales.  
  
  **Exit Intent Offer Capture** replaces passive discount banners with an active, private trading modal right on the product page or cart drawer. High-intent shoppers name their price. You capture their email and their true willingness to pay in a single action. If their offer clears your floor, the sale closes right on your checkout.
* **Key Capabilities:**
  * Contextual trigger on cart abandonment, product page dwell time, or back-button exit.
  * Captures validated customer contact information tied to a specific financial bid.
  * Keeps your public retail MSRP intact—zero public brand dilution.

---

### Section 4: H2 #2 — Sharpen Dynamic Pricing to Drive Customer Yield
*(Targets: ICP 1 & ICP 2)*

#### Narrative Focus
Gross Margin on Shopify is a vanity metric if you ignore the 5 retail allowances.

#### Component Specification
* **Section Tag:** `FEATURE 02: MARGIN DEFENSE`
* **H2 Headline:** **Sharpen Dynamic Pricing to Drive Customer Yield**
* **Body Copy:**  
  Most independent merchants price on gut instinct or follow generic "2.5x keystone markup" rules. But if you don't factor in shipping subsidies, payment gateway cuts, pick-and-pack labor, and return rates, your "profitable" sale is quietly draining operating cash.  
  
  **The Price Builder Engine** bakes retail accounting directly into your offer rules. Input your COGS and the 5 retail allowances; our system calculates your mathematically true breakeven floor. You set your non-negotiable dollar profit margin per item. Every offer received is evaluated against that hidden floor.
* **Key Capabilities:**
  * Built-in 5-allowance accounting (discounts, shipping, payment processing, returns, shrink).
  * Bulk floor configuration by collection, vendor, inventory age, or individual SKU.
  * 100% secret guardrails—customers and competitors never see your floor.

---

### Section 5: H2 #3 — Don't Clearance Inventory, Sell Through It
*(Targets: ICP 2 — Inventory-Trapped Operator)*

#### Narrative Focus
Stop running brand-damaging sitewide warehouse sales. Move slow stock quietly above cost.

#### Component Specification
* **Section Tag:** `FEATURE 03: INVENTORY VELOCITY`
* **H2 Headline:** **Don't Clearance Inventory, Sell Through It**
* **Body Copy:**  
  Blasting your entire customer list with a "40% OFF EVERYTHING" banner is the fastest way to train your best buyers never to pay full price again. But letting slow-moving variants sit on warehouse shelves freezes your working capital.  
  
  **Concurrent Programs** allow you to run two completely distinct negotiation strategies simultaneously across your catalog:
  * **Core Catalog Program:** Strict, conservative negotiation thresholds on your bestsellers to capture marginal buyers without eroding prestige.
  * **Clearance & Velocity Program:** Aggressive, cash-recovery floors on aging stock, end-of-season items, and broken size curves. Move units, recover working capital, and pay your inventory invoices.
* **Key Capabilities:**
  * Tag-based or collection-based routing between Standard and Clearance rules.
  * Automatic threshold adjustments based on real-time inventory levels (e.g., auto-increase flexibility when inventory is over 90 days old).
  * Zero public markdown banners or discount code distribution.


---

### Section 6: H2 #4 — Negotiation Is a 2-Way Street: Plan What You Want with Counter Offers
*(Targets: ICP 1 & ICP 2)*

#### Narrative Focus
Trading isn't binary. Don't walk away from an interested buyer when you can counter with dynamic incentives.

#### Component Specification
* **Section Tag:** `FEATURE 04: BASKET EXPANSION`
* **H2 Headline:** **Negotiation Is a 2-Way Street: Plan What You Want with Counter Offers**
* **Body Copy:**  
  If a customer offers $42 on a $60 jacket and your hard floor is $48, walking away leaves money on the table. But accepting a sub-floor bid undermines your unit economics.  
  
  The **Automated Counter-Offer Engine** engages the buyer instantly with intelligent, pre-set business logic. Automatically propose a compromise price point, or bundle complementary inventory to expand your basket:  
  *"We can't do $42 for one, but we'll accept $48 right now—or take both the jacket and the matching beanie for $70."* You defend your margin, increase Units Per Transaction (UPT), and secure the sale.
* **Key Capabilities:**
  * Instant autonomous counter-offers based on customizable delta brackets.
  * Multi-unit bundle upsells ("Buy 2 at your target price").
  * Time-limited checkout links (e.g., 15-minute countdown) to enforce purchase urgency.

---

### Section 7: H2 #5 — Sharpen Offer Processing to Lower CAC through Higher Customer Yield
*(Targets: ICP 1 & ICP 2)*

#### Narrative Focus
You don't have a traffic problem; you have a yield problem. Converting existing visits slashes blended CAC.

#### Component Specification
* **Section Tag:** `FEATURE 05 & 06: ECONOMETRIC ACQUISITION`
* **H2 Headline:** **Sharpen Offer Processing to Lower CAC through Higher Customer Yield**
* **Body Copy:**  
  The standard playbook told you that the answer to slow growth is more Meta ads. That's an expensive trap. If your store converts at 1.5%, doubling your ad spend just doubles your customer acquisition costs.  
  
  By pairing **Ad-Aware Offer Processing** with **Deep Pixel Tracking**, you maximize the Customer Yield of the traffic you already own:
  * **Traffic-Aware Logic:** Set stricter offer thresholds for paid ad traffic and more flexible thresholds for organic or email visitors.
  * **Algorithmic Signal Feeding:** Native Meta, TikTok, and Google pixel integration fires custom events (*Offer Submitted*, *Counter Accepted*, *Negotiated Order Completed*). Feed high-intent buyer profiles back to ad algorithms to attract genuine purchasers instead of casual browsers.
* **Key Capabilities:**
  * UTM and referral-source rule segmentation.
  * Custom pixel event dispatching for high-intent optimization.
  * Direct reporting on Incremental Customer Yield vs. baseline traffic.

---

### Section 8: H2 #6 — Unlock Cash from Inventory on the Machine-Readable Web
*(Targets: ICP 2 & Forward-Looking Growth Stores)*

#### Narrative Focus
The future of commerce is agentic. Your store must be machine-readable and connected to consumer discovery engines.

#### Component Specification
* **Section Tag:** `FEATURE 07 & 08: THE AGENTIC LAYER & ASK RAMI`
* **H2 Headline:** **Unlock Cash from Inventory on the Machine-Readable Web**
* **Body Copy:**  
  In 2027, human shoppers aren't the only ones buying on your site. Autonomous AI agents (ChatGPT Search, Perplexity, Shop App) are actively querying product feeds to negotiate purchases on behalf of consumers. If your catalog is locked behind static prices, you are invisible to AI deal-finders.  
  
  **I Want That!** provides full agentic commerce infrastructure:
  * **Universal Commerce Protocol (UCP) Readiness:** When an external AI buyer bot submits an offer, our autonomous agent evaluates the proposal against your floor and completes the trade programmatically.
  * **Direct Integration with "Ask Rami":** The consumer-facing shopping assistant built to bypass big-box monopolies. As consumers ask Rami to find the best products and deals from verified independent brands, your inventory and negotiated offers are surfaced directly, funneling qualified buyer traffic straight to your store.
* **Key Capabilities:**
  * Full JSON-LD entity and machine-readable offer protocol support.
  * Autonomous machine-to-machine checkout completion.
  * Preferred inclusion in the *Ask Rami* independent merchant network.

---

### Section 9: The Parable — Diana of The Mascara vs. The Operator

#### Component Layout
* 2-column comparison card: High-contrast red/subdued vs. green/sharp aesthetic.

#### Copy Specification
* **Header:** `A TALE OF TWO MERCHANTS`
* **Card 1: Diana of The Mascara (The Theoretical Merchant)**  
  *"I refused to negotiate. I protected my 80% gross margin on that $38 mascara. My spreadsheet looks pristine."*  
  * **Units Sold:** 0  
  * **Cash in Bank:** $0.00  
  * **Pallets in Warehouse:** 12  
  * **Outcome:** Ran out of cash to pay manufacturer. Business is stalled.
* **Card 2: The Realist (The Commercial Operator)**  
  *"I accepted a private customer offer at $28. It cleared my $18 cost floor, put $10 cash in the bank, acquired a customer, and moved the unit."*  
  * **Units Sold:** 450  
  * **Cash in Bank:** $4,500 gross profit  
  * **Inventory Velocity:** 4.2x turn  
  * **Outcome:** Working capital unlocked. Placed next production PO with volume discount.
* **Callout Line:** **"What’s an 80% margin on zero sales? Still zero. Stop acting like a museum curator. Start trading."**

---

### Section 10: Interactive Tools Integration

#### Component Layout
* Two interactive preview cards linking directly to the live calculators.

#### Copy Specification
1. **[The Incremental CAC Calculator](https://useiwantthat.com/tools/cac-calculator)**  
   *Tag:* `AUDIT YOUR AD SPEND`  
   *Headline:* **Are You Subsidizing Free Sales with Paid Ads?**  
   *Subhead:* Run your blended ROAS against true test-and-control holdout math to see how much cash you're donating to ad platforms.
2. **[The Price Builder Assistant](https://useiwantthat.com/tools/price-builder)**  
   *Tag:* `CALCULATE YOUR FLOOR`  
   *Headline:* **Find Your Real Breakeven Point Across All 5 Allowances.**  
   *Subhead:* Stop guessing markups. Model COGS, shipping, payment fees, returns, and shrink to determine your true secret floor.

---

### Section 11: Final Call to Action & 1,000-Store Onboarding

#### Component Specification
* **Eyebrow:** `JOIN THE REBEL ALLIANCE`
* **Headline:** **Stop Letting Corporate Retail and DTC Gurus Dictate Your Terms.**
* **Subhead:** Install the negotiation layer in 5 minutes. Set your private floor. Start capturing cash from the 98% of visitors currently walking out your door.
* **CTA Button:** `Install I Want That! on Shopify — Free Setup`
* **Secondary Link:** `Read the 2027 GTM Survival Guide →`
* **Guarantee / Reassurance:** *Zero credit card required. Works alongside your existing theme. You retain 100% control over your margins.*


## 3. ICP Campaign Content Targets

These homepage sections serve as message anchors for content marketing, community discussions, and direct educational engagement with independent Shopify merchants.

Target Matrix:
- ICP 1 (Solofounder): Maps to Section 3 (H2 #1 Intent Capture) & Section 7 (H2 #5 Offer Processing). Focus on discovering willingness-to-pay without paid ad waste.
- ICP 1 (Solofounder): Maps to Section 4 (H2 #2 Dynamic Pricing). Focus on setting true cost floors before selling.
- ICP 2 (Inventory-Trapped): Maps to Section 1 (Hero) & Section 5 (H2 #3 Concurrent Programs). Focus on unlocking working capital from slow-moving stock.
- ICP 2 (Inventory-Trapped): Maps to Section 9 (The Parable) & Section 8 (Agentic Layer). Focus on moving inventory above cost floor and preparing for AI search.

Topic Anchors:
1. Anti-Ad Discovery Path (ICP 1): Uncover what visitors are actually willing to pay before spending capital on ads. Use Exit Intent Offer Capture to convert organic and social traffic, acquire verified customers, and discover true price elasticity while protecting margins.
2. Inventory Velocity & Working Capital (ICP 2): Paper margins on unsold inventory do not generate operating cash flow. Run Concurrent Programs to sell slow-moving variants quietly above cost floor. Keep retail pricing intact, unlock working capital, and avoid brand-damaging sitewide sales.


## 4. Codex Technical Implementation Guidelines

1. Semantic HTML Structure:
- Exactly one h1 in Section 1.
- Sections 3 through 8 must strictly use h2 for the six operational headlines to preserve SEO information hierarchy.
- Features nested inside must use h3 with structured list elements.
- Section 9 (The Parable) must use semantic table or structured grid cards.

2. Design Tokens & Styling Patterns:
- Palette: High-contrast monochromatic black/white base (#0D0D0D, #FAFAFA) with sharp border dividers (border-neutral-800).
- Typography: Clean sans-serif headings with high tracking on eyebrow tags (tracking-widest uppercase font-mono text-xs).
- Section Spacing: Generous padding between thematic blocks (py-20 md:py-28) to let the editorial copy breathe.

3. Interactive Components & Links:
- Calculator preview cards in Section 10 should deep link or open responsive modals to tools/cac-calculator and tools/price-builder.
- CTA buttons must link directly to the Shopify App Store install URL or partner onboarding flow.

4. SEO, AEO, and Page Dates:
- Keep the canonical homepage URL and a descriptive SEO title and description.
- Include a 1200 x 630 Open Graph image and use the same image for the large Twitter card. The current asset is `public/images/og/home-og.png`.
- Publish `dateCreated` and `dateModified` in the homepage `WebPage` JSON-LD. Use ISO 8601 dates; update `dateModified` whenever the homepage content changes.
- Keep the homepage sitemap `lastModified` aligned with the JSON-LD `dateModified` value.
- The page's first tracked implementation date is 2026-04-28. The 2027 homepage revision date is 2026-12-29.


