'use client'

import { CalculatorTemplate } from '@/components/calculator-template'
import { calculateGST, calculatorTypes } from '@/lib/calculator-engine'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const config = calculatorTypes.gst
const COLORS = ['#1E3A8A', '#4F46E5', '#10B981']

export default function GSTCalculator() {
  const handleCalculate = (values: Record<string, number>) => {
    return calculateGST(values.amount, values.gstRate)
  }

  const renderOutput = (result: any) => {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-white/80 text-sm mb-1">Base Amount</p>
            <p className="text-3xl font-bold">₹{result.baseAmount.toLocaleString('en-IN')}</p>
          </div>
          <div>
            <p className="text-white/80 text-sm mb-1">GST Amount ({result.gstRate})</p>
            <p className="text-3xl font-bold text-green-300">₹{result.gstAmount.toLocaleString('en-IN')}</p>
          </div>
        </div>
        <div className="bg-white/10 rounded-lg p-4">
          <p className="text-white/80 text-sm mb-1">Total Amount (Inclusive of GST)</p>
          <p className="text-4xl font-bold">₹{result.totalAmount.toLocaleString('en-IN')}</p>
        </div>
      </div>
    )
  }

  const renderChart = (result: any) => {
    const data = [
      { name: 'Base Amount', value: result.baseAmount },
      { name: 'GST', value: result.gstAmount },
    ]

    return (
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ₹${value.toLocaleString('en-IN')}`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value: any) => `₹${value.toLocaleString('en-IN')}`} />
        </PieChart>
      </ResponsiveContainer>
    )
  }

  return (
    <div>
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/calculators" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold">
            <ArrowLeft size={20} />
            Back to Calculators
          </Link>
        </div>
      </div>

      <CalculatorTemplate
        title={config.name}
        description={config.description}
        category={config.category}
        inputs={config.inputs}
        onCalculate={handleCalculate}
        renderOutput={renderOutput}
        renderChart={renderChart}
      />
    </div>
  )
}
