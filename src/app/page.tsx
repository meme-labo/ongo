import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductPage from "@/components/ProductPage";
import Gallery from "@/components/Gallery";
import Specs from "@/components/Specs";
import Checkout from "@/components/Checkout";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <ProductPage />
      <Gallery />
      <Specs />
      <Checkout />
      <Footer />
    </main>
  );
}
