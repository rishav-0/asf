'use client'

import { useState } from 'react'
import { calculateIncomeTax, calculatorTypes } from '@/lib/calculator-engine'
import { formatCurrency } from '@/lib/format-currency'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { ArrowLeft, RotateCcw, Download, Terminal, Activity } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const config = calculatorTypes['income-tax']
const COLORS = ['#10B981', '#64748B', '#F59E0B']

export default function IncomeTaxCalculator() {
  const [income, setIncome] = useState(800000)
  const [showComparison, setShowComparison] = useState(true)

  const newRegimeResult = calculateIncomeTax(income, 'new')
  const oldRegimeResult = calculateIncomeTax(income, 'old')

  const handleReset = () => {
    setIncome(800000)
  }

  const handleDownload = () => {
    const dataStr = JSON.stringify(
      {
        calculator: config.name,
        income,
        newRegime: newRegimeResult,
        oldRegime: oldRegimeResult,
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

  const comparisonData = [
    { name: 'New Regime', tax: newRegimeResult.totalTax, fill: '#10B981' },
    { name: 'Old Regime', tax: oldRegimeResult.totalTax, fill: '#64748B' },
  ]

  const pieData = [
    { name: 'Tax', value: newRegimeResult.totalTax },
    { name: 'After Tax', value: income - newRegimeResult.totalTax },
  ]

  return (
    <div>
      <div className="bg-midnight border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link href="/calculators" className="inline-flex items-center gap-2 text-slate-400 hover:text-emerald-500 font-mono text-sm transition-colors">
            <ArrowLeft size={18} />
            Back to Calculators
          </Link>
        </div>
      </div>

      <div className="min-h-screen bg-midnight text-pure pt-4 pb-12 px-4 selection:bg-emerald-900 selection:text-pure">
        <div className="max-w-6xl mx-auto border border-slate-800 bg-[#0B1120] blueprint-hover overflow-hidden">
          
          {/* Terminal Header */}
          <div className="border-b border-slate-800 bg-[#0F172A] p-4 flex items-center justify-between">
             <div className="flex items-center gap-3">
               <Terminal size={18} className="text-emerald-500" />
               <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
                 [Tax] ASF Terminal // Income Tax 2025-26
               </span>
             </div>
             <div className="flex items-center gap-4">
               <div className="flex items-center gap-2 border border-slate-800 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-400">
                 <Activity size={12} className="text-emerald-500 animate-pulse" />
                 NEW REGIME
               </div>
             </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-px bg-slate-800">
            {/* INPUT TERMINAL */}
            <div className="bg-[#090E17] p-8 lg:p-10">
              <div className="mb-8">
                <span className="font-mono text-emerald-500 text-xs tracking-widest uppercase block mb-2">
                  Input Parameters
                </span>
                <h2 className="text-2xl font-display font-bold text-white mb-2">{config.name}</h2>
                <p className="font-mono text-slate-500 text-sm leading-relaxed">{config.description}</p>
              </div>

              <div className="space-y-8">
                <div className="group">
                  <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 flex justify-between mb-3">
                    <span>Annual Income</span>
                    <span className="text-emerald-400 transition-all group-hover:scale-105">
                      ₹ {income.toLocaleString('en-IN')}
                    </span>
                  </label>
                  
                  <div className="space-y-4">
                    <div className="relative h-2 bg-slate-800 overflow-hidden group/slider">
                      <div 
                        className="absolute inset-y-0 left-0 bg-emerald-500 transition-all duration-150"
                        style={{
                          width: `${(income / 50000000) * 100}%`
                        }}
                      />
                      <input
                        type="range"
                        min={0}
                        max={50000000}
                        step={10000}
                        value={income}
                        onChange={(e) => setIncome(parseFloat(e.target.value))}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-slate-500 text-sm">₹</span>
                        <Input
                          type="number"
                          min={0}
                          max={50000000}
                          step={10000}
                          value={income}
                          onChange={(e) => {
                            const newVal = parseFloat(e.target.value)
                            if (!isNaN(newVal)) {
                              setIncome(Math.max(0, Math.min(50000000, newVal)))
                            }
                          }}
                          className="input-solid rounded-none pl-8 bg-slate-900 border-slate-700 text-white font-mono text-lg h-12"
                        />
                      </div>
                      <div className="font-mono text-xs text-slate-500 whitespace-nowrap">
                        [0 — 5 Cr]
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showComparison}
                      onChange={(e) => setShowComparison(e.target.checked)}
                      className="w-4 h-4 rounded-none border-slate-700 bg-slate-900 text-emerald-500 focus:ring-emerald-500"
                    />
                    <span className="font-mono text-xs text-slate-400">Compare Old vs New</span>
                  </label>
                </div>

                <div className="flex gap-3 pt-6 border-t border-slate-800">
                  <Button
                    onClick={handleReset}
                    variant="outline"
                    className="flex-1 flex items-center justify-center gap-2 border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white rounded-none font-mono text-sm"
                  >
                    <RotateCcw size={14} />
                    Reset
                  </Button>
                  <Button 
                    onClick={handleDownload} 
                    className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 text-white hover:bg-emerald-500 rounded-none font-mono text-sm"
                  >
                    <Download size={14} />
                    Export
                  </Button>
                </div>
              </div>
            </div>

            {/* OUTPUT TERMINAL */}
            <div className="bg-[#0B1525] p-8 lg:p-10">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono text-emerald-500 text-xs tracking-widest uppercase block">
                  Computation Output
                </span>
                <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  PROCESSED
                </div>
              </div>

              <div className="space-y-6">
                {/* New Regime Result */}
                <div className="bg-slate-900/50 border border-emerald-500/30 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs text-emerald-500 uppercase tracking-widest">New Regime 2025-26</span>
                    <span className="font-mono text-xs text-emerald-500 uppercase tracking-widest">Recommended</span>
                  </div>
                  <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Total Tax Liability</p>
                  <p className="font-mono text-4xl text-emerald-500 font-bold mb-4">{formatCurrency(newRegimeResult.totalTax)}</p>
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800">
                    <div>
                      <p className="font-mono text-[10px] text-slate-500">Tax</p>
                      <p className="font-mono text-sm text-white">{formatCurrency(newRegimeResult.totalTax - newRegimeResult.cess)}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] text-slate-500">Cess 4%</p>
                      <p className="font-mono text-sm text-white">{formatCurrency(newRegimeResult.cess)}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] text-slate-500">Effective</p>
                      <p className="font-mono text-sm text-emerald-500">{newRegimeResult.effectiveRate.toFixed(2)}%</p>
                    </div>
                  </div>
                </div>

                {/* Comparison Chart */}
                {showComparison && (
                  <div className="space-y-4">
                    <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">Regime Comparison</p>
                    
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={comparisonData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                        <XAxis type="number" stroke="#64748B" fontSize={12} fontFamily="Geist Mono" tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
                        <YAxis type="category" dataKey="name" stroke="#64748B" fontSize={12} fontFamily="Geist Mono" width={100} />
                        <Tooltip
                          contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: 0, fontFamily: 'Geist Mono' }}
                          formatter={(value: any) => formatCurrency(value)}
                        />
                        <Bar dataKey="tax" name="Tax Liability" radius={0}>
                          {comparisonData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>

                    <div className="bg-slate-900/50 p-4 border border-slate-800">
                      <p className="font-mono text-[10px] text-emerald-500 uppercase tracking-widest mb-2">Savings with New Regime</p>
                      <p className="font-mono text-2xl text-emerald-500 font-bold">
                        {formatCurrency(Math.max(0, oldRegimeResult.totalTax - newRegimeResult.totalTax))}
                      </p>
                    </div>
                  </div>
                )}

                {/* Tax Breakdown */}
                <div className="bg-slate-900/50 p-4 border border-slate-800">
                  <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-4">Tax Slab Breakdown</p>
                  <div className="space-y-2">
                    {newRegimeResult.breakdown.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center py-2 border-b border-slate-800 last:border-0">
                        <span className="font-mono text-xs text-slate-400">{item.bracket} @ {item.rate}%</span>
                        <span className="font-mono text-sm text-white">{formatCurrency(item.tax)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Status Bar */}
          <div className="border-t border-slate-800 bg-[#0F172A] p-3 flex items-center justify-between font-mono text-[10px] text-slate-500">
            <div className="flex items-center gap-4">
              <span>ASF CALCULATOR v2.0</span>
              <span className="w-px h-3 bg-slate-700" />
              <span>Assam School of Finance</span>
            </div>
            <div className="flex items-center gap-4">
              <span>{new Date().toLocaleDateString('en-IN')}</span>
              <span className="w-px h-3 bg-slate-700" />
              <span className="text-emerald-500">SYSTEM READY</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
