import { createFileRoute } from "@tanstack/react-router";
import { MarketingServicePage } from "@/components/MarketingServicePage";
import { getCategoryBySlug } from "@/lib/marketing-categories";

const SeoCategory = getCategoryBySlug("seo")!;

export const Route = createFileRoute("/services/digital-marketing/seo")({
  head: () => ({
    meta: [
      { title: `${SeoCategory.name} — Skylant Digital Marketing` },
      { name: "description", content: SeoCategory.description.slice(0, 160) },
      { property: "og:title", content: `${SeoCategory.name} — Skylant` },
      { property: "og:description", content: SeoCategory.tagline },
    ],
  }),
  component: SeoMarketingPage,
});

function SeoMarketingPage() {
  return <MarketingServicePage category={SeoCategory} />;
}
