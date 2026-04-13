import type { GeminiResponse, RouteSegment } from '../types'

interface Props {
  result: GeminiResponse
  onBack: () => void
}

const methodLabel: Record<RouteSegment['method'], string> = {
  train: '電車',
  walk: '徒歩',
  pass: '定期',
}

const methodColor: Record<RouteSegment['method'], string> = {
  train: 'text-[#378ADD] bg-[#378ADD]/15 border-[#378ADD]/30',
  walk: 'text-[#1D9E75] bg-[#1D9E75]/15 border-[#1D9E75]/30',
  pass: 'text-[#7F77DD] bg-[#7F77DD]/15 border-[#7F77DD]/30',
}

const methodIcon: Record<RouteSegment['method'], string> = {
  train: '🚃',
  walk: '🚶',
  pass: '🎫',
}

function RouteBadge({ method }: { method: RouteSegment['method'] }) {
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${methodColor[method]}`}>
      {methodIcon[method]} {methodLabel[method]}
    </span>
  )
}

export default function ResultScreen({ result, onBack }: Props) {
  const { bestPlan, comparison } = result

  return (
    <div className="min-h-screen bg-[#0B0F2A] text-white">
      <div className="max-w-md mx-auto px-4 py-8">
        {/* ヘッダー */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={onBack}
            className="text-white/50 hover:text-white transition text-xl"
          >
            ←
          </button>
          <h1 className="text-lg font-bold">最安プラン</h1>
        </div>

        {/* 合計金額カード */}
        <div className="bg-gradient-to-br from-[#378ADD]/20 to-[#7F77DD]/20 border border-[#378ADD]/30 rounded-2xl p-6 mb-5 text-center">
          <p className="text-xs text-white/50 mb-1">今日の交通費</p>
          <p className="text-5xl font-black text-[#378ADD]">
            ¥{bestPlan.totalCost.toLocaleString()}
          </p>
          {bestPlan.ticket && (
            <div className="mt-3 inline-block px-3 py-1 bg-[#378ADD]/20 border border-[#378ADD]/30 rounded-full text-sm text-[#378ADD]">
              {bestPlan.ticket}（¥{bestPlan.ticketCost}）を使用
            </div>
          )}
          {bestPlan.advice && (
            <p className="mt-3 text-sm text-white/60 italic">"{bestPlan.advice}"</p>
          )}
        </div>

        {/* ルート詳細 */}
        <div className="bg-white/5 rounded-2xl p-4 mb-5">
          <p className="text-xs text-white/50 font-medium mb-3">移動ルート</p>
          <div className="space-y-3">
            {bestPlan.routes.map((route, i) => (
              <div key={i} className="flex items-start gap-3">
                {/* 縦線 */}
                <div className="flex flex-col items-center pt-1">
                  <div className="w-2 h-2 rounded-full bg-white/40" />
                  {i < bestPlan.routes.length - 1 && (
                    <div className="w-px h-8 bg-white/20 my-1" />
                  )}
                </div>
                {/* ルート内容 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-sm">{route.from}</span>
                    <span className="text-white/30 text-xs">→</span>
                    <span className="font-medium text-sm">{route.to}</span>
                    <RouteBadge method={route.method} />
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-white/40">
                    {route.line && <span>{route.line}</span>}
                    {route.walkMinutes && <span>{route.walkMinutes}分歩く</span>}
                    <span className="font-medium text-white/60">
                      {route.cost === 0 ? '無料' : `¥${route.cost}`}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 比較 */}
        {comparison && comparison.length > 0 && (
          <div className="bg-white/5 rounded-2xl p-4 mb-6">
            <p className="text-xs text-white/50 font-medium mb-3">他のオプションと比較</p>
            <div className="space-y-2">
              {comparison.map((c, i) => (
                <div key={i} className="flex justify-between items-center text-sm">
                  <span className="text-white/60">{c.option}</span>
                  <span className={c.cost === bestPlan.totalCost ? 'text-[#378ADD] font-bold' : 'text-white/40'}>
                    ¥{c.cost.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={onBack}
          className="w-full py-4 rounded-2xl border border-[#378ADD]/40 text-[#378ADD] hover:bg-[#378ADD]/10 font-bold transition"
        >
          もう一度計算する
        </button>
      </div>
    </div>
  )
}
