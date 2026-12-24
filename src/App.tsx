import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { About } from './components/About';
import { Numbers } from './components/Numbers';
import { ScrollStory } from './components/ScrollStory';
import { Achievements } from './components/Achievements';
import { Projects } from './components/Projects';
import { HowIWork } from './components/HowIWork';
import { Skills } from './components/Skills';
import { Journey } from './components/Journey';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ink text-cream">
        <Navbar />
        <main>
          <Hero />
          <MarqueeRibbon />
          <About />
          <Numbers />
          <ScrollStory />
          <Achievements />
          <Projects />
          <HowIWork />
          <Skills />
          <Journey />
          <Contact />
        </main>
        <Footer />
        <Chatbot />
      </div>
    </MotionConfig>
  );
}

export default App;
