import { createFileRoute } from "@tanstack/react-router";
import { MarketingServicePage } from "@/components/MarketingServicePage";
import { getCategoryBySlug } from "@/lib/marketing-categories";

const InfluencerMarketingCategory = getCategoryBySlug("influencer-marketing")!;

export const Route = createFileRoute("/services/digital-marketing/influencer-marketing")({
  head: () => ({
    meta: [
      { title: `${InfluencerMarketingCategory.name} — Skylant Digital Marketing` },
      { name: "description", content: InfluencerMarketingCategory.description.slice(0, 160) },
      { property: "og:title", content: `${InfluencerMarketingCategory.name} — Skylant` },
      { property: "og:description", content: InfluencerMarketingCategory.tagline },
    ],
  }),
  component: InfluencerMarketingPage,
});

function InfluencerMarketingPage() {
  return <MarketingServicePage category={InfluencerMarketingCategory} />;
}
