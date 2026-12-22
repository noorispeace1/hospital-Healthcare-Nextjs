import type { ReactNode } from "react";
import MarketingRouteGuard from "@/components/auth/marketing-guard";
import Footer from "@/components/layout/public/Footer";
import Header from "@/components/layout/public/Header";
import PortalSlideSidebar from "@/components/layout/public/PortalSlideSidebar";
import FloatingChatBot from "@/components/modules/ai-assistant/FloatingChatBot";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-[#071a2b] overflow-x-hidden">
      <PortalSlideSidebar />
      <Header />
      <main className="flex-1">
        <MarketingRouteGuard>{children}</MarketingRouteGuard>
      </main>
      <Footer />
      <FloatingChatBot />
    </div>
  );
}
