import type { ReactNode } from "react";
import MarketingRouteGuard from "@/components/auth/marketing-guard";
import Footer from "@/components/layout/public/Footer";
import Header from "@/components/layout/public/Header";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <MarketingRouteGuard>{children}</MarketingRouteGuard>
      </main>
      <Footer />
    </div>
  );
}
