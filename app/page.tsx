import Hero from "@/components/landing/Hero";
import TrustStats from "@/components/landing/TrustStats";
import ProductShowcase from "@/components/landing/ProductShowcase";
import WhyEarthCentric from "@/components/landing/WhyEarthCentric";
import HowItWorks from "@/components/landing/HowItWorks";
import ProductCategories from "@/components/landing/ProductCategories";
import FeaturedProducts from "@/components/landing/FeaturedProducts";
import VerifiedSellers from "@/components/landing/VerifiedSellers";
import Testimonials from "@/components/landing/Testimonials";
import CTASection from "@/components/landing/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStats />
      <ProductShowcase />
      <WhyEarthCentric />
      <HowItWorks />
      <ProductCategories />
      <FeaturedProducts />
      <VerifiedSellers />
      <Testimonials />
      <CTASection />
    </>
  );
}

