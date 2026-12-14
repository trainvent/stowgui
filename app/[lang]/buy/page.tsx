import BuyButton from "../../components/BuyButton";
import SiteHeader from "../../components/SiteHeader";
import { PAYMENT_LINK } from "@/lib/config";
import { pageMetadata } from "@/lib/metadata";
import { resolveLang, type LangParams } from "@/lib/params";

export async function generateMetadata(props: LangParams) {
  const { locale, dict } = await resolveLang(props);
  return { ...pageMetadata(locale, "/buy", dict.buy), robots: { index: false } };
}

export default async function BuyPage(props: LangParams) {
  const { locale, dict } = await resolveLang(props);
  return (
    <>
      {PAYMENT_LINK && <meta httpEquiv="refresh" content={`0;url=${PAYMENT_LINK}`} />}
      <SiteHeader locale={locale} dict={dict} currentPath="/buy" />
      <main className="narrow">
        <BuyButton dict={dict} />
      </main>
    </>
  );
}
