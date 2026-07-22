import { About } from './components/About';
import { BackToTop } from './components/BackToTop';
import { Contact } from './components/Contact';
import { Experiences } from './components/Experiences';
import { Footer } from './components/Footer';
import { FunFacts } from './components/FunFacts';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MapSection } from './components/MapSection';
import { Portfolio } from './components/Portfolio';
import { Preloader } from './components/Preloader';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';

export default function App() {
  return (
    <div id="wrapper">
      <Header />

      <div id="content" className="no-bottom no-top">
        <div id="top" />
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Experiences />
        <Testimonials />
        <FunFacts />
        <Contact />
        <MapSection />
      </div>

      <Footer />
      <BackToTop />
      <Preloader />
    </div>
  );
}
