import { createFileRoute } from "@tanstack/react-router";
import { MarketingServicePage } from "@/components/MarketingServicePage";
import { getCategoryBySlug } from "@/lib/marketing-categories";

const AffiliateMarketingCategory = getCategoryBySlug("affiliate-marketing")!;

export const Route = createFileRoute("/services/digital-marketing/affiliate-marketing")({
  head: () => ({
    meta: [
      { title: `${AffiliateMarketingCategory.name} — Skylant Digital Marketing` },
      { name: "description", content: AffiliateMarketingCategory.description.slice(0, 160) },
      { property: "og:title", content: `${AffiliateMarketingCategory.name} — Skylant` },
      { property: "og:description", content: AffiliateMarketingCategory.tagline },
    ],
  }),
  component: AffiliateMarketingPage,
});

function AffiliateMarketingPage() {
  return <MarketingServicePage category={AffiliateMarketingCategory} />;
}
