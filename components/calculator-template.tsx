'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts'
import { TrendingUp, RotateCcw, Download, Terminal, Activity, Lock } from 'lucide-react'

interface CalculatorTemplateProps {
  title: string
  description: string
  inputs: Array<{
    name: string
    label: string
    type: 'number' | 'select'
    min?: number
    max?: number
    step?: number
    default?: number
    options?: number[]
  }>
  onCalculate: (values: Record<string, number>) => any
  renderOutput: (result: any) => React.ReactNode
  renderChart?: (result: any) => React.ReactNode
  category?: string
}

function useShuffleNumber(value: number) {
  const [displayValue, setDisplayValue] = useState(value)
  const prevValueRef = useRef(value)

  useEffect(() => {
    if (prevValueRef.current !== value) {
      setDisplayValue(value)
      prevValueRef.current = value
    }
  }, [value])

  return displayValue
}

export function CalculatorTemplate({
  title,
  description,
  inputs,
  onCalculate,
  renderOutput,
  renderChart,
  category,
}: CalculatorTemplateProps) {
  const [values, setValues] = useState<Record<string, number>>(
    inputs.reduce(
      (acc, input) => {
        acc[input.name] = input.default || 0
        return acc
      },
      {} as Record<string, number>
    )
  )

  const result = useMemo(() => {
    try {
      return onCalculate(values)
    } catch (error) {
      console.error('[ASF] Calculator error:', error)
      return null
    }
  }, [values, onCalculate])

  const handleReset = () => {
    const resetValues = inputs.reduce(
      (acc, input) => {
        acc[input.name] = input.default || 0
        return acc
      },
      {} as Record<string, number>
    )
    setValues(resetValues)
  }

  const handleDownload = () => {
    const dataStr = JSON.stringify(
      {
        calculator: title,
        inputs: values,
        results: result,
        generatedAt: new Date().toISOString(),
      },
      null,
      2
    )
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${title.toLowerCase().replace(/\s+/g, '-')}-result.json`
    link.click()
  }

  const formatValue = (val: number, name: string) => {
    if (name.includes('Rate') || name.includes('Return') || name.includes('Inflation') || name.includes('gst')) {
      return `${val}%`
    }
    return `₹ ${val.toLocaleString('en-IN')}`
  }

  return (
    <div className="min-h-screen bg-midnight text-pure pt-20 pb-12 px-4 selection:bg-emerald-900 selection:text-pure">
      <div className="max-w-6xl mx-auto border border-slate-800 bg-[#0B1120] blueprint-hover overflow-hidden">
        
        {/* Terminal Header */}
        <div className="border-b border-slate-800 bg-[#0F172A] p-4 flex items-center justify-between">
           <div className="flex items-center gap-3">
             <Terminal size={18} className="text-emerald-500" />
             <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
               {category && `[${category}] `}ASF Terminal // {title}
             </span>
           </div>
           <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 border border-slate-800 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-400">
               <Activity size={12} className="text-emerald-500 animate-pulse" />
               LIVE
             </div>
             <Lock size={14} className="text-slate-500" />
           </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-px bg-slate-800">
          {/* INPUT TERMINAL */}
          <div className="bg-[#090E17] p-8 lg:p-10">
            <div className="mb-8">
              <span className="font-mono text-emerald-500 text-xs tracking-widest uppercase block mb-2">
                Input Parameters
              </span>
              <h2 className="text-2xl font-display font-bold text-white mb-2">{title}</h2>
              <p className="font-mono text-slate-500 text-sm leading-relaxed">{description}</p>
            </div>

            <div className="space-y-8">
              {inputs.map((input) => (
                <div key={input.name} className="group">
                  <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 flex justify-between mb-3">
                    <span>{input.label}</span>
                    <span className="text-emerald-400 transition-all group-hover:scale-105">
                      {formatValue(values[input.name], input.name)}
                    </span>
                  </label>
                  
                  {input.type === 'number' ? (
                    <div className="space-y-4">
                      <div className="relative h-2 bg-slate-800 overflow-hidden group/slider">
                        <div 
                          className="absolute inset-y-0 left-0 bg-emerald-500 transition-all duration-150"
                          style={{
                            width: `${((values[input.name] - (input.min || 0)) / ((input.max || 100) - (input.min || 0))) * 100}%`
                          }}
                        />
                        <input
                          type="range"
                          min={input.min}
                          max={input.max}
                          step={input.step}
                          value={values[input.name]}
                          onChange={(e) => setValues({ ...values, [input.name]: parseFloat(e.target.value) })}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-slate-500 text-sm">
                            {input.name.includes('Rate') || input.name.includes('Return') || input.name.includes('Inflation') || input.name.includes('gst') ? '%' : '₹'}
                          </span>
                          <Input
                            type="number"
                            min={input.min}
                            max={input.max}
                            step={input.step}
                            value={values[input.name]}
                            onChange={(e) => {
                              const newVal = parseFloat(e.target.value)
                              if (!isNaN(newVal)) {
                                setValues({ ...values, [input.name]: Math.max(input.min || 0, Math.min(input.max || Infinity, newVal)) })
                              }
                            }}
                            className="input-solid rounded-none pl-8 bg-slate-900 border-slate-700 text-white font-mono text-lg h-12"
                          />
                        </div>
                        <div className="font-mono text-xs text-slate-500 whitespace-nowrap">
                          [{input.min || 0} — {input.max || 100}]
                        </div>
                      </div>
                    </div>
                  ) : (
                    <select
                      value={values[input.name]}
                      onChange={(e) => setValues({ ...values, [input.name]: parseFloat(e.target.value) })}
                      className="w-full bg-slate-900 border border-slate-700 text-white font-mono px-4 py-3 h-12 rounded-none focus:border-emerald-500 focus:outline-none transition-colors"
                    >
                      {input.options?.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}%
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              ))}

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
          <div className="bg-[#0B1525] p-8 lg:p-10 flex flex-col">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-mono text-emerald-500 text-xs tracking-widest uppercase block">
                Computation Output
              </span>
              <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                PROCESSED
              </div>
            </div>

            {result ? (
              <>
                <div className="flex-1">
                  {renderOutput(result)}
                </div>

                {renderChart && (
                  <div className="mt-8 pt-6 border-t border-slate-800">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                        Visualization
                      </span>
                    </div>
                    {renderChart(result)}
                  </div>
                )}
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 border border-slate-700 flex items-center justify-center mx-auto mb-4">
                    <TrendingUp size={24} className="text-slate-600" />
                  </div>
                  <p className="font-mono text-slate-500 text-sm">
                    Adjust inputs to compute projection
                  </p>
                  <p className="font-mono text-[10px] text-slate-600 mt-2">
                    Results appear here in real-time
                  </p>
                </div>
              </div>
            )}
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
  )
}