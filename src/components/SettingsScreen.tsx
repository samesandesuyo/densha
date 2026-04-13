import { useState, useEffect } from 'react'
import type { CommuterPass } from '../types'
import { getCommuterPass, saveCommuterPass, clearCommuterPass } from '../lib/storage'
import { stations } from '../data/stations'
import StationInput from './StationInput'

interface Props {
  onBack: () => void
}

export default function SettingsScreen({ onBack }: Props) {
  const [lineName, setLineName] = useState('')
  const [startName, setStartName] = useState('')
  const [endName, setEndName] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const pass = getCommuterPass()
    if (pass) {
      setLineName(pass.lineName)
      setStartName(stations.find(s => s.id === pass.startStationId)?.name ?? '')
      setEndName(stations.find(s => s.id === pass.endStationId)?.name ?? '')
    }
  }, [])

  const canSave = () => {
    const startOk = stations.some(s => s.name === startName)
    const endOk = stations.some(s => s.name === endName)
    return lineName.trim() !== '' && startOk && endOk
  }

  const handleSave = () => {
    const startId = stations.find(s => s.name === startName)?.id ?? ''
    const endId = stations.find(s => s.name === endName)?.id ?? ''
    const pass: CommuterPass = { lineName, startStationId: startId, endStationId: endId }
    saveCommuterPass(pass)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleClear = () => {
    clearCommuterPass()
    setLineName('')
    setStartName('')
    setEndName('')
  }

  return (
    <div className="min-h-screen bg-[#0B0F2A] text-white">
      <div className="max-w-md mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <button onClick={onBack} className="text-white/50 hover:text-white transition text-xl">←</button>
          <h1 className="text-lg font-bold">定期券の設定</h1>
        </div>

        <div className="space-y-5">
          {/* 路線名 */}
          <div>
            <label className="block text-xs text-white/50 mb-1">路線名</label>
            <input
              type="text"
              value={lineName}
              onChange={e => setLineName(e.target.value)}
              placeholder="例: 東京メトロ東西線"
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 outline-none focus:border-[#378ADD] focus:ring-1 focus:ring-[#378ADD] transition"
            />
          </div>

          {/* 区間 */}
          <div className="bg-white/5 rounded-2xl p-4 space-y-3">
            <p className="text-xs text-white/50 font-medium">定期券の区間（端の2駅）</p>
            <StationInput
              value={startName}
              onChange={setStartName}
              label="乗車駅（一方の端）"
              placeholder="例: 葛西"
            />
            <div className="flex justify-center text-white/30 text-sm">↕</div>
            <StationInput
              value={endName}
              onChange={setEndName}
              label="降車駅（もう一方の端）"
              placeholder="例: 中野"
            />
          </div>

          {/* 現在の設定プレビュー */}
          {canSave() && (
            <div className="px-4 py-3 rounded-xl bg-[#7F77DD]/10 border border-[#7F77DD]/30 text-sm text-[#7F77DD]">
              🎫 {lineName}：{startName} 〜 {endName}
            </div>
          )}

          <div className="pt-2 space-y-3">
            <button
              onClick={handleSave}
              disabled={!canSave()}
              className="w-full py-3 rounded-xl bg-[#378ADD] hover:bg-[#4d96e8] disabled:opacity-30 disabled:cursor-not-allowed font-bold transition"
            >
              {saved ? '保存しました！' : '保存する'}
            </button>
            <button
              onClick={handleClear}
              className="w-full py-3 rounded-xl border border-white/20 text-white/50 hover:text-white hover:border-white/40 transition text-sm"
            >
              定期券情報を削除
            </button>
          </div>

          <p className="text-xs text-white/30 text-center">
            定期の両端の駅だけ入れればOKです。<br/>
            区間内の移動はすべて無料として計算されます。
          </p>
        </div>
      </div>
    </div>
  )
}
