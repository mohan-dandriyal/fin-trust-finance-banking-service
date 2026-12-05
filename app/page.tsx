import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import FAQSection from "@/components/sections/FaqSection";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TestimonialsSection from "@/components/sections/Testimonials";
import WhyChooseUsSection from "@/components/sections/WhyChoose";
import { Suspense } from "react";

function Home() {
  return (
    <>
      <Header />

      <main
        className="[&>section:not(:first-child)]:py-12 lg:[&>section:not(:first-child)]:py-16
          [&>#services]:pb-6 lg:[&>#services]:pb-8
          [&>#why-choose-us]:pt-6 lg:[&>#why-choose-us]:pt-8"
      >
        <HeroSection />

        <AboutSection />

        <ServicesSection />

        <WhyChooseUsSection />

        <TestimonialsSection />

        <FAQSection />

        <ContactSection />
      </main>

      <Footer />
    </>
  );
}


export default function HomePage() {
return(
  <Suspense>
    <Home />
  </Suspense>
)
}