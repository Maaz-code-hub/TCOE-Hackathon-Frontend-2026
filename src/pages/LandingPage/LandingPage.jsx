import React from 'react';
import Header from '../../components/Header';
import Hero from '../../components/Hero';
import Features from '../../components/Features';
import UseCases from '../../components/UseCases';
import ValidationPipeline from '../../components/ValidationPipeline';
import WhyTrustedAI from '../../components/WhyTrustedAI';
import Dashboard from '../../components/Dashboard';
import FinalCTA from '../../components/FinalCTA';
import Footer from '../../components/Footer';
import DotField from '../../components/ui/DotField';

export default function LandingPage() {
  return (
    <div className="relative w-full min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      {/* Absolute container forced to span the entire document height */}
      <div className="absolute inset-0 w-full h-full min-h-full pointer-events-auto z-0 overflow-hidden">
        <DotField
          dotRadius={3.7}
          dotSpacing={14}
          bulgeStrength={200}
          glowRadius={160}
          sparkle={false}
          waveAmplitude={0}
          cursorRadius={160}
          cursorForce={0.8}
          bulgeOnly={true}
          gradientFrom="rgba(7, 11, 255, 0.45)"
          gradientTo="rgba(3, 43, 100, 0.35)"
          glowColor="rgba(10, 28, 184, 0.7)"
        />
      </div>

      {/* Content wrapper layered over the background */}
      <div className="relative z-10 w-full">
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
    </div>
  );
}