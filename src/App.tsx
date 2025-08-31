import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import SuccessSteps from './components/SuccessSteps';
import Benefits from './components/Features';
import WhyUse from './components/WhyUse';
import ProductivityComparison from './components/ProductivityComparison';
import Testimonials from './components/Testimonials';
import Pricing from './components/price';
import Download from './components/download';
import Footer from './components/footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Benefits />
      <WhyUse />
      <HowItWorks />
      <SuccessSteps />
      <ProductivityComparison />
      <Testimonials />
      <Pricing />
      <Download />
      <Footer />
    </div>
  );
}

export default App;