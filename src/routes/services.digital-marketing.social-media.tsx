import { createFileRoute } from "@tanstack/react-router";
import { MarketingServicePage } from "@/components/MarketingServicePage";
import { getCategoryBySlug } from "@/lib/marketing-categories";

const SocialMediaCategory = getCategoryBySlug("social-media")!;

export const Route = createFileRoute("/services/digital-marketing/social-media")({
  head: () => ({
    meta: [
      { title: `${SocialMediaCategory.name} — Skylant Digital Marketing` },
      { name: "description", content: SocialMediaCategory.description.slice(0, 160) },
      { property: "og:title", content: `${SocialMediaCategory.name} — Skylant` },
      { property: "og:description", content: SocialMediaCategory.tagline },
    ],
  }),
  component: SocialMediaMarketingPage,
});

function SocialMediaMarketingPage() {
  return <MarketingServicePage category={SocialMediaCategory} />;
}
