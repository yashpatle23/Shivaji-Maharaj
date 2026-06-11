import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/web-development")({
  beforeLoad: () => {
    throw redirect({ to: "/services/web-development" });
  },
});
