import { createFileRoute } from "@tanstack/react-router";
import { MarketingServicePage } from "@/components/MarketingServicePage";
import { getCategoryBySlug } from "@/lib/marketing-categories";

const PpcCategory = getCategoryBySlug("ppc")!;

export const Route = createFileRoute("/services/digital-marketing/ppc")({
  head: () => ({
    meta: [
      { title: `${PpcCategory.name} — Skylant Digital Marketing` },
      { name: "description", content: PpcCategory.description.slice(0, 160) },
      { property: "og:title", content: `${PpcCategory.name} — Skylant` },
      { property: "og:description", content: PpcCategory.tagline },
    ],
  }),
  component: PpcMarketingPage,
});

function PpcMarketingPage() {
  return <MarketingServicePage category={PpcCategory} />;
}
