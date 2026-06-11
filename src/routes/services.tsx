import { createFileRoute, Outlet } from "@tanstack/react-router";

// Layout route for /services/* children.
// Keep this free of redirects so child pages like /services/web-development
// and /services/digital-marketing/seo can render normally.
export const Route = createFileRoute("/services")({
  component: ServicesLayout,
});

function ServicesLayout() {
  return <Outlet />;
}
