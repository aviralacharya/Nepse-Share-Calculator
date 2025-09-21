import React from 'react';
import { Calculator, TrendingUp } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-primary via-primary-glow to-accent text-primary-foreground py-12 px-4">
      <div className="container mx-auto text-center space-y-6">
        <div className="flex justify-center items-center gap-4 mb-4">
          <div className="p-3 bg-white/10 rounded-full backdrop-blur-sm">
            <Calculator className="h-12 w-12" />
          </div>
          <TrendingUp className="h-10 w-10 text-success-foreground" />
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
          Nepali Share Calculator
        </h1>
        
        <p className="text-xl md:text-2xl mb-6 text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
          Professional calculator for Nepal Stock Market (NEPSE) trading profit, tax, and charges calculation
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base">
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
            ✓ Capital Gain Tax Calculation
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
            ✓ SEBON Fee & Commission
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
            ✓ Individual & Company Rates
          </div>
        </div>
      </div>
    </header>
  );
};