import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { ShieldAlert, ShieldCheck, Activity } from 'lucide-react'

export default function ResultCard({ data, loading }) {
  if (loading) {
    return (
      <div className="glass-card text-card-foreground rounded-3xl p-8 h-full flex flex-col items-center justify-center animate-pulse border-2 border-primary/20">
        <div className="w-20 h-20 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-6"></div>
        <h3 className="text-2xl font-bold text-foreground">Processing Message</h3>
        <p className="text-muted-foreground mt-2">Running text through NLP pipeline...</p>
      </div>
    )
  }

  const isSpam = data.prediction === 'spam'
  const confidence = data.confidence.toFixed(2)
  
  const chartData = [
    { name: 'Spam', value: data.probabilities.spam },
    { name: 'Ham (Not Spam)', value: data.probabilities.ham },
  ]
  const COLORS = ['#ef4444', '#22c55e']

  return (
    <div className={`glass-card text-card-foreground rounded-3xl p-8 flex flex-col h-full animate-fade-in relative overflow-hidden group transition-all duration-500 border-2 ${isSpam ? 'border-red-500/30 hover:border-red-500/50 hover:shadow-[0_0_40px_rgba(239,68,68,0.2)]' : 'border-green-500/30 hover:border-green-500/50 hover:shadow-[0_0_40px_rgba(34,197,94,0.2)]'}`}>
      
      {/* Background glow based on result */}
      <div className={`absolute -top-32 -right-32 w-64 h-64 rounded-full blur-[100px] opacity-30 transition-colors duration-700 ${isSpam ? 'bg-red-500' : 'bg-green-500'}`}></div>
      <div className={`absolute -bottom-32 -left-32 w-64 h-64 rounded-full blur-[100px] opacity-20 transition-colors duration-700 ${isSpam ? 'bg-red-500' : 'bg-green-500'}`}></div>

      <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-5 relative z-10">
        <div className="p-2.5 bg-primary/10 rounded-xl">
          <Activity className="text-primary" size={24} />
        </div>
        <h2 className="text-2xl font-bold">Analysis Result</h2>
      </div>

      <div className="flex flex-col items-center justify-center flex-1 py-4 relative z-10">
        <div className={`w-28 h-28 rounded-full flex items-center justify-center mb-6 shadow-2xl transition-transform hover:scale-110 duration-300 ${isSpam ? 'bg-red-500/10 text-red-500 shadow-[0_0_30px_rgba(239,68,68,0.3)]' : 'bg-green-500/10 text-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]'}`}>
          {isSpam ? <ShieldAlert size={56} strokeWidth={1.5} /> : <ShieldCheck size={56} strokeWidth={1.5} />}
        </div>
        
        <h3 className={`text-5xl font-extrabold mb-3 tracking-tight text-transparent bg-clip-text bg-gradient-to-br ${isSpam ? 'from-red-400 to-red-600' : 'from-green-400 to-green-600'}`}>
          {isSpam ? 'SPAM DETECTED' : 'SAFE MESSAGE'}
        </h3>
        
        <div className="inline-flex items-center gap-2 bg-background/50 backdrop-blur-sm px-5 py-2 rounded-full border border-white/5 mb-8 shadow-sm">
          <span className="text-muted-foreground font-medium uppercase tracking-wider text-sm">Confidence:</span>
          <span className="text-foreground font-bold text-xl">{confidence}%</span>
        </div>

        <div className="w-full grid grid-cols-2 gap-8 items-center mt-4">
          <div className="h-56 relative group-hover:scale-105 transition-transform duration-500">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                  className="drop-shadow-xl"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => `${value.toFixed(1)}%`}
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }}
                  itemStyle={{ color: 'white' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-red-500/10 border border-red-500/20 text-red-500 px-5 py-3 rounded-xl shadow-inner">
              <span className="font-semibold tracking-wide">Spam Prob.</span>
              <span className="text-lg font-bold">{data.probabilities.spam.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between items-center bg-green-500/10 border border-green-500/20 text-green-500 px-5 py-3 rounded-xl shadow-inner">
              <span className="font-semibold tracking-wide">Ham Prob.</span>
              <span className="text-lg font-bold">{data.probabilities.ham.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 relative z-10">
        <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 border-b border-white/10 pb-2">NLP Preprocessing Pipeline</h4>
        <div className="bg-black/20 backdrop-blur-md rounded-2xl p-5 space-y-3 text-sm font-mono overflow-x-auto border border-white/5 shadow-inner">
          {Object.entries(data.preprocessing_steps).map(([step, text]) => (
            <div key={step} className="flex flex-col gap-1">
              <span className="text-primary font-bold">{step}:</span>
              <span className="text-muted-foreground truncate bg-white/5 px-2 py-1 rounded-md">{text || '""'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
