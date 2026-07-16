import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Heritage } from "./components/Heritage";
import { Collections } from "./components/Collections";
import { Craftsmanship } from "./components/Craftsmanship";
import { BridalCouture } from "./components/BridalCouture";
import { EditorialQuote } from "./components/EditorialQuote";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <main>
        <Hero />
        <Heritage />
        <Collections />
        <Craftsmanship />
        <BridalCouture />
        <EditorialQuote />
      </main>
      <Footer />
    </div>
  );
}
