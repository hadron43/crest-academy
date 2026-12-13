import { Header } from "@/components/Header";
import { StickyCta } from "@/components/StickyCta";
import {
  Hero,
  TrustStrip,
  Programs,
  Method,
  Faculty,
  Results,
  Inside,
  Reviews,
  MidCta,
  Faq,
  Visit,
  FinalCta,
  Footer,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Programs />
        <Method />
        <Faculty />
        <Results />
        <Reviews />
        <MidCta />
        <Inside />
        <Faq />
        <Visit />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
