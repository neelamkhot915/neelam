import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ribbon from './components/Ribbon';
import About from './components/About';
import Highlights from './components/Highlights';
import Process from './components/Process';
import Products from './components/Products';
import Customers from './components/Customers';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThreadProgress from './components/ThreadProgress';
import LoadingScreen from './components/LoadingScreen';
import FabricWave from './components/FabricWave';

export default function App() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <div className="min-h-screen bg-ivory">
      <LoadingScreen />
      <ThreadProgress />
      <Navbar />
      <main>
        <Hero />
        <Ribbon />
        <FabricWave from="#E6196E" to="#FFF7EC" />
        <About reduced={reduced} />
        <FabricWave from="#FFF7EC" to="#2B0A2F" />
        <Highlights reduced={reduced} />
        <FabricWave from="#2B0A2F" to="#FFF7EC" />
        <Process reduced={reduced} />
        <FabricWave from="#FFF7EC" to="#2B0A2F" />
        <Products reduced={reduced} />
        <FabricWave from="#2B0A2F" to="#FFF7EC" />
        <Customers reduced={reduced} />
        <FabricWave from="#FFF7EC" to="#2B0A2F" />
        <Contact reduced={reduced} />
      </main>
      <Footer />
    </div>
  );
}
