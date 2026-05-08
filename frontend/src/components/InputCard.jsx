import { useState, useEffect } from 'react'
import { Send, Eraser, Copy, Check } from 'lucide-react'

export default function InputCard({ onPredict, onClear, loading }) {
  const [text, setText] = useState('')
  const [copied, setCopied] = useState(false)

  // Real-time prediction (debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (text.length > 5) {
        onPredict(text)
      }
    }, 800)
    return () => clearTimeout(timer)
  }, [text, onPredict])

  const handleCopy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleClear = () => {
    setText('')
    onClear()
  }

  const samples = [
    "Free entry in 2 a wkly comp to win FA Cup final tkts 21st May 2005. Text FA to 87121 to receive entry question(std txt rate)",
    "Hey man, are we still meeting for lunch tomorrow at 12?",
    "URGENT! You have won a 1 week FREE membership in our £100,000 Prize Jackpot! Txt the word: CLAIM to No: 81010",
  ]

  return (
    <div className="glass-card text-card-foreground rounded-3xl p-8 flex flex-col h-full animate-slide-up relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 group-hover:bg-primary/10 transition-colors duration-700"></div>
      
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <div className="p-2.5 bg-primary/10 rounded-xl">
            <Send className="text-primary" size={24} />
          </div>
          Input Message
        </h2>
        <div className="flex gap-2">
          <button 
            onClick={handleCopy}
            className="p-2.5 hover:bg-white/10 dark:hover:bg-white/5 rounded-xl transition-all text-muted-foreground hover:text-primary active:scale-95"
            title="Copy Text"
          >
            {copied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
          </button>
          <button 
            onClick={handleClear}
            className="p-2.5 hover:bg-white/10 dark:hover:bg-white/5 rounded-xl transition-all text-muted-foreground hover:text-destructive active:scale-95"
            title="Clear Text"
          >
            <Eraser size={20} />
          </button>
        </div>
      </div>

      <div className="relative flex-1 flex flex-col">
        <textarea
          className="flex-1 w-full bg-background/50 backdrop-blur-md border border-white/10 rounded-2xl p-5 focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all resize-none min-h-[200px] text-lg placeholder:text-muted-foreground/60 shadow-inner"
          placeholder="Type or paste your SMS message here to analyze..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div className="mt-8">
        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 border-b border-border/50 pb-2">Try a sample</p>
        <div className="flex flex-col gap-3">
          {samples.map((sample, i) => (
            <button
              key={i}
              onClick={() => setText(sample)}
              className="text-left text-sm bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 p-4 rounded-xl truncate transition-all text-foreground/80 hover:text-foreground active:scale-[0.99] shadow-sm"
            >
              {sample}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => onPredict(text)}
        disabled={loading || text.length === 0}
        className="mt-8 w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white py-4 rounded-2xl font-bold text-lg transition-all disabled:opacity-50 flex justify-center items-center gap-3 shadow-[0_0_40px_rgba(139,92,246,0.3)] hover:shadow-[0_0_60px_rgba(139,92,246,0.4)] active:scale-[0.98]"
      >
        {loading ? (
          <span className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></span>
        ) : (
          <>Analyze Message <Send size={20} className="ml-1 opacity-80" /></>
        )}
      </button>
    </div>
  )
}
