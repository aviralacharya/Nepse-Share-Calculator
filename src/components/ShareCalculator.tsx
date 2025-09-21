import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Calculator, TrendingUp, TrendingDown } from 'lucide-react';
import { format } from 'date-fns';

interface CalculationInputs {
  transactionType: 'buy' | 'sell';
  investorType: 'individual' | 'company';
  purchasePrice: number;
  sellingPrice: number;
  quantity: number;
  individualTaxRate: 5 | 7.5;
}

interface CalculationResult {
  transactionAmount: number;
  commissionAmount: number;
  sebonFee: number;
  dpCharge: number;
  totalAmount: number;
  capitalGainTax?: number;
  netProfitLoss?: number;
  taxRate?: number;
}

export const ShareCalculator: React.FC = () => {
  const [inputs, setInputs] = useState<CalculationInputs>({
    transactionType: 'buy',
    investorType: 'individual',
    purchasePrice: 0,
    sellingPrice: 0,
    quantity: 0,
    individualTaxRate: 7.5
  });

  const [showResults, setShowResults] = useState(false);

  const calculateResults = useMemo((): CalculationResult | null => {
    const requiredFields = inputs.transactionType === 'buy' 
      ? inputs.purchasePrice && inputs.quantity
      : inputs.purchasePrice && inputs.sellingPrice && inputs.quantity;
    
    if (!requiredFields) {
      return null;
    }

    const transactionAmount = inputs.transactionType === 'buy' 
      ? inputs.purchasePrice * inputs.quantity 
      : inputs.sellingPrice * inputs.quantity;
    const totalPurchaseAmount = inputs.purchasePrice * inputs.quantity;
    
    // Tiered commission calculation based on transaction amount
    let commissionRate: number;
    if (transactionAmount <= 50000) {
      commissionRate = 0.36;
    } else if (transactionAmount <= 500000) {
      commissionRate = 0.33;
    } else if (transactionAmount <= 2000000) {
      commissionRate = 0.31;
    } else if (transactionAmount <= 10000000) {
      commissionRate = 0.27;
    } else {
      commissionRate = 0.24;
    }
    
    // Calculate commission (minimum Rs. 10 for amounts <= 50,000)
    let commissionAmount = (transactionAmount * commissionRate) / 100;
    if (transactionAmount <= 50000 && commissionAmount < 10) {
      commissionAmount = 10;
    }
    
    // SEBON fee calculation (0.015% of transaction amount)
    const sebonFee = (transactionAmount * 0.015) / 100;
    
    // DP Charge (fixed Rs. 25)
    const dpCharge = 25;
    
    if (inputs.transactionType === 'buy') {
      // For buying: Total cost = transaction amount + all charges
      const totalAmount = transactionAmount + commissionAmount + sebonFee + dpCharge;
      
      return {
        transactionAmount,
        commissionAmount,
        sebonFee,
        dpCharge,
        totalAmount
      };
    } else {
      // For selling: Calculate profit/loss and taxes (ShareSansar methodology)
      // Calculate tax rate based on investor type
      let taxRate: number;
      if (inputs.investorType === 'company') {
        taxRate = 10; // 10% for companies/institutions
      } else {
        taxRate = inputs.individualTaxRate; // Use selected tax rate for individuals (5% or 7.5%)
      }
      
      // ShareSansar methodology: Exact calculation approach
      // Calculate total trading charges
      const totalTradingCharges = commissionAmount + sebonFee + dpCharge;
      
      // Step 1: Calculate receivable before CGT (sell amount minus trading charges)
      const receivableBeforeCGT = transactionAmount - totalTradingCharges;
      
      // Step 2: Calculate capital gain before tax (receivable before CGT minus purchase cost)
      const capitalGainBeforeTax = receivableBeforeCGT - totalPurchaseAmount;
      
      // Step 3: ShareSansar deducts full trading charges from capital gain base for tax calculation
      const taxableCapitalGain = Math.max(0, capitalGainBeforeTax - totalTradingCharges);
      
      // Step 4: Calculate capital gain tax on adjusted taxable gain
      const capitalGainTax = taxableCapitalGain > 0 ? (taxableCapitalGain * taxRate) / 100 : 0;
      
      // Step 5: Calculate final receivable (before CGT minus CGT)
      const totalAmount = receivableBeforeCGT - capitalGainTax;
      
      // Step 6: Net profit/loss (final receivable minus purchase cost)
      const netProfitLoss = totalAmount - totalPurchaseAmount;

      return {
        transactionAmount,
        commissionAmount,
        sebonFee,
        dpCharge,
        totalAmount,
        capitalGainTax,
        netProfitLoss,
        taxRate
      };
    }
  }, [inputs]);

  const handleInputChange = (field: keyof CalculationInputs, value: string | number) => {
    setInputs(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCalculate = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    setInputs({
      transactionType: 'buy',
      investorType: 'individual',
      purchasePrice: 0,
      sellingPrice: 0,
      quantity: 0,
      individualTaxRate: 7.5
    });
    setShowResults(false);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NP', {
      style: 'currency',
      currency: 'NPR',
      minimumFractionDigits: 2
    }).format(amount).replace('NPR', 'Rs.');
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      {/* Input Form */}
      <Card className="shadow-lg border-2">
        <CardHeader className="bg-gradient-to-r from-primary to-primary-glow text-primary-foreground rounded-t-lg">
          <CardTitle className="flex items-center gap-3 text-2xl">
            <Calculator className="h-8 w-8" />
            Share Calculator Input
          </CardTitle>
          <CardDescription className="text-primary-foreground/90">
            Enter your share trading details to calculate profit, tax, and charges
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          {/* Transaction Type Selection */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Transaction Type</Label>
            <div className="flex gap-6">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="transactionType"
                  value="buy"
                  checked={inputs.transactionType === 'buy'}
                  onChange={(e) => handleInputChange('transactionType', e.target.value)}
                  className="w-4 h-4 text-primary"
                />
                <span className="font-medium">Buy Shares</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="transactionType"
                  value="sell"
                  checked={inputs.transactionType === 'sell'}
                  onChange={(e) => handleInputChange('transactionType', e.target.value)}
                  className="w-4 h-4 text-primary"
                />
                <span className="font-medium">Sell Shares</span>
              </label>
            </div>
          </div>

          <Separator />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Investor Type */}
            <div className="space-y-2">
              <Label htmlFor="investorType" className="text-sm font-semibold">Investor Type</Label>
              <Select value={inputs.investorType} onValueChange={(value: 'individual' | 'company') => handleInputChange('investorType', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="individual">Individual</SelectItem>
                  <SelectItem value="company">Company</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Share Price */}
            <div className="space-y-2">
              <Label htmlFor="purchasePrice" className="text-sm font-semibold">
                {inputs.transactionType === 'buy' ? 'Buy Price (Rs.)' : 'Purchase Price (Rs.)'}
              </Label>
              <Input
                id="purchasePrice"
                type="number"
                step="0.01"
                placeholder={inputs.transactionType === 'buy' ? 'Enter buy price per share' : 'Enter purchase price per share'}
                value={inputs.purchasePrice || ''}
                onChange={(e) => handleInputChange('purchasePrice', parseFloat(e.target.value) || 0)}
                className="transition-all focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {/* Selling Price - Only show for selling */}
            {inputs.transactionType === 'sell' && (
              <div className="space-y-2">
                <Label htmlFor="sellingPrice" className="text-sm font-semibold">Selling Price (Rs.)</Label>
                <Input
                  id="sellingPrice"
                  type="number"
                  step="0.01"
                  placeholder="Enter selling price per share"
                  value={inputs.sellingPrice || ''}
                  onChange={(e) => handleInputChange('sellingPrice', parseFloat(e.target.value) || 0)}
                  className="transition-all focus:ring-2 focus:ring-primary/20"
                />
              </div>
            )}

            {/* Quantity */}
            <div className="space-y-2">
              <Label htmlFor="quantity" className="text-sm font-semibold">Quantity of Shares</Label>
              <Input
                id="quantity"
                type="number"
                placeholder="Enter number of shares"
                value={inputs.quantity || ''}
                onChange={(e) => handleInputChange('quantity', parseInt(e.target.value) || 0)}
                className="transition-all focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {/* Individual Tax Rate Selection - Only show for individuals selling */}
            {inputs.transactionType === 'sell' && inputs.investorType === 'individual' && (
              <div className="space-y-2">
                <Label htmlFor="individualTaxRate" className="text-sm font-semibold">Capital Gain Tax Rate</Label>
                <Select value={inputs.individualTaxRate.toString()} onValueChange={(value) => handleInputChange('individualTaxRate', parseFloat(value) as 5 | 7.5)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5% (Long term)</SelectItem>
                    <SelectItem value="7.5">7.5% (Short term)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          <Separator />

          <div className="flex gap-4 justify-center">
            <Button 
              onClick={handleCalculate} 
              size="lg" 
              className="bg-gradient-to-r from-primary to-primary-glow hover:from-primary-glow hover:to-primary transition-all duration-300 px-8"
              disabled={!calculateResults}
            >
              <Calculator className="mr-2 h-5 w-5" />
              Calculate
            </Button>
            <Button 
              onClick={handleReset} 
              variant="outline" 
              size="lg"
              className="px-8"
            >
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {showResults && calculateResults && (
        <Card className="shadow-xl border-2 border-primary/20">
          <CardHeader className="bg-gradient-to-r from-secondary to-muted">
            <CardTitle className="flex items-center gap-3 text-2xl text-foreground">
              {inputs.transactionType === 'buy' ? (
                <Calculator className="h-8 w-8 text-primary" />
              ) : calculateResults.netProfitLoss! >= 0 ? (
                <TrendingUp className="h-8 w-8 text-success" />
              ) : (
                <TrendingDown className="h-8 w-8 text-destructive" />
              )}
              {inputs.transactionType === 'buy' ? 'Purchase' : 'Sale'} Calculation Results
            </CardTitle>
            <CardDescription>
              Detailed breakdown of your share {inputs.transactionType === 'buy' ? 'purchase' : 'trading'} calculation
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Transaction Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Transaction Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Transaction Type:</span>
                    <Badge variant={inputs.transactionType === 'buy' ? 'default' : 'secondary'}>
                      {inputs.transactionType === 'buy' ? 'Buy' : 'Sell'}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Investor Type:</span>
                    <Badge variant={inputs.investorType === 'individual' ? 'default' : 'secondary'}>
                      {inputs.investorType === 'individual' ? 'Individual' : 'Company'}
                    </Badge>
                  </div>
                  {inputs.transactionType === 'sell' && (
                    <div className="flex justify-between">
                      <span className="font-medium">Tax Rate Applied:</span>
                      <Badge variant="outline">{calculateResults.taxRate}%</Badge>
                    </div>
                  )}
                </div>
              </div>

              {/* Financial Breakdown */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Financial Breakdown</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-medium">
                      {inputs.transactionType === 'buy' ? 'Total Purchase Amount:' : 'Total Sale Amount:'}
                    </span>
                    <span className="font-mono">{formatCurrency(calculateResults.transactionAmount)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Commission:</span>
                    <span className="font-mono">{inputs.transactionType === 'buy' ? '+' : '-'}{formatCurrency(calculateResults.commissionAmount)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>SEBON Fee:</span>
                    <span className="font-mono">{inputs.transactionType === 'buy' ? '+' : '-'}{formatCurrency(calculateResults.sebonFee)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>DP Charge:</span>
                    <span className="font-mono">{inputs.transactionType === 'buy' ? '+' : '-'}{formatCurrency(calculateResults.dpCharge)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold">
                    <span>
                      {inputs.transactionType === 'buy' ? 'Total Amount to Pay:' : 'Total Receivable Amount:'}
                    </span>
                    <span className="font-mono">{formatCurrency(calculateResults.totalAmount)}</span>
                  </div>
                  
                  {inputs.transactionType === 'sell' && (
                    <>
                      <div className="flex justify-between">
                        <span>Capital Gain Tax ({calculateResults.taxRate}%):</span>
                        <span className="font-mono text-warning">-{formatCurrency(calculateResults.capitalGainTax!)}</span>
                      </div>
                      <Separator />
                      <div className={`flex justify-between text-xl font-bold ${calculateResults.netProfitLoss! >= 0 ? 'text-success' : 'text-destructive'}`}>
                        <span>Net Profit/Loss:</span>
                        <span className="font-mono">
                          {calculateResults.netProfitLoss! >= 0 ? '+' : ''}{formatCurrency(calculateResults.netProfitLoss!)}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};