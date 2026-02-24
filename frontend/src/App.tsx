import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { WhyFitKhao } from './components/WhyFitKhao';
import { Plans } from './components/Plans';
import { NutritionExpert } from './components/NutritionExpert';
import { Locations } from './components/Locations';
import { TrustSection } from './components/TrustSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <WhyFitKhao />
        <Plans />
        <NutritionExpert />
        <Locations />
        <TrustSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;

