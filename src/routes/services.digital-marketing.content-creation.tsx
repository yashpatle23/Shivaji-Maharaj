import { createFileRoute } from "@tanstack/react-router";
import { MarketingServicePage } from "@/components/MarketingServicePage";
import { getCategoryBySlug } from "@/lib/marketing-categories";

const ContentCreationCategory = getCategoryBySlug("content-creation")!;

export const Route = createFileRoute("/services/digital-marketing/content-creation")({
  head: () => ({
    meta: [
      { title: `${ContentCreationCategory.name} — Skylant Digital Marketing` },
      { name: "description", content: ContentCreationCategory.description.slice(0, 160) },
      { property: "og:title", content: `${ContentCreationCategory.name} — Skylant` },
      { property: "og:description", content: ContentCreationCategory.tagline },
    ],
  }),
  component: ContentCreationMarketingPage,
});

function ContentCreationMarketingPage() {
  return <MarketingServicePage category={ContentCreationCategory} />;
}
