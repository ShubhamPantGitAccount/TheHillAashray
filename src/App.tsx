import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PropertyShowcase } from './components/PropertyShowcase';
import { Gallery } from './components/Gallery';
import { Amenities } from './components/Amenities';
import { GettingHere } from './components/GettingHere';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="bg-cream-50 font-sans text-charcoal antialiased">
      <Navbar />
      <main>
        <Hero />
        <PropertyShowcase />
        <Gallery />
        <Amenities />
        <GettingHere />
      </main>
      <Footer />
    </div>
  );
}
