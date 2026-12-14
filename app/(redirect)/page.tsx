import LanguageRedirect from "../components/LanguageRedirect";
import { defaultLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import en from "@/dictionaries/en";

export const metadata = pageMetadata(defaultLocale, "/", en.meta.title, en.meta.description);

export default function RootPage() {
  return <LanguageRedirect />;
}
