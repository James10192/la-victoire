import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import OrderChannels from "@/components/OrderChannels";
import Events from "@/components/Events";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col">
      <Hero />
      <Menu />
      <OrderChannels />
      <Events />
      <Footer />
    </main>
  );
}
