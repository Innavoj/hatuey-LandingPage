import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { About } from "@/components/sections/about";
import { AiAssistant } from "@/components/sections/ai-assistant";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ProductShowcase />
        <About />
        <AiAssistant />
      </main>
      <Footer />
    </div>
  );
}
