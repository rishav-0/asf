'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { ChevronRight } from 'lucide-react'

export interface GlossaryTerm {
  term: string
  definition: string
  example: string
  category?: string
}

interface GlossaryProps {
  terms: GlossaryTerm[]
  searchable?: boolean
}

export function Glossary({ terms, searchable = true }: GlossaryProps) {
  const [expandedTerm, setExpandedTerm] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTerms = searchable
    ? terms.filter(
        term =>
          term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
          term.definition.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : terms

  return (
    <div className="space-y-6">
      {searchable && (
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search glossary terms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      )}

      {filteredTerms.length > 0 ? (
        <div className="space-y-4">
          {filteredTerms.map((item, index) => (
            <Card
              key={index}
              className="p-6 border border-gray-200 cursor-pointer hover:shadow-md transition"
              onClick={() => setExpandedTerm(expandedTerm === index ? null : index)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-bold text-blue-900">{item.term}</h3>
                    {item.category && (
                      <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">
                        {item.category}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{item.definition}</p>

                  {expandedTerm === index && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-sm text-gray-700">
                        <strong>Example:</strong> {item.example}
                      </p>
                    </div>
                  )}
                </div>
                <ChevronRight
                  size={20}
                  className={`text-indigo-600 transition-transform flex-shrink-0 ml-4 ${
                    expandedTerm === index ? 'rotate-90' : ''
                  }`}
                />
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-500">No terms found matching your search.</p>
        </div>
      )}
    </div>
  )
}
