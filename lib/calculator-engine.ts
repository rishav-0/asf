// Unified Calculator Engine for Assam School of Finance
// Handles all financial calculations with proper formulas and validation

export interface CalculatorInput {
  [key: string]: number | string
}

export interface CalculatorInputConfig {
  name: string
  label: string
  type: 'number' | 'select'
  min?: number
  max?: number
  step?: number
  default?: number
  options?: number[]
}

export interface CalculatorOutput {
  invested: number
  returns: number
  totalValue: number
  breakdown?: {
    [key: string]: number | string
  }
  currency?: string
}

// SIP Calculator: FV = P × (((1 + i)^n - 1) / i) × (1 + i)
export function calculateSIP(monthlyAmount: number, annualRate: number, years: number): CalculatorOutput {
  if (monthlyAmount <= 0 || annualRate < 0 || years <= 0) {
    throw new Error('Invalid inputs for SIP calculation')
  }

  const monthlyRate = annualRate / 100 / 12
  const months = years * 12

  // FV = P × (((1 + i)^n - 1) / i) × (1 + i)
  const futureValue =
    monthlyAmount * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate))

  const invested = monthlyAmount * months
  const returns = futureValue - invested

  return {
    invested: Math.round(invested),
    returns: Math.round(returns),
    totalValue: Math.round(futureValue),
    breakdown: {
      monthlyAmount,
      annualRate: `${annualRate}%`,
      duration: `${years} years`,
      months,
    },
  }
}

// Lumpsum Calculator: FV = P × (1 + r)^n
export function calculateLumpsum(principal: number, annualRate: number, years: number): CalculatorOutput {
  if (principal <= 0 || annualRate < 0 || years <= 0) {
    throw new Error('Invalid inputs for Lumpsum calculation')
  }

  const rate = annualRate / 100
  const futureValue = principal * Math.pow(1 + rate, years)
  const returns = futureValue - principal

  return {
    invested: Math.round(principal),
    returns: Math.round(returns),
    totalValue: Math.round(futureValue),
    breakdown: {
      principal,
      annualRate: `${annualRate}%`,
      duration: `${years} years`,
    },
  }
}

// Income Tax Calculator (Old Regime - FY 2024-25)
export function calculateIncomeTax(
  income: number,
  regime: 'old' | 'new' = 'old'
): {
  totalTax: number
  effectiveRate: number
  breakdown: { bracket: string; tax: number }[]
  regime: string
} {
  if (income < 0) {
    throw new Error('Income cannot be negative')
  }

  // Standard Deduction
  const standardDeduction = income <= 5000000 ? 50000 : 0
  const taxableIncome = Math.max(0, income - standardDeduction)

  if (regime === 'old') {
    const slabs = [
      { min: 0, max: 250000, rate: 0 },
      { min: 250000, max: 500000, rate: 0.05 },
      { min: 500000, max: 1000000, rate: 0.2 },
      { min: 1000000, max: Infinity, rate: 0.3 },
    ]

    let tax = 0
    const breakdown = []

    for (const slab of slabs) {
      if (taxableIncome > slab.min) {
        const slabIncome = Math.min(taxableIncome, slab.max) - slab.min
        const slabTax = slabIncome * slab.rate
        if (slabTax > 0) {
          breakdown.push({
            bracket: `₹${slab.min.toLocaleString()} - ₹${slab.max === Infinity ? '∞' : slab.max.toLocaleString()}`,
            tax: Math.round(slabTax),
          })
        }
        tax += slabTax
      }
    }

    // Cess 4%
    const cess = tax * 0.04
    const totalTax = tax + cess

    return {
      totalTax: Math.round(totalTax),
      effectiveRate: income > 0 ? ((totalTax / income) * 100) : 0,
      breakdown,
      regime: 'Old Regime',
    }
  }

  // New Regime (simplified)
  const newSlabs = [
    { min: 0, max: 300000, rate: 0 },
    { min: 300000, max: 600000, rate: 0.05 },
    { min: 600000, max: 900000, rate: 0.1 },
    { min: 900000, max: 1200000, rate: 0.15 },
    { min: 1200000, max: 1500000, rate: 0.2 },
    { min: 1500000, max: Infinity, rate: 0.3 },
  ]

  let tax = 0
  const breakdown = []

  for (const slab of newSlabs) {
    if (taxableIncome > slab.min) {
      const slabIncome = Math.min(taxableIncome, slab.max) - slab.min
      const slabTax = slabIncome * slab.rate
      if (slabTax > 0) {
        breakdown.push({
          bracket: `₹${slab.min.toLocaleString()} - ₹${slab.max === Infinity ? '∞' : slab.max.toLocaleString()}`,
          tax: Math.round(slabTax),
        })
      }
      tax += slabTax
    }
  }

  const cess = tax * 0.04
  const totalTax = tax + cess

  return {
    totalTax: Math.round(totalTax),
    effectiveRate: income > 0 ? ((totalTax / income) * 100) : 0,
    breakdown,
    regime: 'New Regime',
  }
}

// GST Calculator
export function calculateGST(
  amount: number,
  gstRate: number
): {
  baseAmount: number
  gstAmount: number
  totalAmount: number
  gstRate: string
} {
  if (amount < 0 || gstRate < 0) {
    throw new Error('Invalid inputs for GST calculation')
  }

  const gstAmount = (amount * gstRate) / 100
  const totalAmount = amount + gstAmount

  return {
    baseAmount: Math.round(amount * 100) / 100,
    gstAmount: Math.round(gstAmount * 100) / 100,
    totalAmount: Math.round(totalAmount * 100) / 100,
    gstRate: `${gstRate}%`,
  }
}

// Retirement Calculator: How much you need at retirement
export function calculateRetirement(
  currentAge: number,
  retirementAge: number,
  monthlyExpense: number,
  inflationRate: number,
  investmentReturn: number
): {
  yearsToRetirement: number
  monthlyExpenseAtRetirement: number
  corpusNeeded: number
  monthlyExpenseNow: number
} {
  if (currentAge >= retirementAge || monthlyExpense <= 0) {
    throw new Error('Invalid inputs for retirement calculation')
  }

  const yearsToRetirement = retirementAge - currentAge
  const inflationMultiplier = Math.pow(1 + inflationRate / 100, yearsToRetirement)
  const monthlyExpenseAtRetirement = monthlyExpense * inflationMultiplier

  // Assuming 25 year post retirement life with investment returns
  const postRetirementYears = 25
  const monthlyReturn = investmentReturn / 100 / 12
  const postRetirementMonths = postRetirementYears * 12

  // PV = PMT × (((1 + i)^n - 1) / (i × (1 + i)^n))
  const corpusNeeded =
    monthlyExpenseAtRetirement *
    (((Math.pow(1 + monthlyReturn, postRetirementMonths) - 1) /
      (monthlyReturn * Math.pow(1 + monthlyReturn, postRetirementMonths))) as any)

  return {
    yearsToRetirement,
    monthlyExpenseAtRetirement: Math.round(monthlyExpenseAtRetirement),
    corpusNeeded: Math.round(corpusNeeded),
    monthlyExpenseNow: Math.round(monthlyExpense),
  }
}

// Pension Calculator: How much monthly pension from corpus
export function calculatePension(
  corpus: number,
  expectedReturn: number
): {
  monthlyPension: number
  annualPension: number
  corpusUtilization: number
} {
  if (corpus <= 0 || expectedReturn < 0) {
    throw new Error('Invalid inputs for pension calculation')
  }

  const monthlyReturn = expectedReturn / 100 / 12

  // PMT = PV × (i × (1 + i)^n) / ((1 + i)^n - 1)
  // Using 25 years (300 months) as retirement span
  const months = 25 * 12
  const monthlyPension =
    (corpus * (monthlyReturn * Math.pow(1 + monthlyReturn, months))) /
    (Math.pow(1 + monthlyReturn, months) - 1)

  return {
    monthlyPension: Math.round(monthlyPension),
    annualPension: Math.round(monthlyPension * 12),
    corpusUtilization: corpus,
  }
}

export const calculatorTypes: Record<string, { name: string; description: string; category: string; inputs: CalculatorInputConfig[] }> = {
  sip: {
    name: 'SIP Calculator',
    description: 'Calculate returns on monthly Systematic Investment Plans',
    category: 'Investment',
    inputs: [
      { name: 'monthlyAmount', label: 'Monthly Investment', type: 'number', min: 100, max: 100000, step: 100, default: 5000 },
      { name: 'annualRate', label: 'Annual Return %', type: 'number', min: 0, max: 50, step: 0.5, default: 12 },
      { name: 'years', label: 'Investment Period (Years)', type: 'number', min: 1, max: 50, step: 1, default: 10 },
    ],
  },
  lumpsum: {
    name: 'Lumpsum Calculator',
    description: 'Calculate returns on one-time investments',
    category: 'Investment',
    inputs: [
      { name: 'principal', label: 'Investment Amount', type: 'number', min: 1000, max: 10000000, step: 1000, default: 100000 },
      { name: 'annualRate', label: 'Annual Return %', type: 'number', min: 0, max: 50, step: 0.5, default: 12 },
      { name: 'years', label: 'Investment Period (Years)', type: 'number', min: 1, max: 50, step: 1, default: 10 },
    ],
  },
  'income-tax': {
    name: 'Income Tax Planner',
    description: 'Estimate tax liability and compare old vs new regime',
    category: 'Tax',
    inputs: [
      { name: 'income', label: 'Annual Income', type: 'number', min: 0, max: 50000000, step: 10000, default: 500000 },
    ],
  },
  gst: {
    name: 'GST Calculator',
    description: 'Calculate GST on products and services',
    category: 'Tax',
    inputs: [
      { name: 'amount', label: 'Base Amount', type: 'number', min: 0, max: 10000000, step: 100, default: 10000 },
      { name: 'gstRate', label: 'GST Rate %', type: 'select', min: 0, max: 28, step: 1, default: 18, options: [0, 5, 12, 18, 28] },
    ],
  },
  retirement: {
    name: 'Retirement Planning',
    description: 'Calculate how much corpus you need for retirement',
    category: 'Retirement',
    inputs: [
      { name: 'currentAge', label: 'Current Age', type: 'number', min: 18, max: 70, step: 1, default: 35 },
      { name: 'retirementAge', label: 'Retirement Age', type: 'number', min: 40, max: 80, step: 1, default: 60 },
      { name: 'monthlyExpense', label: 'Current Monthly Expense', type: 'number', min: 5000, max: 1000000, step: 1000, default: 50000 },
      { name: 'inflationRate', label: 'Inflation %', type: 'number', min: 0, max: 10, step: 0.5, default: 5 },
      { name: 'investmentReturn', label: 'Expected Return %', type: 'number', min: 0, max: 30, step: 0.5, default: 10 },
    ],
  },
  pension: {
    name: 'Pension Calculator',
    description: 'Calculate monthly pension from retirement corpus',
    category: 'Retirement',
    inputs: [
      { name: 'corpus', label: 'Retirement Corpus', type: 'number', min: 100000, max: 50000000, step: 100000, default: 5000000 },
      { name: 'expectedReturn', label: 'Expected Annual Return %', type: 'number', min: 0, max: 15, step: 0.5, default: 8 },
    ],
  },
}

export type CalculatorType = keyof typeof calculatorTypes
