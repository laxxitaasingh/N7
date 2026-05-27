import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BankingOperationsFeature } from "@/components/sections/BankingOperationsFeature";
import { BankingHero } from "@/components/sections/BankingHero";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { CoreBankingFeature } from "@/components/sections/CoreBankingFeature";
import { DigitalBankingFeature } from "@/components/sections/DigitalBankingFeature";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { PaperlessCta } from "@/components/sections/PaperlessCta";
import { SolutionsSection } from "@/components/sections/SolutionsSection";

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <BankingHero />
      <SolutionsSection />
      <CoreBankingFeature />
      <BankingOperationsFeature />
      <PaperlessCta titleId="paperless-title-standalone-mid" />
      <DigitalBankingFeature />
      <InsightsSection />
      <CaseStudiesSection />
      <PaperlessCta titleId="paperless-title-standalone-final" />
      <SiteFooter />
    </main>
  );
}
