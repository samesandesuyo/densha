export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <div className="w-12 h-12 border-4 border-white/20 border-t-[#378ADD] rounded-full animate-spin" />
      <p className="text-white/60 text-sm">Gemini AIが計算中...</p>
    </div>
  )
}
