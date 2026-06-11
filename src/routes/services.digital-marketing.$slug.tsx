import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { MarketingServicePage } from "@/components/MarketingServicePage";
import { getCategoryBySlug } from "@/lib/marketing-categories";

export const Route = createFileRoute("/services/digital-marketing/$slug")({
  loader: ({ params }) => {
    const category = getCategoryBySlug(params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.category.name} — Skylant Digital Marketing` },
          { name: "description", content: loaderData.category.description.slice(0, 160) },
          { property: "og:title", content: `${loaderData.category.name} — Skylant` },
          { property: "og:description", content: loaderData.category.tagline },
        ]
      : [{ title: "Digital Marketing Service — Skylant" }],
  }),
  errorComponent: MarketingRouteError,
  notFoundComponent: MarketingRouteNotFound,
  component: DynamicMarketingPage,
});

function MarketingRouteError({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="max-w-md text-center glass-strong rounded-3xl border border-primary/20 p-8">
        <h1 className="text-3xl font-bold text-foreground">Service could not load</h1>
        <p className="mt-3 text-sm text-muted-foreground">{error.message}</p>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-6 rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow-sm"
        >
          Try again
        </button>
      </div>
    </main>
  );
}

function MarketingRouteNotFound() {
  const { slug } = Route.useParams();

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="max-w-md text-center glass-strong rounded-3xl border border-primary/20 p-8">
        <h1 className="text-3xl font-bold text-foreground">Marketing page not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The service “{slug}” is not available. Please choose a service from the Digital Marketing popup.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow-sm"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}

function DynamicMarketingPage() {
  const { category } = Route.useLoaderData();
  return <MarketingServicePage category={category} />;
}
