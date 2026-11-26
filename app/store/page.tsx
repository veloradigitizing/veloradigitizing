import Hero from "../components/Hero";
import storeBg from "../images/velora-embroidery-collection.webp";
import PatchGallery from "../components/PatchGallery";
import Link from "next/link";
import CTABanner from "../components/CTABanner";
import { PATCH_PRICE } from "../../lib/patch-portfolio";
import { FEATURED_PRODUCTS } from "./featured-products";
import PortfolioCard from "../components/PortfolioCard";

/** Breadcrumb for the /store page only. Product pages emit their own. */
const storeBreadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.veloradigitizing.com" },
    { "@type": "ListItem", position: 2, name: "Patch Samples", item: "https://www.veloradigitizing.com/store" },
  ],
};

export default function StorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(storeBreadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero
        eyebrow="Our Latest Patch Work"
        titleLines={[{ text: "Custom Felt & Twill" }, { text: "Patch Samples", accent: true }]}
        description={`Custom felt and twill patches at $${PATCH_PRICE.toFixed(2)} per patch. Share your logo, size, and quantity with our team to place your order.`}
        bgImage={storeBg}
        imageLabel="Velora embroidery workspace and custom apparel"
        features={[
          { icon: "layers", title: "Felt & Twill", sub: "Two custom patch collections" },
          { icon: "scissors", title: "Custom Designs", sub: "Your logo, shape, and size" },
          { icon: "headset", title: "Personal Support", sub: "Discuss your project with us" },
          { icon: "send", title: `$${PATCH_PRICE.toFixed(2)} per Patch`, sub: "Felt and twill patches" },
        ]}
      />
      <PatchGallery />
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-10">
        <h2 className="font-serif text-2xl font-bold text-navy-950 sm:text-3xl">Jacket Back Embroidery</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PRODUCTS.map(product => (
            <Link key={product.slug} href={`/store/${product.slug}`}>
              <PortfolioCard item={{ ...product, category: "jacket-back", tag: "Jacket Back" }} />
            </Link>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-5 py-16 lg:px-10">
        <h2 className="font-serif text-2xl font-bold text-navy-950 sm:text-3xl">
          How Custom Felt and Twill Patch Orders Work
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-navy-950/75">
          Custom felt and twill patches cost ${PATCH_PRICE.toFixed(2)} per patch. The patches on this page are
          samples of work we have produced. Every patch is made to order from your own logo.
          Send us your artwork, size, backing and quantity to arrange your order.
        </p>
        <h3 className="mt-8 font-serif text-xl font-bold text-navy-950">Felt or twill: which one to choose</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-navy-950/75">
          Felt patches have a soft, matte surface with a slightly raised feel, which suits vintage, varsity and
          streetwear designs. Twill patches use a tightly woven base fabric that holds a crisp edge, so they are the
          usual choice for uniforms, team wear and name or number patches. Both can be finished with a stitched
          border and made as sew-on or iron-on. Our guide to{" "}
          <Link href="/blog/custom-patch-types-embroidered-woven-pvc-leather-chenille" className="font-semibold text-brand-600 hover:text-brand-700">
            custom patch types
          </Link>{" "}
          compares these with woven, PVC, leather and chenille patches, and{" "}
          <Link href="/blog/iron-on-vs-sew-on-patches" className="font-semibold text-brand-600 hover:text-brand-700">
            iron-on vs sew-on patches
          </Link>{" "}
          explains which backing lasts longer.
        </p>
        <h3 className="mt-8 font-serif text-xl font-bold text-navy-950">What to send for a patch order</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-navy-950/75">
          <li>Your logo or artwork in any format (vector, PNG, JPG or a clear photo).</li>
          <li>The finished patch size in inches and the shape you want.</li>
          <li>Felt or twill, plus the backing: sew-on, iron-on or velcro.</li>
          <li>The quantity and the date you need the patches by.</li>
        </ul>
        <p className="mt-6 text-[15px] leading-relaxed text-navy-950/75">
          If you run your own embroidery machine and only need the stitch file, our{" "}
          <Link href="/patches" className="font-semibold text-brand-600 hover:text-brand-700">
            custom patch digitizing service
          </Link>{" "}
          delivers a machine-ready patch file instead, on the same flat plans shown on the{" "}
          <Link href="/pricing" className="font-semibold text-brand-600 hover:text-brand-700">
            pricing page
          </Link>
          .
        </p>
      </section>
      <CTABanner />
    </>
  );
}
