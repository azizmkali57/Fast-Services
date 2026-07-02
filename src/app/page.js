import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import Services from "../components/home/Services";
import WhyChooseUs from "../components/home/WhyChooseUs";
import FAQ from "../components/home/FAQ";
import Reviews from "../components/home/Reviews";
// import StatsBar from "../components/home/StatsBar";
import CTABanner from "../components/home/CTABanner";
// import Assurities from "../components/home/Assurities";
import Footer from "../components/layout/Footer";
import MobileCallBar from "../components/home/MobileCallBar";

export default function Home() {
  return (
    <main className="bg-white pb-20 lg:pb-0">
      <Navbar />
      <Hero />
      <Services />
      <WhyChooseUs />
      <FAQ />
      {/* <StatsBar /> */}
      <Reviews />
      <CTABanner />
      {/* <Assurities /> */}
      <Footer />
      <MobileCallBar />
    </main>
  );
}
