import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Cookie Policy — Skylant" },
      { name: "description", content: "How Skylant uses cookies and similar technologies on our website." },
      { property: "og:title", content: "Cookie Policy — Skylant" },
      { property: "og:description", content: "Details on cookies used by Skylant and how to manage them." },
    ],
  }),
  component: CookiesPage,
});

function CookiesPage() {
  return (
    <div>
      <Navbar />
      <main className="pt-32 pb-20 max-w-3xl mx-auto px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-6 text-foreground">Cookie Policy</h1>
        <p className="text-muted-foreground mb-4">
          We use cookies to improve your browsing experience and understand how visitors use our website.
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-2">Types of cookies</h2>
        <p className="text-muted-foreground mb-4">Essential cookies for the site to function and analytics cookies for measurement.</p>
        <h2 className="text-xl font-semibold mt-6 mb-2">Managing cookies</h2>
        <p className="text-muted-foreground mb-4">You can disable cookies in your browser settings at any time.</p>
      </main>
      <Footer />
    </div>
  );
}
