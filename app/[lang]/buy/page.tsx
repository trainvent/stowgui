import { Spinner } from "@trainvent/arcubic";
import BuyButton from "../../components/BuyButton";
import { PAYMENT_LINK } from "@/lib/config";
import { pageMetadata } from "@/lib/metadata";
import { resolveLang, type LangParams } from "@/lib/params";

export async function generateMetadata(props: LangParams) {
  const { locale, dict } = await resolveLang(props);
  return { ...pageMetadata(locale, "/buy", dict.buy), robots: { index: false } };
}

export default async function BuyPage(props: LangParams) {
  const { dict } = await resolveLang(props);
  return (
    <>
      {PAYMENT_LINK && <meta httpEquiv="refresh" content={`0;url=${PAYMENT_LINK}`} />}
      <main className="checkout-loading">
        <Spinner size="3" aria-label={dict.checkoutLoading} />
        <div className="checkout-loading-fallback">
          <BuyButton dict={dict} />
        </div>
      </main>
    </>
  );
}
