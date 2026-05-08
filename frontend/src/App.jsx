import { useState, useEffect, useCallback } from 'react'
import { Toaster, toast } from 'react-hot-toast'
import { Moon, Sun, Code, Sparkles } from 'lucide-react'
import Hero from './components/Hero'
import InputCard from './components/InputCard'
import ResultCard from './components/ResultCard'
import HistoryTable from './components/HistoryTable'
import Metrics from './components/Metrics'
import axios from 'axios'

const API_BASE = 'http://127.0.0.1:5000'

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [predictionData, setPredictionData] = useState(null)
  const [history, setHistory] = useState([])
  const [metrics, setMetrics] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const fetchHistory = useCallback(async () => {
    try {
      const res = await axios.get(`${API_BASE}/history`)
      setHistory(res.data.history)
    } catch (err) {
      console.error("Failed to fetch history:", err)
    }
  }, [])

  const fetchMetrics = useCallback(async () => {
    try {
      const res = await axios.get(`${API_BASE}/metrics`)
      setMetrics(res.data.metrics)
    } catch (err) {
      console.error("Failed to fetch metrics:", err)
    }
  }, [])

  useEffect(() => {
    fetchHistory()
    fetchMetrics()
  }, [])

  const handlePredict = useCallback(async (text) => {
    if (!text.trim()) {
      setPredictionData(null)
      return
    }
    
    setLoading(true)
    try {
      const res = await axios.post(`${API_BASE}/predict`, { message: text })
      setPredictionData(res.data)
      fetchHistory() // Refresh history after new prediction
      toast.success('Prediction complete!', {
        icon: '🚀',
        style: {
          borderRadius: '10px',
          background: 'var(--card)',
          color: 'var(--foreground)',
        },
      })
    } catch (err) {
      toast.error('Failed to get prediction')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [fetchHistory])

  const handleClear = useCallback(() => {
    setPredictionData(null)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-mesh text-foreground transition-colors duration-500 relative overflow-hidden font-sans">
      
      {/* Animated Background Orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-float"></div>
        <div className="absolute top-[40%] right-[-5%] w-[30rem] h-[30rem] bg-pink-500/10 rounded-full blur-[120px] animate-float-delayed"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-80 h-80 bg-blue-500/15 rounded-full blur-[100px] animate-float"></div>
      </div>

      <Toaster position="top-center" />
      
      {/* Premium Navbar */}
      <nav className="glass sticky top-0 z-50 transition-all duration-300">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white font-bold shadow-lg shadow-primary/25">
              <Sparkles size={20} />
            </div>
            <span className="font-extrabold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
              SpamDetector AI
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl hover:bg-white/10 dark:hover:bg-white/5 transition-all active:scale-95"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={22} className="text-yellow-400" /> : <Moon size={22} className="text-indigo-600" />}
            </button>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer"
              className="p-2.5 rounded-xl hover:bg-white/10 dark:hover:bg-white/5 transition-all active:scale-95"
            >
              <Code size={22} />
            </a>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-12 space-y-16">
        <Hero />
        
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          <InputCard onPredict={handlePredict} onClear={handleClear} loading={loading} />
          <div className="h-full">
            {predictionData ? (
              <ResultCard data={predictionData} loading={loading} />
            ) : (
              <div className="h-full min-h-[450px] flex items-center justify-center glass-card rounded-2xl p-8 border-dashed border-2 border-primary/20">
                <div className="text-center space-y-4 animate-pulse">
                  <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-5xl">🤖</span>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Awaiting Input</h3>
                  <p className="text-muted-foreground max-w-sm mx-auto">
                    Paste an SMS message in the input area to see our machine learning pipeline in action.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {metrics && <Metrics metrics={metrics} />}
        
        <HistoryTable history={history} />
      </main>

      <footer className="border-t border-white/10 mt-20 py-10 text-center backdrop-blur-sm">
        <p className="text-muted-foreground font-medium">© 2026 AI Spam Detection System. Designed with precision.</p>
      </footer>
    </div>
  )
}

export default App
