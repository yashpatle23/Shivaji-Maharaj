import { createFileRoute } from "@tanstack/react-router";
import { MarketingServicePage } from "@/components/MarketingServicePage";
import { getCategoryBySlug } from "@/lib/marketing-categories";

const AnalyticsCategory = getCategoryBySlug("analytics")!;

export const Route = createFileRoute("/services/digital-marketing/analytics")({
  head: () => ({
    meta: [
      { title: `${AnalyticsCategory.name} — Skylant Digital Marketing` },
      { name: "description", content: AnalyticsCategory.description.slice(0, 160) },
      { property: "og:title", content: `${AnalyticsCategory.name} — Skylant` },
      { property: "og:description", content: AnalyticsCategory.tagline },
    ],
  }),
  component: AnalyticsMarketingPage,
});

function AnalyticsMarketingPage() {
  return <MarketingServicePage category={AnalyticsCategory} />;
}
