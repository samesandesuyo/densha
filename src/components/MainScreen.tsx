import { useState } from 'react'
import type { GeminiResponse } from '../types'
import { getCommuterPass } from '../lib/storage'
import { calcDistances } from '../lib/distance'
import { callGemini } from '../lib/gemini'
import { stations } from '../data/stations'
import StationInput from './StationInput'
import LoadingSpinner from './LoadingSpinner'

interface Props {
  onResult: (result: GeminiResponse) => void
  onSettings: () => void
}

export default function MainScreen({ onResult, onSettings }: Props) {
  const [departure, setDeparture] = useState('')
  const [destinations, setDestinations] = useState<string[]>([''])
  const [roundTrip, setRoundTrip] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const addDestination = () => setDestinations((d) => [...d, ''])
  const removeDestination = (i: number) =>
    setDestinations((d) => d.filter((_, idx) => idx !== i))
  const updateDestination = (i: number, val: string) =>
    setDestinations((d) => d.map((v, idx) => (idx === i ? val : v)))

  const canSubmit = () => {
    const validDest = destinations.filter((d) => stations.some((s) => s.name === d))
    return stations.some((s) => s.name === departure) && validDest.length > 0
  }

  const handleCalc = async () => {
    setError(null)
    setLoading(true)

    try {
      const departureStation = stations.find((s) => s.name === departure)
      const destStations = destinations
        .map((name) => stations.find((s) => s.name === name))
        .filter((s): s is NonNullable<typeof s> => Boolean(s))

      if (!departureStation || destStations.length === 0) {
        setError('駅名が見つかりません。サジェストから選択してください。')
        return
      }

      const pass = getCommuterPass()
      const distances = calcDistances(departureStation, destStations)
      const result = await callGemini(
        departure,
        destStations.map((s) => s.name),
        pass,
        distances,
        roundTrip,
      )
      onResult(result)
    } catch (e) {
      const msg = e instanceof Error ? e.message : '不明なエラーが発生しました'
      setError(`エラー: ${msg}\nもう一度試してください。`)
    } finally {
      setLoading(false)
    }
  }

  const pass = getCommuterPass()

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0F2A] text-white">
        <div className="max-w-md mx-auto px-4 py-8">
          <LoadingSpinner />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0B0F2A] text-white">
      <div className="max-w-md mx-auto px-4 py-8">
        {/* ヘッダー */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-xl font-bold">夜空の交通費計算</h1>
            <p className="text-xs text-white/40 mt-0.5">最安プランをAIが提案</p>
          </div>
          <button
            onClick={onSettings}
            className="text-white/40 hover:text-white transition text-sm px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/30"
          >
            定期券設定
          </button>
        </div>

        {/* 定期券バッジ */}
        {pass ? (
          <div className="mb-4 px-3 py-2 rounded-lg bg-[#7F77DD]/20 border border-[#7F77DD]/30 text-xs text-[#7F77DD]">
            🎫 定期: {pass.lineName}（{stations.find(s => s.id === pass.startStationId)?.name ?? '?'}〜{stations.find(s => s.id === pass.endStationId)?.name ?? '?'}）
          </div>
        ) : (
          <div className="mb-4 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-white/30">
            定期券未設定（「定期券設定」から登録できます）
          </div>
        )}

        <div className="space-y-4">
          {/* 片道・往復トグル */}
          <div className="flex gap-2">
            <button
              onClick={() => setRoundTrip(false)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition border ${
                !roundTrip
                  ? 'bg-[#378ADD] border-[#378ADD] text-white'
                  : 'bg-white/5 border-white/15 text-white/50 hover:text-white hover:border-white/30'
              }`}
            >
              片道
            </button>
            <button
              onClick={() => setRoundTrip(true)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition border ${
                roundTrip
                  ? 'bg-[#378ADD] border-[#378ADD] text-white'
                  : 'bg-white/5 border-white/15 text-white/50 hover:text-white hover:border-white/30'
              }`}
            >
              往復
            </button>
          </div>

          {/* 出発駅 */}
          <div className="bg-white/5 rounded-2xl p-4">
            <p className="text-xs text-white/50 mb-2 font-medium">出発駅</p>
            <StationInput
              value={departure}
              onChange={setDeparture}
              placeholder="例: 葛西"
            />
          </div>

          {/* 目的地 */}
          <div className="bg-white/5 rounded-2xl p-4">
            <p className="text-xs text-white/50 mb-2 font-medium">
              目的地{roundTrip && <span className="ml-1 text-[#378ADD]">（帰りも計算します）</span>}
            </p>
            <div className="space-y-2">
              {destinations.map((dest, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <div className="flex-1">
                    <StationInput
                      value={dest}
                      onChange={(v) => updateDestination(i, v)}
                      placeholder={`目的地 ${i + 1}`}
                    />
                  </div>
                  {destinations.length > 1 && (
                    <button
                      onClick={() => removeDestination(i)}
                      className="text-white/30 hover:text-red-400 transition text-lg shrink-0"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              onClick={addDestination}
              className="mt-2 text-sm text-[#378ADD] hover:text-[#7F77DD] transition"
            >
              ＋ 目的地を追加
            </button>
          </div>

          {/* エラー */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-sm text-red-300 whitespace-pre-wrap">
              {error}
            </div>
          )}

          {/* 計算ボタン */}
          <button
            onClick={handleCalc}
            disabled={!canSubmit()}
            className="w-full py-4 rounded-2xl bg-[#378ADD] hover:bg-[#4d96e8] disabled:opacity-30 disabled:cursor-not-allowed font-bold text-lg transition"
          >
            最安プランを計算
          </button>
        </div>
      </div>
    </div>
  )
}
