import { useState } from 'react'
import { History, Download, Trash2 } from 'lucide-react'

export default function HistoryTable({ history }) {
  if (!history || history.length === 0) return null

  const downloadReport = () => {
    const csvContent = [
      ["ID", "Timestamp", "Message", "Prediction", "Confidence"],
      ...history.map(row => [
        row.id,
        new Date(row.timestamp).toLocaleString(),
        `"${row.message.replace(/"/g, '""')}"`,
        row.prediction,
        row.confidence.toFixed(2)
      ])
    ].map(e => e.join(",")).join("\n")

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.setAttribute("href", url)
    link.setAttribute("download", "spam_detection_history.csv")
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="glass-card text-card-foreground rounded-3xl p-8 animate-slide-up border-2 border-white/5 relative overflow-hidden group">
      <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px] -z-10 group-hover:bg-purple-500/20 transition-colors duration-700"></div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <History className="text-primary" /> Prediction History
        </h2>
        <button
          onClick={downloadReport}
          className="flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-lg transition-colors font-medium text-sm"
        >
          <Download size={16} /> Export to CSV
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border/50">
        <table className="w-full text-left text-sm">
          <thead className="bg-secondary/50 text-muted-foreground">
            <tr>
              <th className="px-6 py-4 font-semibold">Date & Time</th>
              <th className="px-6 py-4 font-semibold w-1/2">Message snippet</th>
              <th className="px-6 py-4 font-semibold">Prediction</th>
              <th className="px-6 py-4 font-semibold text-right">Confidence</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {history.map((item) => (
              <tr key={item.id} className="hover:bg-secondary/20 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-muted-foreground">
                  {new Date(item.timestamp).toLocaleString()}
                </td>
                <td className="px-6 py-4">
                  <div className="max-w-md truncate" title={item.message}>
                    {item.message}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                    item.prediction === 'spam' 
                      ? 'bg-red-500/10 text-red-500' 
                      : 'bg-green-500/10 text-green-500'
                  }`}>
                    {item.prediction}
                  </span>
                </td>
                <td className="px-6 py-4 text-right font-mono">
                  {item.confidence.toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
