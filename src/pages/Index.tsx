import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import FAQSection from "@/components/landing/FAQSection";
import CTASection from "@/components/landing/CTASection";

const Index = () => (
  <>
    <Helmet>
      <title>PixelClear AI — Remove Backgrounds Instantly with AI</title>
      <meta name="description" content="Remove backgrounds from any image in under 5 seconds with PixelClear AI. Fast, accurate, and professional quality. Free to try." />
    </Helmet>
    <Navbar />
    <main>
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </main>
    <Footer />
  </>
);

export default Index;
