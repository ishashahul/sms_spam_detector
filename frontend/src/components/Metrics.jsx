import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Target, Zap, Activity, CheckCircle2 } from 'lucide-react'

export default function Metrics({ metrics }) {
  if (!metrics || metrics.length === 0) return null

  // Find the best model based on F1 Score
  const bestModel = [...metrics].sort((a, b) => b.f1_score - a.f1_score)[0]

  const formatPercentage = (val) => `${(val * 100).toFixed(1)}%`

  const MetricCard = ({ title, value, icon: Icon, colorClass }) => (
    <div className="bg-background rounded-xl p-6 border border-border flex items-center gap-4">
      <div className={`p-4 rounded-xl ${colorClass}`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-sm text-muted-foreground font-medium">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  )

  return (
    <div className="glass-card text-card-foreground rounded-3xl p-8 relative overflow-hidden group border-2 border-white/5 animate-slide-up">
      <div className="absolute -top-32 -left-32 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] -z-10 group-hover:bg-blue-500/20 transition-colors duration-700"></div>
      <div className="flex items-center gap-2 mb-8">
        <Target className="text-primary" />
        <h2 className="text-2xl font-bold">Model Performance Metrics</h2>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-semibold text-muted-foreground mb-4">Best Performing Model: <span className="text-primary">{bestModel.model_name}</span></h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard 
            title="Accuracy" 
            value={formatPercentage(bestModel.accuracy)} 
            icon={Target} 
            colorClass="bg-blue-500/10 text-blue-500"
          />
          <MetricCard 
            title="Precision" 
            value={formatPercentage(bestModel.precision)} 
            icon={CheckCircle2} 
            colorClass="bg-green-500/10 text-green-500"
          />
          <MetricCard 
            title="Recall" 
            value={formatPercentage(bestModel.recall)} 
            icon={Activity} 
            colorClass="bg-purple-500/10 text-purple-500"
          />
          <MetricCard 
            title="F1 Score" 
            value={formatPercentage(bestModel.f1_score)} 
            icon={Zap} 
            colorClass="bg-yellow-500/10 text-yellow-500"
          />
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-lg font-semibold mb-6 border-b border-border/50 pb-2">Model Comparison (F1 Score)</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={metrics} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.5} />
              <XAxis dataKey="model_name" stroke="var(--muted-foreground)" />
              <YAxis domain={[0.8, 1]} stroke="var(--muted-foreground)" tickFormatter={(value) => `${(value * 100).toFixed(0)}%`} />
              <Tooltip 
                formatter={(value) => `${(value * 100).toFixed(2)}%`}
                contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '8px', color: 'var(--foreground)' }}
              />
              <Legend />
              <Bar dataKey="f1_score" name="F1 Score" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
