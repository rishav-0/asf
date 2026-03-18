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

// Investment Return Calculator
export function calculateReturn(principal: number, currentValue: number, years: number): CalculatorOutput {
  if (principal <= 0 || currentValue <= 0) {
    throw new Error('Invalid inputs for return calculation')
  }

  const returns = currentValue - principal
  const returnPercent = ((returns / principal) / years) * 100
  const annualizedReturn = Math.pow(currentValue / principal, 1 / years) - 1

  return {
    invested: Math.round(principal),
    returns: Math.round(returns),
    totalValue: Math.round(currentValue),
    breakdown: {
      totalReturn: `${returnPercent.toFixed(2)}%`,
      annualizedReturn: `${(annualizedReturn * 100).toFixed(2)}%`,
      years,
    },
  }
}

// Tax Saver (80C) Calculator
export function calculateTaxSaver(investment: number, annualRate: number, years: number): CalculatorOutput {
  if (investment <= 0 || years <= 0) {
    throw new Error('Invalid inputs for tax saver calculation')
  }

  const rate = annualRate / 100
  const futureValue = investment * years * (1 + rate) // Simplified
  const invested = investment * years

  return {
    invested: Math.round(invested),
    returns: Math.round(futureValue - invested),
    totalValue: Math.round(futureValue),
    breakdown: {
      annualInvestment: investment,
      taxSaving: Math.min(investment, 150000),
      annualRate: `${annualRate}%`,
    },
  }
}

// Age-wise Savings Calculator
export function calculateAgeSavings(
  currentAge: number,
  retirementAge: number,
  currentSavings: number,
  monthlyContribution: number,
  expectedReturn: number
): CalculatorOutput {
  if (currentAge >= retirementAge) {
    throw new Error('Retirement age must be greater than current age')
  }

  const yearsToRetirement = retirementAge - currentAge
  const monthlyRate = expectedReturn / 100 / 12
  const months = yearsToRetirement * 12

  const futureValue = currentSavings * Math.pow(1 + monthlyRate, months) +
    monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate)
  
  const invested = currentSavings + (monthlyContribution * months)

  return {
    invested: Math.round(invested),
    returns: Math.round(futureValue - invested),
    totalValue: Math.round(futureValue),
    breakdown: {
      currentAge,
      retirementAge,
      yearsToRetirement,
      monthlyContribution,
    },
  }
}

// Income Tax Calculator (New Regime 2025-26)
export function calculateIncomeTax(
  income: number,
  regime: 'old' | 'new' = 'new'
): {
  totalTax: number
  effectiveRate: number
  breakdown: { bracket: string; tax: number; rate: number }[]
  regime: string
  cess: number
  rebate: number
} {
  if (income < 0) {
    throw new Error('Income cannot be negative')
  }

  const standardDeduction = 75000
  const taxableIncome = Math.max(0, income - standardDeduction)
  let rebate = 0

  // New Regime 2025-26 slabs
  const newSlabs = [
    { min: 0, max: 400000, rate: 0 },
    { min: 400000, max: 800000, rate: 0.05 },
    { min: 800000, max: 1200000, rate: 0.10 },
    { min: 1200000, max: 1600000, rate: 0.15 },
    { min: 1600000, max: 2000000, rate: 0.20 },
    { min: 2000000, max: 2400000, rate: 0.25 },
    { min: 2400000, max: Infinity, rate: 0.30 },
  ]

  // Old Regime slabs
  const oldSlabs = [
    { min: 0, max: 250000, rate: 0 },
    { min: 250000, max: 500000, rate: 0.05 },
    { min: 500000, max: 1000000, rate: 0.20 },
    { min: 1000000, max: Infinity, rate: 0.30 },
  ]

  const slabs = regime === 'new' ? newSlabs : oldSlabs

  let tax = 0
  const breakdown: { bracket: string; tax: number; rate: number }[] = []

  for (const slab of slabs) {
    if (taxableIncome > slab.min) {
      const slabIncome = Math.min(taxableIncome, slab.max) - slab.min
      const slabTax = slabIncome * slab.rate
      if (slabTax > 0) {
        breakdown.push({
          bracket: `₹${slab.min.toLocaleString()} - ₹${slab.max === Infinity ? '∞' : slab.max.toLocaleString()}`,
          tax: Math.round(slabTax),
          rate: slab.rate * 100,
        })
      }
      tax += slabTax
    }
  }

  // Rebate under 87A for New Regime (income up to 7L)
  if (regime === 'new' && taxableIncome <= 400000) {
    rebate = tax
  }

  const netTax = tax - rebate
  const cess = Math.max(0, netTax) * 0.04
  const totalTax = netTax + cess

  return {
    totalTax: Math.round(totalTax),
    effectiveRate: income > 0 ? ((totalTax / income) * 100) : 0,
    breakdown,
    regime: regime === 'new' ? 'New Regime 2025-26' : 'Old Regime',
    cess: Math.round(cess),
    rebate: Math.round(rebate),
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
    description: 'Calculate returns on monthly Systematic Investment Plans with compound interest',
    category: 'Investment',
    inputs: [
      { name: 'monthlyAmount', label: 'Monthly Investment', type: 'number', min: 100, max: 100000, step: 100, default: 5000 },
      { name: 'annualRate', label: 'Annual Return %', type: 'number', min: 1, max: 30, step: 0.5, default: 12 },
      { name: 'years', label: 'Investment Period (Years)', type: 'number', min: 1, max: 50, step: 1, default: 10 },
    ],
  },
  lumpsum: {
    name: 'Lumpsum Calculator',
    description: 'Calculate returns on one-time lump sum investments',
    category: 'Investment',
    inputs: [
      { name: 'principal', label: 'Investment Amount', type: 'number', min: 1000, max: 10000000, step: 1000, default: 100000 },
      { name: 'annualRate', label: 'Annual Return %', type: 'number', min: 1, max: 30, step: 0.5, default: 12 },
      { name: 'years', label: 'Investment Period (Years)', type: 'number', min: 1, max: 50, step: 1, default: 10 },
    ],
  },
  'return': {
    name: 'Investment Return',
    description: 'Calculate annualized return rate on your investments',
    category: 'Investment',
    inputs: [
      { name: 'principal', label: 'Initial Investment', type: 'number', min: 1000, max: 100000000, step: 1000, default: 100000 },
      { name: 'currentValue', label: 'Current Value', type: 'number', min: 1000, max: 100000000, step: 1000, default: 150000 },
      { name: 'years', label: 'Investment Period (Years)', type: 'number', min: 1, max: 50, step: 1, default: 5 },
    ],
  },
  'income-tax': {
    name: 'Income Tax (New 2025-26)',
    description: 'Estimate tax liability under new tax regime with updated slabs',
    category: 'Tax',
    inputs: [
      { name: 'income', label: 'Annual Income', type: 'number', min: 0, max: 100000000, step: 10000, default: 800000 },
    ],
  },
  gst: {
    name: 'GST Calculator',
    description: 'Calculate GST on products and services at various rates',
    category: 'Tax',
    inputs: [
      { name: 'amount', label: 'Base Amount', type: 'number', min: 0, max: 10000000, step: 100, default: 10000 },
      { name: 'gstRate', label: 'GST Rate %', type: 'select', min: 0, max: 28, step: 1, default: 18, options: [0, 5, 12, 18, 28] },
    ],
  },
  'tax-saver': {
    name: 'Tax Saver (80C)',
    description: 'Calculate returns on tax-saving investments under Section 80C',
    category: 'Tax',
    inputs: [
      { name: 'investment', label: 'Annual Investment', type: 'number', min: 0, max: 150000, step: 5000, default: 150000 },
      { name: 'annualRate', label: 'Expected Return %', type: 'number', min: 1, max: 15, step: 0.5, default: 8 },
      { name: 'years', label: 'Investment Period (Years)', type: 'number', min: 1, max: 15, step: 1, default: 5 },
    ],
  },
  retirement: {
    name: 'Retirement Planning',
    description: 'Calculate how much corpus you need for a comfortable retirement',
    category: 'Retirement',
    inputs: [
      { name: 'currentAge', label: 'Current Age', type: 'number', min: 18, max: 70, step: 1, default: 30 },
      { name: 'retirementAge', label: 'Retirement Age', type: 'number', min: 40, max: 80, step: 1, default: 60 },
      { name: 'monthlyExpense', label: 'Current Monthly Expense', type: 'number', min: 5000, max: 1000000, step: 1000, default: 50000 },
      { name: 'inflationRate', label: 'Inflation %', type: 'number', min: 1, max: 15, step: 0.5, default: 6 },
      { name: 'investmentReturn', label: 'Expected Return %', type: 'number', min: 1, max: 20, step: 0.5, default: 10 },
    ],
  },
  pension: {
    name: 'Pension Calculator',
    description: 'Calculate monthly pension from your retirement corpus',
    category: 'Retirement',
    inputs: [
      { name: 'corpus', label: 'Retirement Corpus', type: 'number', min: 100000, max: 100000000, step: 100000, default: 10000000 },
      { name: 'expectedReturn', label: 'Expected Annual Return %', type: 'number', min: 1, max: 15, step: 0.5, default: 8 },
      { name: 'years', label: 'Pension Duration (Years)', type: 'number', min: 10, max: 40, step: 1, default: 25 },
    ],
  },
  'age-savings': {
    name: 'Age-wise Savings',
    description: 'Plan your savings strategy based on your age and retirement goals',
    category: 'Retirement',
    inputs: [
      { name: 'currentAge', label: 'Current Age', type: 'number', min: 18, max: 70, step: 1, default: 30 },
      { name: 'retirementAge', label: 'Retirement Age', type: 'number', min: 40, max: 80, step: 1, default: 60 },
      { name: 'currentSavings', label: 'Current Savings', type: 'number', min: 0, max: 100000000, step: 10000, default: 500000 },
      { name: 'monthlyContribution', label: 'Monthly Contribution', type: 'number', min: 100, max: 1000000, step: 1000, default: 25000 },
      { name: 'expectedReturn', label: 'Expected Return %', type: 'number', min: 1, max: 20, step: 0.5, default: 12 },
    ],
  },
}

export type CalculatorType = keyof typeof calculatorTypes
