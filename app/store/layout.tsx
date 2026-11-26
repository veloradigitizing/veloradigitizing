import type { Metadata } from "next";
import { PATCH_PORTFOLIO_ITEMS, PATCH_PRICE } from "../../lib/patch-portfolio";

const description = `Custom felt and twill patches at $${PATCH_PRICE.toFixed(2)} per patch from Velora Digitizing. Browse our samples and send your logo, size, and quantity to order.`;

export const metadata: Metadata = {
  title: { default: "Custom Felt & Twill Patch Samples", template: "%s | Velora Digitizing" },
  description,
  alternates: { canonical: "https://www.veloradigitizing.com/store" },
  openGraph: {
    type: "website",
    title: "Custom Felt & Twill Patch Samples | Velora Digitizing",
    description,
    url: "https://www.veloradigitizing.com/store",
    siteName: "Velora Digitizing",
    images: [{ url: PATCH_PORTFOLIO_ITEMS[0].image, alt: "Custom felt patch sample by Velora Digitizing" }],
  },
  twitter: { card: "summary_large_image", title: "Custom Felt & Twill Patch Samples | Velora Digitizing", description, images: [PATCH_PORTFOLIO_ITEMS[0].image] },
};

// The /store breadcrumb lives in page.tsx so it is not repeated on
// /store/[slug] product pages, which emit their own BreadcrumbList.
export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return children;
}
