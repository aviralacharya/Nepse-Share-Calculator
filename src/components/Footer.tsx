import React from 'react';
import { ExternalLink, Shield, Code, Search } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12 px-4 mt-16">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold mb-4">Nepali Share Calculator</h3>
            <p className="text-primary-foreground/80 leading-relaxed">
              Professional tool for calculating share trading profit, tax, and charges in Nepal Stock Market (NEPSE). 
              Built with accuracy and user experience in mind.
            </p>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold mb-4">Features</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>• Accurate Capital Gain Tax calculation</li>
              <li>• Individual & Company investor types</li>
              <li>• SEBON fee & commission calculation</li>
              <li>• Holding period based tax rates</li>
              <li>• Mobile-friendly responsive design</li>
            </ul>
          </div>

          {/* Tax Information */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold mb-4">Tax Rates (2024)</h3>
            <div className="space-y-2 text-primary-foreground/80">
              <div className="bg-primary-foreground/10 p-3 rounded-lg">
                <strong>Individual Investors:</strong>
                <div>• &lt; 1 year: 7.5% tax</div>
                <div>• ≥ 1 year: 5% tax</div>
              </div>
              <div className="bg-primary-foreground/10 p-3 rounded-lg">
                <strong>Company Investors:</strong>
                <div>• Flat 10% tax rate</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Developer Credit */}
            <div className="flex items-center gap-6 text-center md:text-left">
              <div>
                <p className="text-lg font-semibold mb-2">Developed by</p>
                <a 
                  href="https://aviralacharya.com.np" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xl font-bold hover:text-accent transition-colors duration-200"
                >
                  aviralacharya.com.np
                  <ExternalLink className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Professional Services */}
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-primary-foreground/10 px-3 py-2 rounded-lg">
                <Search className="h-4 w-4" />
                <span className="text-sm">SEO Specialist</span>
              </div>
              <div className="flex items-center gap-2 bg-primary-foreground/10 px-3 py-2 rounded-lg">
                <Code className="h-4 w-4" />
                <span className="text-sm">Developer</span>
              </div>
              <div className="flex items-center gap-2 bg-primary-foreground/10 px-3 py-2 rounded-lg">
                <Shield className="h-4 w-4" />
                <span className="text-sm">Security Researcher</span>
              </div>
            </div>
          </div>

          <div className="text-center mt-6 pt-6 border-t border-primary-foreground/20">
            <p className="text-primary-foreground/60 text-sm">
              © 2024 aviralacharya.com.np - Professional Nepali Share Calculator. All rights reserved.
            </p>
            <p className="text-primary-foreground/60 text-xs mt-2">
              Disclaimer: This calculator is for educational purposes. Please consult with a financial advisor for investment decisions.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};