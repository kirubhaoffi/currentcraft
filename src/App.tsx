import { About } from './components/About';
import { CtaBand } from './components/CtaBand';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Header } from './components/Header';
import { TopBar } from './components/TopBar';
import { Hero } from './components/Hero';
import { MobileBar } from './components/MobileBar';
import { Ticker } from './components/Ticker';
import { Process } from './components/Process';
import { Services } from './components/Services';
import { WhatsAppFloat } from './components/WhatsApp';
import { WhyChoose } from './components/WhyChoose';

export default function App() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <TopBar />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Ticker />
        <Services />
        <WhyChoose />
        <Gallery />
        <Process />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
      <WhatsAppFloat />
    </>
  );
}
