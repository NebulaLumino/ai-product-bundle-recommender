'use client'
import { useState } from 'react'
export default function Home() {
  const [catalog, setCatalog] = useState('')
  const [segment, setSegment] = useState('')
  const [aovGoal, setAovGoal] = useState('')
  const [margin, setMargin] = useState('')
  const [seasonal, setSeasonal] = useState('')
  const [output, setOutput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const generate = async () => {
    if (!catalog.trim()) { setError('Enter product catalog'); return }
    setIsLoading(true); setError('')
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ catalog, segment, aovGoal, margin, seasonal }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setOutput(data.output)
    } catch (e: any) { setError(e.message) } finally { setIsLoading(false) }
  }
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-white/10"><div className="max-w-3xl mx-auto px-4 py-4"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center"><svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg></div><div><h1 className="text-xl font-semibold text-white">AI Product Bundle Recommender</h1><p className="text-xs text-slate-400">Optimized product bundle groupings and pricing</p></div></div></div></header>
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-surface rounded-xl p-6 border border-white/5 space-y-4 mb-6">
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Product Catalog (names, prices, categories)</label><textarea value={catalog} onChange={e=>setCatalog(e.target.value)} rows={4} placeholder="e.g., Widget A - $29 - Electronics&#10;Gadget B - $49 - Electronics&#10;Kit C - $79 - Bundles" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Target Customer Segment</label><input value={segment} onChange={e=>setSegment(e.target.value)} placeholder="e.g., Budget-conscious beginners, power users" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Average Order Value Goal</label><input value={aovGoal} onChange={e=>setAovGoal(e.target.value)} placeholder="e.g., Increase AOV from $45 to $80" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Minimum Margin Requirement</label><input value={margin} onChange={e=>setMargin(e.target.value)} placeholder="e.g., 30% minimum per bundle" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Seasonal Context (optional)</label><input value={seasonal} onChange={e=>setSeasonal(e.target.value)} placeholder="e.g., Back to school, Holiday season, Summer sale" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <button onClick={generate} disabled={isLoading} className="w-full py-3 bg-primary hover:bg-primary/90 disabled:opacity-50 text-white rounded-lg font-medium">{isLoading ? 'Generating...' : 'Generate Bundle Recommendations'}</button>
          {error && <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-sm text-red-400">{error}</div>}
        </div>
        {output && <div className="bg-surface rounded-xl p-6 border border-white/5"><h3 className="text-lg font-semibold text-white mb-4">Bundle Recommendations</h3><pre className="whitespace-pre-wrap text-sm text-slate-300">{output}</pre></div>}
      </main>
      <footer className="border-t border-white/10 mt-12"><div className="max-w-3xl mx-auto px-4 py-6 text-center text-xs text-slate-500">AI Product Bundle Recommender • Powered by DeepSeek</div></footer>
    </div>
  )
}
