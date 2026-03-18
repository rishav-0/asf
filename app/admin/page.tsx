'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Command, Pencil, Trash2, Plus, Database, Link as LinkIcon, FileText, Tag } from 'lucide-react'

export default function AdminCMS() {
  const [links, setLinks] = useState([
    { id: 1, title: 'SIP Basics', type: 'YouTube', url: 'https://youtube.com/...', tag: 'Beginner' },
    { id: 2, title: 'Tax Saver Guide FY24', type: 'PDF', url: 'https://asf.in/files/tax.pdf', tag: 'Tax' },
  ])

  return (
    <div className="min-h-screen bg-pure text-midnight pt-24 pb-12 px-4 selection:bg-midnight selection:text-pure blueprint-hover">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 border-b border-border pb-6 flex items-end justify-between">
          <div>
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest block mb-2">System Admin</span>
            <h1 className="text-4xl font-display font-black tracking-tight flex items-center gap-3">
              <Database strokeWidth={1.5} size={32} /> Content Repository
            </h1>
          </div>
          <div className="px-3 py-1 bg-midnight text-pure text-[10px] font-mono tracking-widest uppercase">
            Firestore: Connected
          </div>
        </div>

        {/* Upload Form */}
        <div className="border border-midnight p-8 mb-12 bg-ghost">
          <h2 className="font-mono text-xs uppercase tracking-widest mb-6 flex items-center gap-2">
            <Plus size={14} /> New Entry Layout
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-2 relative">
               <label className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest block absolute -top-2 left-2 bg-ghost px-1">Resource Title</label>
               <input type="text" className="w-full bg-pure border border-border p-3 font-mono text-sm focus:outline-none focus:border-midnight transition-colors" placeholder="e.g. Masterclass 01" />
            </div>
            
            <div className="space-y-2 relative">
               <label className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest block absolute -top-2 left-2 bg-ghost px-1">Content Type</label>
               <select className="w-full bg-pure border border-border p-3 font-mono text-sm focus:outline-none focus:border-midnight transition-colors appearance-none rounded-none">
                 <option>YouTube Video</option>
                 <option>PDF Document</option>
                 <option>Glossary Definition</option>
               </select>
            </div>
          </div>

          <div className="space-y-2 relative mb-8">
             <label className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest block absolute -top-2 left-2 bg-ghost px-1">Target URL</label>
             <div className="flex">
               <div className="bg-border p-3 flex items-center justify-center text-muted-foreground"><LinkIcon size={16} /></div>
               <input type="text" className="w-full bg-pure border border-border border-l-0 p-3 font-mono text-sm focus:outline-none focus:border-midnight transition-colors" placeholder="https://" />
             </div>
          </div>

          <div className="space-y-2 relative mb-8">
             <label className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest block absolute -top-2 left-2 bg-ghost px-1">Classification Tag</label>
             <div className="flex">
               <div className="bg-border p-3 flex items-center justify-center text-muted-foreground"><Tag size={16} /></div>
               <input type="text" className="w-full bg-pure border border-border border-l-0 p-3 font-mono text-sm focus:outline-none focus:border-midnight transition-colors" placeholder="e.g. Tax Planning" />
             </div>
          </div>

          <Button className="w-full btn-solid-primary py-6 rounded-none font-mono text-xs tracking-widest uppercase">
            Commit to Firestore // Execute
          </Button>
        </div>

        {/* List */}
        <div>
          <h2 className="font-mono text-xs uppercase tracking-widest mb-6 opacity-60">Repository Index</h2>
          <div className="border border-border">
            {links.map((link, i) => (
              <div key={link.id} className={`flex items-center justify-between p-4 ${i !== links.length - 1 ? 'border-b border-border' : ''} hover:bg-ghost transition-colors group cursor-crosshair`}>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-border flex items-center justify-center shrink-0">
                    <FileText size={16} className="text-midnight" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-midnight">{link.title}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase">{link.type}</span>
                      <span className="w-1 h-1 bg-border" />
                      <span className="font-mono text-[10px] text-emerald-600 tracking-widest uppercase">{link.tag}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="p-2 border border-border hover:border-midnight hover:bg-midnight hover:text-pure transition-colors">
                     <Pencil size={14} />
                   </button>
                   <button className="p-2 border border-border hover:border-red-600 hover:bg-red-600 hover:text-pure transition-colors text-red-600">
                     <Trash2 size={14} />
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
