import Navbar from './components/Navbar';
import DesguaceHero from './components/DesguaceHero';
import Hero from './components/Hero';
import Services from './components/Services';
import UsedCars from './components/UsedCars';
import News from './components/News';
import Credentials from './components/Credentials';
import HoursLocation from './components/HoursLocation';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingCall from './components/FloatingCall';

function App() {
  return (
    <div className="min-h-screen bg-ink-950 text-white antialiased">
      <Navbar />
      <main>
        <DesguaceHero />
        <Hero />
        <Services />
        <UsedCars />
        <News />
        <Credentials />
        <HoursLocation />
        <Contact />
      </main>
      <Footer />
      <FloatingCall />
    </div>
  );
}

export default App;

