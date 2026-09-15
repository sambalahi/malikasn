import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Chatbot } from "@/components/widgets/chatbot";
import { getCachedSiteConfig } from "@/lib/data/site-store";

export default async function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const cfg = await getCachedSiteConfig();

  return (
    <>
      <Header slogan={cfg.slogan} />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}