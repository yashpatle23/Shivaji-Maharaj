import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Skylant" },
      { name: "description", content: "How Skylant collects, uses and protects your personal data." },
      { property: "og:title", content: "Privacy Policy — Skylant" },
      { property: "og:description", content: "How Skylant handles your data, cookies and privacy rights." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div>
      <Navbar />
      <main className="pt-32 pb-20 max-w-3xl mx-auto px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-6 text-foreground">Privacy Policy</h1>
        <p className="text-muted-foreground mb-4">
          We respect your privacy. This page explains what data Skylant collects, how we use it, and the choices you have.
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-2">Information we collect</h2>
        <p className="text-muted-foreground mb-4">Contact details you submit via forms, plus basic analytics from your visit.</p>
        <h2 className="text-xl font-semibold mt-6 mb-2">How we use it</h2>
        <p className="text-muted-foreground mb-4">To respond to enquiries, improve our services, and send relevant updates you opt-in to.</p>
        <h2 className="text-xl font-semibold mt-6 mb-2">Your rights</h2>
        <p className="text-muted-foreground mb-4">You can request access, correction or deletion of your data anytime by emailing hello@skylant.in.</p>
      </main>
      <Footer />
    </div>
  );
}
