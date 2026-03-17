'use client'

import { useState, useMemo } from 'react'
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
} from 'recharts'
import { TrendingUp, RotateCcw, Download } from 'lucide-react'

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
      console.error('[v0] Calculator error:', error)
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

  return (
    <div className="min-h-screen bg-pure py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          {category && (
            <div className="inline-flex items-center gap-2 border border-border px-3 py-1.5 mb-4">
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{category}</span>
            </div>
          )}
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-midnight mb-3">{title}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">{description}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-px bg-border">
          <div>
            <Card className="bg-pure border-0 p-8">
              <div className="space-y-8">
                {inputs.map((input) => (
                  <div key={input.name}>
                    <label className="block text-sm font-medium text-midnight mb-3">
                      {input.label}
                    </label>
                    {input.type === 'number' ? (
                      <div className="space-y-3">
                        <input
                          type="range"
                          min={input.min}
                          max={input.max}
                          step={input.step}
                          value={values[input.name]}
                          onChange={(e) => setValues({ ...values, [input.name]: parseFloat(e.target.value) })}
                          className="w-full"
                        />
                        <div className="flex items-center gap-3">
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
                            className="input-solid rounded-none flex-1 text-lg font-mono"
                          />
                          <span className="text-sm text-muted-foreground whitespace-nowrap font-mono">
                            {input.name.includes('Rate') || input.name.includes('Return') || input.name.includes('Inflation') || input.name.includes('gst')
                              ? '%'
                              : '₹'}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <select
                        value={values[input.name]}
                        onChange={(e) => setValues({ ...values, [input.name]: parseFloat(e.target.value) })}
                        className="input-solid rounded-none w-full"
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

                <div className="flex gap-0 pt-4">
                  <Button
                    onClick={handleReset}
                    variant="outline"
                    className="flex-1 flex items-center justify-center gap-2 border border-border hover:bg-ghost rounded-none"
                  >
                    <RotateCcw size={16} strokeWidth={1.25} />
                    Reset
                  </Button>
                  <Button onClick={handleDownload} className="flex-1 flex items-center justify-center gap-2 bg-midnight text-white hover:bg-midnight/90 rounded-none">
                    <Download size={16} strokeWidth={1.25} />
                    Download
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-px bg-border">
            {result ? (
              <>
                <Card className="bg-pure border-0 p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 border border-midnight flex items-center justify-center">
                      <TrendingUp size={22} strokeWidth={1.25} />
                    </div>
                    <h2 className="text-xl font-display font-bold text-midnight">Results</h2>
                  </div>
                  {renderOutput(result)}
                </Card>

                {renderChart && (
                  <Card className="bg-pure border-0 p-6">
                    {renderChart(result)}
                  </Card>
                )}
              </>
            ) : (
              <Card className="bg-pure border-0 p-8 text-center text-muted-foreground">
                <p>Adjust inputs to see results</p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
