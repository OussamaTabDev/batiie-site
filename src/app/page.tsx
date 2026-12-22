import { cookies } from "next/headers";
import { LanguageProvider, SkipLink } from "@/components/batiie/lang";
import { LogoIntro } from "@/components/batiie/logo-intro";
import { Nav } from "@/components/batiie/nav";
import { Hero } from "@/components/batiie/hero";
import { Principles } from "@/components/batiie/principles";
import { Speed } from "@/components/batiie/speed";
import { Control } from "@/components/batiie/control";
import { Media } from "@/components/batiie/media";
import { Browsers } from "@/components/batiie/browsers";
import { ShellProgress } from "@/components/batiie/shell-progress";
import { Privacy } from "@/components/batiie/privacy";
import { Platforms } from "@/components/batiie/platforms";
import { Bento } from "@/components/batiie/bento";
import { Faq } from "@/components/batiie/faq";
import { FinalCta } from "@/components/batiie/final-cta";
import { Footer } from "@/components/batiie/footer";
import type { Lang } from "@/lib/i18n";

export default async function Home() {
  const store = await cookies();
  const initialLang: Lang = store.get("batiie-lang")?.value === "ar" ? "ar" : "en";

  return (
    <LanguageProvider initialLang={initialLang}>
      <div className="relative flex min-h-screen flex-col bg-ink text-slate-100">
        <LogoIntro />
        <SkipLink />
        <Nav />
        <main id="main" className="flex-1">
          <Hero />
          <Principles />
          <Speed />
          <Control />
          <Media />
          <Browsers />
          <ShellProgress />
          <Privacy />
          <Platforms />
          <Bento />
          <Faq />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
