import { useReveal } from './reveal.js';
import { WalletProvider } from './wallet.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Features from './components/Features.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Technology from './components/Technology.jsx';
import Dashboard from './components/Dashboard.jsx';
import { Vision, Faq, Cta, Footer } from './components/Closing.jsx';

export default function App() {
  useReveal();
  return (
    <WalletProvider>
      <Nav />
      <main>
        <Hero /><About /><Features /><HowItWorks /><Technology /><Dashboard /><Vision /><Faq /><Cta />
      </main>
      <Footer />
    </WalletProvider>
  );
}
