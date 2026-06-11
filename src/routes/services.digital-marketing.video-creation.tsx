import { createFileRoute } from "@tanstack/react-router";
import { MarketingServicePage } from "@/components/MarketingServicePage";
import { getCategoryBySlug } from "@/lib/marketing-categories";

const VideoCreationCategory = getCategoryBySlug("video-creation")!;

export const Route = createFileRoute("/services/digital-marketing/video-creation")({
  head: () => ({
    meta: [
      { title: `${VideoCreationCategory.name} — Skylant Digital Marketing` },
      { name: "description", content: VideoCreationCategory.description.slice(0, 160) },
      { property: "og:title", content: `${VideoCreationCategory.name} — Skylant` },
      { property: "og:description", content: VideoCreationCategory.tagline },
    ],
  }),
  component: VideoCreationMarketingPage,
});

function VideoCreationMarketingPage() {
  return <MarketingServicePage category={VideoCreationCategory} />;
}
