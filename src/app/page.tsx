import Navbar from "@/components/Navbar";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f4f4f0] text-[#111111] rounded-none">
      {/* Top Arcade Navbar (Server Component) */}
      <Navbar />

      {/* Main Content with Client Filter State Scoped to Showcase */}
      <main className="flex-1">
        <PortfolioShowcase />
      </main>

      {/* Footer with Hazard Block Top Border and Stacked Links (Server Component) */}
      <Footer />
    </div>
  );
}
