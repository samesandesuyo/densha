import { GoogleGenerativeAI } from '@google/generative-ai'
import type { CommuterPass, GeminiResponse } from '../types'
import type { StationDistance } from './distance'
import { freeTickets } from '../data/fares'
import { stationMap } from '../data/stations'

const MODEL = 'gemini-2.5-flash'

function getClient(): GoogleGenerativeAI {
  const key = import.meta.env.VITE_GEMINI_API_KEY as string | undefined
  if (!key) throw new Error('VITE_GEMINI_API_KEY が設定されていません。.env ファイルを確認してください。')
  return new GoogleGenerativeAI(key)
}

function buildPassSection(pass: CommuterPass | null): string {
  if (!pass || !pass.startStationId || !pass.endStationId) {
    return '定期券：なし'
  }
  const start = stationMap.get(pass.startStationId)?.name ?? pass.startStationId
  const end   = stationMap.get(pass.endStationId)?.name   ?? pass.endStationId

  return `定期券：${pass.lineName}（${start} 〜 ${end} 区間）
【重要ルール】
・上記の定期券区間内にある駅間の移動は、必ず method: "pass"、cost: 0 にすること
・定期券区間外の移動のみ、電車賃（method: "train"）がかかる
・定期券の路線名が ${pass.lineName} であること、そしてその路線上で ${start} と ${end} の間にある駅はすべて定期区間とみなすこと`
}

function buildDistanceInfo(distances: StationDistance[]): string {
  return distances
    .map(
      (d) =>
        `${d.from.name}〜${d.to.name}: ${d.km}km` +
        (d.walkable ? `（徒歩${d.walkMinutes}分で移動可能）` : '')
    )
    .join('\n')
}

export function buildPrompt(
  departure: string,
  destinations: string[],
  pass: CommuterPass | null,
  distances: StationDistance[],
  roundTrip: boolean,
): string {
  const ticketList = freeTickets
    .map((t) => `- ${t.name}：${t.cost}円（${t.description}）`)
    .join('\n')

  const tripMode = roundTrip
    ? `往復（行き：${departure}→${destinations.join('→')}、帰り：${destinations[destinations.length - 1]}→${departure}）`
    : `片道（${departure}→${destinations.join('→')}）`

  const roundTripNote = roundTrip
    ? `\n・往復の場合、同じ区間を2回乗るので運賃は2倍になります（定期券・フリーきっぷは往復込みで計算）\n・フリーきっぷは往復両方に使えるので、往復合計でお得かどうか判断してください`
    : ''

  return `あなたは東京の交通費最適化の専門家です。
以下の条件で今日の最安移動プランを日本円で提案してください。

【${buildPassSection(pass)}】

【今日の移動】
${tripMode}

【利用可能なフリーきっぷ（必要な場合のみ使用）】
${ticketList}

【徒歩条件】
直線距離2.5km以内の区間は徒歩移動可能（約40分以内）

【駅間距離情報】
${buildDistanceInfo(distances)}

【出力ルール】
1. totalCost は実際に支払う現金の合計（定期券区間の運賃は含めない）
2. 定期券区間の移動セグメントは method: "pass"、cost: 0 にすること
3. 電車で現金が必要なセグメントは method: "train"、cost: 実際の運賃
4. フリーきっぷを買う場合は ticketCost に金額を入れ、そのきっぷで乗れる区間はcost: 0にすること
5. フリーきっぷを買わない場合は ticket: null、ticketCost: 0
6. totalCost = ticketCost + 定期外かつきっぷ対象外の運賃合計${roundTripNote}
7. routesは行きと帰りの両方を含めること（往復の場合）

以下のJSON形式のみで回答してください（マークダウン不要、JSONだけ）：
{
  "bestPlan": {
    "totalCost": 数値,
    "ticket": "きっぷ名 or null",
    "ticketCost": 数値,
    "routes": [
      {
        "from": "駅名",
        "to": "駅名",
        "method": "train または walk または pass",
        "line": "路線名",
        "cost": 数値,
        "walkMinutes": 数値（walkのみ）
      }
    ],
    "advice": "一言アドバイス"
  },
  "comparison": [
    { "option": "オプション名", "cost": 数値 }
  ]
}`
}

export async function callGemini(
  departure: string,
  destinations: string[],
  pass: CommuterPass | null,
  distances: StationDistance[],
  roundTrip = false,
): Promise<GeminiResponse> {
  const client = getClient()
  const model = client.getGenerativeModel({
    model: MODEL,
    generationConfig: { responseMimeType: 'application/json' },
  })
  const prompt = buildPrompt(departure, destinations, pass, distances, roundTrip)

  const result = await model.generateContent(prompt)
  const text = result.response.text()

  // JSONブロックを抽出（```json...``` も考慮）
  const jsonMatch = text.match(/```json\s*([\s\S]*?)```/) || text.match(/(\{[\s\S]*\})/)
  if (!jsonMatch) throw new Error('Gemini APIからJSONを取得できませんでした')

  return JSON.parse(jsonMatch[1] ?? jsonMatch[0]) as GeminiResponse
}
