import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

/**
 * Chrome for the main organisation site. The Lab at /lab has its own layout
 * with a different sub-navigation, so it deliberately sits outside this group.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
