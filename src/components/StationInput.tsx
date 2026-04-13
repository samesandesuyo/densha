import { useState, useRef, useEffect, useCallback } from 'react'
import { stations } from '../data/stations'

interface Props {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  label?: string
}

export default function StationInput({ value, onChange, placeholder = '駅名を入力', label }: Props) {
  const [query, setQuery] = useState(value)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [activeIdx, setActiveIdx] = useState(-1)
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // 外部からvalueが変わったとき同期
  useEffect(() => {
    setQuery(value)
  }, [value])

  const search = useCallback((q: string) => {
    if (!q) { setSuggestions([]); setOpen(false); return }
    const lower = q.toLowerCase()
    const results = stations
      .map((s) => s.name)
      .filter((name) => name.startsWith(q) || name.includes(q) || name.toLowerCase().includes(lower))
      .slice(0, 8)
    setSuggestions(results)
    setOpen(results.length > 0)
    setActiveIdx(-1)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value
    setQuery(q)
    onChange('')   // まだ確定していないのでクリア
    search(q)
  }

  const select = (name: string) => {
    setQuery(name)
    onChange(name)
    setSuggestions([])
    setOpen(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIdx((i) => Math.min(i + 1, suggestions.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIdx((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && activeIdx >= 0) {
      e.preventDefault()
      select(suggestions[activeIdx])
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  // クリックアウトサイドで閉じる
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={containerRef} className="relative">
      {label && <label className="block text-xs text-white/50 mb-1">{label}</label>}
      <input
        type="text"
        value={query}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => query && search(query)}
        placeholder={placeholder}
        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 outline-none focus:border-[#378ADD] focus:ring-1 focus:ring-[#378ADD] transition"
      />
      {open && (
        <ul className="absolute z-50 w-full mt-1 bg-[#1a1f3a] border border-white/20 rounded-xl overflow-hidden shadow-xl">
          {suggestions.map((name, i) => (
            <li
              key={name}
              onMouseDown={() => select(name)}
              className={`px-4 py-2.5 text-sm cursor-pointer transition ${
                i === activeIdx ? 'bg-[#378ADD] text-white' : 'text-white/80 hover:bg-white/10'
              }`}
            >
              {name}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
