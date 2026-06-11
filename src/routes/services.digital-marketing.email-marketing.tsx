import { createFileRoute } from "@tanstack/react-router";
import { MarketingServicePage } from "@/components/MarketingServicePage";
import { getCategoryBySlug } from "@/lib/marketing-categories";

const EmailMarketingCategory = getCategoryBySlug("email-marketing")!;

export const Route = createFileRoute("/services/digital-marketing/email-marketing")({
  head: () => ({
    meta: [
      { title: `${EmailMarketingCategory.name} — Skylant Digital Marketing` },
      { name: "description", content: EmailMarketingCategory.description.slice(0, 160) },
      { property: "og:title", content: `${EmailMarketingCategory.name} — Skylant` },
      { property: "og:description", content: EmailMarketingCategory.tagline },
    ],
  }),
  component: EmailMarketingPage,
});

function EmailMarketingPage() {
  return <MarketingServicePage category={EmailMarketingCategory} />;
}
