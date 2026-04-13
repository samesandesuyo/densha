import { useState } from 'react'
import type { GeminiResponse, Screen } from './types'
import MainScreen from './components/MainScreen'
import SettingsScreen from './components/SettingsScreen'
import ResultScreen from './components/ResultScreen'

export default function App() {
  const [screen, setScreen] = useState<Screen>('main')
  const [result, setResult] = useState<GeminiResponse | null>(null)

  const handleResult = (r: GeminiResponse) => {
    setResult(r)
    setScreen('result')
  }

  if (screen === 'settings') {
    return <SettingsScreen onBack={() => setScreen('main')} />
  }

  if (screen === 'result' && result) {
    return <ResultScreen result={result} onBack={() => setScreen('main')} />
  }

  return (
    <MainScreen
      onResult={handleResult}
      onSettings={() => setScreen('settings')}
    />
  )
}
