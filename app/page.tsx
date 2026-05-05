import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { RhemaSection } from "@/components/rhema-section"
import { MultSection } from "@/components/mult-section"
import { GesconSection } from "@/components/gescon-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { SectionDivider } from "@/components/section-divider"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <SectionDivider variant="hero-rhema" />
        <RhemaSection />
        <SectionDivider variant="rhema-mult" />
        <MultSection />
        <SectionDivider variant="mult-gescon" />
        <GesconSection />
        <SectionDivider variant="gescon-contact" />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
