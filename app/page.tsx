import { Navbar } from '@/components/landing/Navbar';
import { HeroSection } from '@/components/landing/HeroSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { HowItWorksSection } from '@/components/landing/HowItWorksSection';
import { PricingSection } from '@/components/landing/PricingSection';
import { CTASection } from '@/components/landing/CTASection';
import Link from 'next/link';
import { Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <PricingSection />
      <CTASection />

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-black text-stone-900">ProcessPilot<span className="text-orange-500">AI</span></span>
            </div>
            <div className="flex items-center gap-8 text-sm text-stone-500">
              <Link href="/generate" className="hover:text-orange-600 font-medium transition-colors">Generate SOP</Link>
              <Link href="/templates" className="hover:text-orange-600 font-medium transition-colors">Templates</Link>
              <Link href="/dashboard" className="hover:text-orange-600 font-medium transition-colors">Dashboard</Link>
              <Link href="/settings" className="hover:text-orange-600 font-medium transition-colors">Settings</Link>
            </div>
            <div className="text-stone-400 text-sm">
              Powered by Google Gemini AI · No account required
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
