import Hero from "@/components/Hero";
import Products from "@/components/Products";
import BusinessHours from "@/components/BusinessHours";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Products />
      <BusinessHours />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
