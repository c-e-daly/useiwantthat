import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SHOPIFY_APP_URL } from "@/lib/platforms";
import { buildPageMetadata } from "@/lib/seo/metadata";

const pageCreated = "2026-04-28";
const pageModified = "2026-12-29";

export const metadata = buildPageMetadata({
  title: "I Want That! | The Negotiated Commerce Layer for Shopify",
  description:
    "Let customers make private offers while you protect your cost floor. I Want That! helps Shopify merchants turn more visits into sales with negotiated commerce.",
  path: "/",
  image: "/images/og/home-og.png",
  imageAlt: "I Want That! negotiated commerce for independent merchants",
});

const sections = [
  {
    screenshot: {
      src: "/images/vector/offer.jpg",
      alt: "A shopper enters a private offer and contact details before leaving a product page.",
    },
    tag: "FEATURE 01: INTENT CAPTURE",
    title: "Capture Buyer Intent and Willingness to Pay",
    description:
      "Give shoppers a private way to make an offer instead of relying only on public discounts. Exit Intent Offer Capture collects the offer and customer details together, then routes the offer through your rules.",
    points: [
      "Trigger offers on product pages, carts, or exit intent",
      "Connect customer contact details to a specific offer",
      "Keep public retail pricing intact",
    ],
  },
  {
    screenshot: {
      left: true,
      src: "/images/vector/pricing.jpg",
      alt: "Price Builder shows product costs, allowances and pricing thresholds.",
    },
    tool: "/tools/price-builder",
    tag: "FEATURE 02: MARGIN DEFENSE",
    title: "Sharpen Pricing to Drive Customer Yield",
    description:
      "Price Builder helps merchants account for product costs and common selling allowances when setting offer rules. Set a private floor and evaluate incoming offers against it.",
    points: [
      "Configure costs and allowances in Price Builder",
      "Set rules by product or collection",
      "Keep your private floor out of the customer-facing offer flow",
    ],
  },
  {
    tag: "FEATURE 03: INVENTORY VELOCITY",
    title: "Sell Through Inventory Without Blanket Clearance",
    description:
      "Use different offer strategies for core products and slower-moving inventory. Keep standard rules on bestsellers while giving selected products more room to negotiate.",
    points: [
      "Route products into distinct offer programs",
      "Adjust rules for aging or seasonal inventory",
      "Move inventory without a sitewide markdown banner",
    ],
  },
  {
    screenshot: {
      src: "/images/vector/counter.jpg",
      alt: "A merchant selects a fixed discount to send as a counteroffer.",
    },
    tag: "FEATURE 04: BASKET EXPANSION",
    title: "Negotiation Is a Two-Way Street",
    description:
      "When an offer misses your acceptance threshold, counter with a price or bundle that works for your store. Give interested shoppers another path to checkout while keeping your floor in view.",
    points: [
      "Configure automated counter-offer rules",
      "Offer multi-item bundles where supported",
      "Use time-limited checkout links when available",
    ],
  },
  {
    screenshot: {
      left: true,
      src: "/images/vector/accepted.jpg",
      alt: "A shopper sees an accepted offer, a coupon code and a checkout button.",
    },
    tag: "FEATURE 05 & 06: OFFER PROCESSING",
    title: "Get More from the Traffic You Already Have",
    description:
      "Offer rules and campaign reporting can help you understand how shoppers respond across products and traffic sources. Use those signals to refine your acquisition and conversion decisions.",
    points: [
      "Review offer behavior across campaigns and products",
      "Use source and campaign context where configured",
      "Measure customer yield alongside acquisition cost",
    ],
  },
  {
    tag: "FEATURE 07 & 08: AGENTIC COMMERCE",
    title: "Make Offers Work on the Machine-Readable Web",
    description:
      "I Want That! is building negotiated commerce for human shoppers and emerging AI-assisted shopping experiences. Incoming offers can use the same merchant-defined rules as other offers.",
    points: [
      "Expose structured product and offer information",
      "Process supported agent-submitted offers through merchant rules",
      "Connect independent merchants with Ask Rami discovery",
    ],
  },
];

const trustPoints = ["Private offers", "Merchant-controlled floors", "Shopify setup"];

const webpageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "I Want That! | The Negotiated Commerce Layer for Shopify",
  url: "https://useiwantthat.com/",
  dateCreated: pageCreated,
  dateModified: pageModified,
  description:
    "Let customers make private offers while you protect your cost floor. I Want That! helps Shopify merchants turn more visits into sales with negotiated commerce.",
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageSchema) }}
      />

      <section className="border-b border-neutral-200 bg-[#FAFAFA] py-20 text-black md:py-28">
        <div className="container mx-auto max-w-6xl px-4">
          <p className="text-xs font-bold uppercase tracking-widest text-brand">
            The negotiated commerce layer for Shopify
          </p>
          <h1 className="mt-6 max-w-5xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Paper Margins Don’t Pay Rent. Cash Does.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-neutral-muted md:text-xl">
            Static prices leave some shoppers with no way to tell you what they
            would pay. I Want That! adds a negotiation layer to your Shopify
            store, letting shoppers make private offers while you protect your
            cost floor.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href={SHOPIFY_APP_URL}
              className="inline-flex items-center justify-center gap-2 rounded-askrami bg-brand px-7 py-4 font-semibold text-white transition hover:bg-brand-deep"
            >
              Install on Shopify <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="https://meetings.hubspot.com/chris-e-daly/customer-demo"
              className="inline-flex items-center justify-center rounded-askrami border border-neutral-300 px-7 py-4 font-semibold text-black transition hover:bg-neutral-100"
            >
              Book a demo
            </Link>
          </div>
          <p className="mt-5 text-sm text-neutral-muted">
            {trustPoints.join(" · ")}
          </p>
          <ol className="mt-12 grid gap-4 border-t border-neutral-300 pt-7 sm:grid-cols-3">
            {[
              ["01", "Connect your store", "Install from the Shopify App Store."],
              ["02", "Set your floor", "Choose the offer rules that fit your business."],
              ["03", "Start trading", "Review offers and let your rules respond."],
            ].map(([number, title, body]) => (
              <li key={number} className="border border-neutral-300 p-5">
                <p className="text-xs font-bold tracking-widest text-brand">STEP {number}</p>
                <h2 className="mt-3 text-xl font-bold">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-muted">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-neutral-800 bg-[#0D0D0D] py-12 text-white">
        <div className="container mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Static prices", "Give interested shoppers another way to engage."],
            ["Private offers", "Learn what customers are willing to pay."],
            ["Protected floors", "Keep offer decisions within merchant rules."],
            ["Slow stock", "Apply a different strategy to selected inventory."],
          ].map(([title, body]) => (
            <article key={title} className="border-l-2 border-brand pl-4">
              <h2 className="font-bold text-white">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="container mx-auto max-w-6xl px-4">
        {sections.map((section) => (
          <section
            key={section.tag}
            className={`grid gap-8 border-b border-neutral-200 py-16 md:py-24 lg:gap-12 ${
              !section.screenshot
                ? "lg:grid-cols-[2fr_3fr]"
                : section.screenshot.left
                  ? "lg:grid-cols-[2fr_1fr] lg:items-center"
                  : "lg:grid-cols-[1fr_2fr] lg:items-center"
            }`}
          >
            <div className={section.screenshot ? "space-y-5" : "contents"}>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand">
                  {section.tag}
                </p>
                <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-black md:text-4xl">
                  {section.title}
                </h2>
              </div>
              <div>
                <p className="text-lg leading-relaxed text-neutral-muted">
                  {section.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {section.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-black">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                {section.tool && (
                  <Link href={section.tool} className="mt-6 inline-flex items-center gap-2 font-semibold text-brand hover:underline">
                    Open Price Builder <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
            {section.screenshot && (
              <a
                href={section.screenshot.src}
                target="_blank"
                rel="noopener noreferrer"
                className={`block min-w-0 cursor-zoom-in text-sm font-semibold text-brand hover:underline ${section.screenshot.left ? "lg:order-first" : ""}`}
              >
                <Image
                  src={section.screenshot.src}
                  alt={section.screenshot.alt}
                  width={1600}
                  height={900}
                  sizes="(min-width: 1152px) 720px, (min-width: 1024px) 66vw, 100vw"
                  className="mb-2 w-full rounded-lg border border-neutral-200"
                />
                View full size <span aria-hidden="true">↗</span>
              </a>
            )}
          </section>
        ))}
      </div>

      <section className="bg-[#0D0D0D] py-16 text-white md:py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <p className="text-xs font-bold uppercase tracking-widest text-brand">A tale of two merchants</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-white md:text-5xl">
            Inventory only creates cash when it moves.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="border border-white/15 bg-white/5 p-7 text-white">
              <h3 className="text-xl font-bold text-white">The theoretical merchant</h3>
              <p className="mt-4 leading-relaxed text-white/70">
                Holds to a headline margin while products sit unsold and working
                capital stays tied up in inventory.
              </p>
              <p className="mt-6 border-t border-white/15 pt-4 font-semibold text-white/85">
                Outcome: no transaction, no cash from that unit.
              </p>
            </article>
            <article className="border border-brand/50 bg-brand/20 p-7 text-white">
              <h3 className="text-xl font-bold text-white">The commercial operator</h3>
              <p className="mt-4 leading-relaxed text-white/70">
                Sets a cost floor, considers private offers above it, and uses
                counter-offers when the first bid falls short.
              </p>
              <p className="mt-6 border-t border-brand/25 pt-4 font-semibold text-white/85">
                Outcome: more paths to a sale with merchant rules in place.
              </p>
            </article>
          </div>
          <p className="mt-8 text-xl font-bold md:text-2xl">
            An unsold unit has not generated cash. Start trading.
          </p>
        </div>
      </section>

      <section className="bg-brand px-4 py-16 text-center text-white md:py-24">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-widest text-white/75">For independent merchants</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
            Set your floor. Let customers make an offer.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
            Add negotiated commerce to your Shopify store and decide how every offer is handled.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href={SHOPIFY_APP_URL} className="inline-flex items-center justify-center gap-2 rounded-askrami bg-white px-7 py-4 font-semibold text-black transition hover:bg-neutral-100">
              Install I Want That! <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/blog" className="inline-flex items-center justify-center rounded-askrami border border-white/40 px-7 py-4 font-semibold text-white transition hover:bg-white/10">
              Read the latest insights
            </Link>
          </div>
          <p className="mt-5 text-sm text-white/75">You control the offer rules and the floor.</p>
        </div>
      </section>
    </div>
  );
}
