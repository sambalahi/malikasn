import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ChatbotLazy } from "@/components/widgets/chatbot-lazy";
import { PromoWidget } from "@/components/home/promo-widget";
import { AlertePush } from "@/components/home/alerte-push";
import { BackToTop } from "@/components/widgets/back-to-top";
import { getCachedSiteConfig, getCollection } from "@/lib/data/site-store";
import { promos as fallbackPromos, pickPromo, promoStorageKey } from "@/lib/data/promos";
import { alertes as fallbackAlertes } from "@/lib/data/alertes";

export default async function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [cfg, promos, alertes] = await Promise.all([
    getCachedSiteConfig(),
    getCollection("promos", fallbackPromos),
    getCollection("alertes", fallbackAlertes),
  ]);
  const promo = pickPromo(promos ?? []);

  return (
    <>
      <Header slogan={cfg.slogan} />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <Footer />
      <ChatbotLazy />
      <BackToTop />
      {promo && <PromoWidget promo={promo} storageKey={promoStorageKey(promo)} />}
      <AlertePush alertes={alertes ?? []} />
    </>
  );
}