import Header from '../../components/Header';
import Hero from '../../components/Hero';
import Features from '../../components/Features';
import UseCases from '../../components/UseCases';
import ValidationPipeline from '../../components/ValidationPipeline';
import WhyTrustedAI from '../../components/WhyTrustedAI';
import Dashboard from '../../components/Dashboard';
import FinalCTA from '../../components/FinalCTA';
import Footer from '../../components/Footer';

export default function App() {
  return (
    <div className="w-full bg-white">
      <Header />
      <Hero />
      <WhyTrustedAI />
      <ValidationPipeline />
      <Features />
      <Dashboard />
      <UseCases />
      <FinalCTA />
      <Footer />
    </div>
  )
}
