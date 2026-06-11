import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Skylant" },
      { name: "description", content: "Terms and conditions for using Skylant services and training." },
      { property: "og:title", content: "Terms of Service — Skylant" },
      { property: "og:description", content: "Terms governing the use of Skylant services." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div>
      <Navbar />
      <main className="pt-32 pb-20 max-w-3xl mx-auto px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-6 text-foreground">Terms of Service</h1>
        <p className="text-muted-foreground mb-4">
          By using Skylant's website, services and training programmes you agree to the terms outlined below.
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-2">Use of services</h2>
        <p className="text-muted-foreground mb-4">Services are provided for lawful business and learning purposes only.</p>
        <h2 className="text-xl font-semibold mt-6 mb-2">Payments & refunds</h2>
        <p className="text-muted-foreground mb-4">Project and training fees are governed by individual agreements signed before kickoff.</p>
        <h2 className="text-xl font-semibold mt-6 mb-2">Liability</h2>
        <p className="text-muted-foreground mb-4">Skylant is not liable for indirect or consequential damages arising from use of the services.</p>
      </main>
      <Footer />
    </div>
  );
}
