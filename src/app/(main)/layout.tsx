import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full flex flex-col">
      <Navbar />
      <PageTransition>
        <main className="flex flex-col flex-1">{children}</main>
      </PageTransition>
      <Footer />
    </div>
  );
}
