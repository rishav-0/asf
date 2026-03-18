'use client'

import { useState, useEffect } from 'react'

interface MarketData {
  symbol: string
  change: number
  type: 'stock' | 'index'
}

const marketData: MarketData[] = [
  { symbol: 'OIL INDIA', change: 2.4, type: 'stock' },
  { symbol: 'TATA TEA', change: -0.8, type: 'stock' },
  { symbol: 'NIFTY 50', change: 1.1, type: 'index' },
  { symbol: 'SENSEX', change: 0.9, type: 'index' },
  { symbol: 'GOLD', change: 0.15, type: 'stock' },
  { symbol: 'OIL INDIA', change: 2.4, type: 'stock' },
  { symbol: 'TATA TEA', change: -0.8, type: 'stock' },
  { symbol: 'NIFTY BANK', change: 1.35, type: 'index' },
  { symbol: 'SILVER', change: -0.45, type: 'stock' },
  { symbol: 'SENSEX', change: 0.9, type: 'index' },
  { symbol: 'INFOSYS', change: 1.85, type: 'stock' },
  { symbol: 'GOLD', change: 0.15, type: 'stock' },
]

export function TickerTape() {
  const [isPaused, setIsPaused] = useState(false)
  const [currentTime, setCurrentTime] = useState<string>('')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString('en-IN', { hour12: false }))
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div 
      className="bg-pure border-b border-border overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[100vw]">
        <div className="flex items-stretch">
          {/* Time Indicator */}
          <div className="flex-shrink-0 bg-midnight text-pure px-4 py-2 flex items-center gap-3 font-mono text-xs">
            <span className="w-2 h-2 bg-emerald-500 animate-pulse" />
            <span className="tracking-wider">{currentTime} IST</span>
          </div>
          
          {/* Scrolling Ticker */}
          <div className="flex-1 overflow-hidden">
            <div 
              className={`flex whitespace-nowrap ${isPaused ? '' : 'animate-marquee'}`}
              style={{
                animation: isPaused ? 'none' : 'marquee 40s linear infinite'
              }}
            >
              {[...marketData, ...marketData, ...marketData].map((item, index) => (
                <div
                  key={index}
                  className="inline-flex items-center gap-2 px-8 py-2 font-mono text-xs border-r border-border/30"
                >
                  <span className="text-midnight tracking-wider">{item.symbol}</span>
                  <span className={item.change >= 0 ? 'text-emerald-600' : 'text-red-500'}>
                    {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)}%
                  </span>
                  <span className="text-muted-foreground">
                    {item.change >= 0 ? '▲' : '▼'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
      `}</style>
    </div>
  )
}

export default TickerTape
