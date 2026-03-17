'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { calculateIncomeTax, calculatorTypes } from '@/lib/calculator-engine'
import { formatCurrency } from '@/lib/format-currency'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { ArrowLeft, RotateCcw, Download } from 'lucide-react'
import Link from 'next/link'

const config = calculatorTypes['income-tax']

export default function IncomeTaxCalculator() {
  const [income, setIncome] = useState(500000)
  const [showComparison, setShowComparison] = useState(true)

  const oldRegimeResult = calculateIncomeTax(income, 'old')
  const newRegimeResult = calculateIncomeTax(income, 'new')

  const handleReset = () => {
    setIncome(500000)
  }

  const handleDownload = () => {
    const dataStr = JSON.stringify(
      {
        calculator: config.name,
        income,
        oldRegime: oldRegimeResult,
        newRegime: newRegimeResult,
        generatedAt: new Date().toISOString(),
      },
      null,
      2
    )
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'income-tax-calculation.json'
    link.click()
  }

  const pieData = [
    { name: 'Tax', value: oldRegimeResult.totalTax },
    { name: 'After Tax', value: income - oldRegimeResult.totalTax },
  ]

  const comparisonData = [
    { name: 'Old Regime', tax: oldRegimeResult.totalTax },
    { name: 'New Regime', tax: newRegimeResult.totalTax },
  ]

  return (
    <div>
      {/* Back Button */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/calculators" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold">
            <ArrowLeft size={20} />
            Back to Calculators
          </Link>
        </div>
      </div>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <p className="text-sm font-semibold text-indigo-600 uppercase mb-2">Tax Planning</p>
            <h1 className="text-4xl font-bold text-blue-900 mb-2">{config.name}</h1>
            <p className="text-lg text-gray-600 max-w-2xl">{config.description}</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Panel */}
            <div>
              <Card className="p-8 bg-white rounded-2xl shadow-lg">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Annual Income</label>
                    <div className="space-y-3">
                      <Input
                        type="range"
                        min="0"
                        max="50000000"
                        step="10000"
                        value={income}
                        onChange={(e) => setIncome(parseFloat(e.target.value))}
                        className="w-full h-2 bg-gradient-to-r from-blue-400 to-indigo-600 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex items-center gap-3">
                        <Input
                          type="number"
                          min="0"
                          max="50000000"
                          step="10000"
                          value={income}
                          onChange={(e) => {
                            const newVal = parseFloat(e.target.value)
                            if (!isNaN(newVal)) {
                              setIncome(Math.max(0, Math.min(50000000, newVal)))
                            }
                          }}
                          className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-600"
                        />
                        <span className="text-sm text-gray-600 whitespace-nowrap">₹</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <Button
                      onClick={handleReset}
                      variant="outline"
                      className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-200 hover:border-gray-300"
                    >
                      <RotateCcw size={18} />
                      Reset
                    </Button>
                    <Button onClick={handleDownload} className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white">
                      <Download size={18} />
                      Download
                    </Button>
                  </div>

                  {/* Toggle Comparison */}
                  <div className="pt-4 border-t">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showComparison}
                        onChange={(e) => setShowComparison(e.target.checked)}
                        className="w-4 h-4 rounded"
                      />
                      <span className="text-sm font-medium text-gray-700">Show Old vs New Regime Comparison</span>
                    </label>
                  </div>
                </div>
              </Card>
            </div>

            {/* Output Panel */}
            <div className="space-y-6">
              {/* Current Regime Card */}
              <Card className="p-8 bg-gradient-to-br from-blue-900 to-indigo-900 rounded-2xl shadow-lg text-white">
                <h2 className="text-2xl font-bold mb-6">Current Tax Liability</h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-white/80 text-sm mb-1">Annual Income</p>
                    <p className="text-3xl font-bold">{formatCurrency(income)}</p>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4">
                    <p className="text-white/80 text-sm mb-1">Income Tax (New Regime)</p>
                    <p className="text-4xl font-bold">{formatCurrency(newRegimeResult.totalTax)}</p>
                  </div>
                  <div>
                    <p className="text-white/80 text-sm mb-1">Effective Tax Rate</p>
                    <p className="text-2xl font-bold text-green-300">{newRegimeResult.effectiveRate.toFixed(2)}%</p>
                  </div>
                </div>
              </Card>

              {/* Tax Breakdown */}
              <Card className="p-6 bg-white rounded-2xl shadow-lg">
                <h3 className="text-lg font-bold text-blue-900 mb-4">Tax Breakdown (New Regime)</h3>
                <div className="space-y-3">
                  {newRegimeResult.breakdown.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                      <span className="text-sm text-gray-600">{item.bracket}</span>
                      <span className="font-semibold text-blue-900">{formatCurrency(item.tax)}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          {/* Comparison Section */}
          {showComparison && (
            <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-blue-900 mb-8">Old vs New Regime Comparison</h2>

              {/* Comparison Chart */}
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-lg font-bold text-blue-900 mb-4">Tax Comparison</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={comparisonData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value: any) => formatCurrency(value)} />
                      <Bar dataKey="tax" fill="#1E3A8A" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Old Regime Tax</p>
                    <p className="text-2xl font-bold text-blue-900">{formatCurrency(oldRegimeResult.totalTax)}</p>
                    <p className="text-xs text-gray-500 mt-1">Effective Rate: {oldRegimeResult.effectiveRate.toFixed(2)}%</p>
                  </div>
                  <div className="p-4 bg-indigo-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">New Regime Tax</p>
                    <p className="text-2xl font-bold text-indigo-600">{formatCurrency(newRegimeResult.totalTax)}</p>
                    <p className="text-xs text-gray-500 mt-1">Effective Rate: {newRegimeResult.effectiveRate.toFixed(2)}%</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
                    <p className="text-sm text-gray-600 mb-1">Best Option</p>
                    <p className="text-2xl font-bold text-green-600">
                      {newRegimeResult.totalTax < oldRegimeResult.totalTax ? 'New Regime' : 'Old Regime'}
                    </p>
                    <p className="text-xs text-green-700 mt-1">
                      Save: {formatCurrency(Math.abs(newRegimeResult.totalTax - oldRegimeResult.totalTax))}
                    </p>
                  </div>
                </div>
              </div>

              {/* Detailed Breakdown */}
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-blue-900 mb-4">Old Regime Breakdown</h4>
                  <div className="space-y-2">
                    {oldRegimeResult.breakdown.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-gray-600">{item.bracket}</span>
                        <span className="font-semibold">₹{item.tax.toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 mb-4">New Regime Breakdown</h4>
                  <div className="space-y-2">
                    {newRegimeResult.breakdown.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-gray-600">{item.bracket}</span>
                        <span className="font-semibold">₹{item.tax.toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Disclaimer */}
          <div className="mt-8 bg-amber-50 border-l-4 border-amber-400 p-6 rounded">
            <p className="text-sm text-amber-800">
              <strong>Disclaimer:</strong> These calculations are for informational purposes only. Tax laws change frequently. Please consult a qualified tax professional for accurate tax planning advice.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
