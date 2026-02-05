export interface InsuranceSpendInput {
  monthlyPremiums: string;
  deductibleLevel: string;
  expectedClaims: string;
  coverageType: string;
}

export interface InsuranceSpendResult {
  annualSpendLow: number;
  annualSpendHigh: number;
  premiumTotalLow: number;
  premiumTotalHigh: number;
  outOfPocketLow: number;
  outOfPocketHigh: number;
  breakdown: { label: string; valueLow: string; valueHigh: string }[];
}

const PREMIUMS: Record<string, [number, number]> = {
  'low': [150, 300],
  'moderate': [300, 550],
  'average': [500, 800],
  'high': [800, 1200],
  'very-high': [1200, 2000],
};

const DEDUCTIBLE: Record<string, [number, number]> = {
  'low': [250, 500],
  'moderate': [500, 1500],
  'high': [1500, 3000],
  'very-high': [3000, 7000],
};

const CLAIMS: Record<string, [number, number]> = {
  'none': [0, 0],
  'minor': [200, 800],
  'moderate': [800, 2500],
  'significant': [2500, 6000],
  'major': [6000, 15000],
};

const COVERAGE_MULT: Record<string, [number, number]> = {
  'basic': [0.8, 0.9],
  'standard': [1.0, 1.1],
  'comprehensive': [1.2, 1.4],
  'premium': [1.4, 1.7],
};

function fmt(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

export function calculateInsuranceSpend(input: InsuranceSpendInput): InsuranceSpendResult {
  const premium = PREMIUMS[input.monthlyPremiums] ?? PREMIUMS['average']!;
  const deductible = DEDUCTIBLE[input.deductibleLevel] ?? DEDUCTIBLE['moderate']!;
  const claims = CLAIMS[input.expectedClaims] ?? CLAIMS['none']!;
  const coverage = COVERAGE_MULT[input.coverageType] ?? COVERAGE_MULT['standard']!;

  const premiumTotalLow = Math.round(premium[0] * 12 * coverage[0]);
  const premiumTotalHigh = Math.round(premium[1] * 12 * coverage[1]);

  const outOfPocketLow = Math.min(deductible[0], claims[0]) + Math.round(Math.max(0, claims[0] - deductible[0]) * 0.2);
  const outOfPocketHigh = Math.min(deductible[1], claims[1]) + Math.round(Math.max(0, claims[1] - deductible[1]) * 0.3);

  const annualSpendLow = premiumTotalLow + outOfPocketLow;
  const annualSpendHigh = premiumTotalHigh + outOfPocketHigh;

  const breakdown: InsuranceSpendResult['breakdown'] = [
    { label: 'Annual Premiums', valueLow: fmt(premiumTotalLow), valueHigh: fmt(premiumTotalHigh) },
    { label: 'Deductible Range', valueLow: fmt(deductible[0]), valueHigh: fmt(deductible[1]) },
    { label: 'Expected Claims', valueLow: fmt(claims[0]), valueHigh: fmt(claims[1]) },
    { label: 'Out-of-Pocket Costs', valueLow: fmt(outOfPocketLow), valueHigh: fmt(outOfPocketHigh) },
    { label: 'Total Annual Spend', valueLow: fmt(annualSpendLow), valueHigh: fmt(annualSpendHigh) },
  ];

  return { annualSpendLow, annualSpendHigh, premiumTotalLow, premiumTotalHigh, outOfPocketLow, outOfPocketHigh, breakdown };
}
