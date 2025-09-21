import React from 'react';
import { Header } from '@/components/Header';
import { ShareCalculator } from '@/components/ShareCalculator';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-background">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="space-y-8">
          {/* SEO Content Section */}
          <section className="text-center max-w-4xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Calculate Your Nepal Share Market Profit & Tax
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Use our professional Nepali Share Calculator to accurately compute your capital gain tax, 
              SEBON fees, commission charges, and net profit/loss for NEPSE trading. 
              Supports both individual and company investor types with current Nepal tax regulations.
            </p>
          </section>

          {/* Calculator Component */}
          <ShareCalculator />

          {/* Additional SEO Content */}
          <section className="max-w-4xl mx-auto mt-16 space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-card p-6 rounded-lg border shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-card-foreground">About NEPSE Trading Tax</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nepal Stock Exchange (NEPSE) trading involves various charges including commission, 
                  SEBON regulatory fees, and capital gain tax. Our calculator ensures accurate 
                  computation based on current Nepal government tax rates and regulations.
                </p>
              </div>
              
              <div className="bg-card p-6 rounded-lg border shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-card-foreground">Tax Rate Structure</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Individual investors pay 7.5% tax for shares held less than one year and 5% for 
                  longer holdings. Company investors have a flat 10% capital gain tax rate regardless 
                  of holding period. DP charges are fixed at Rs. 25 per transaction.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;