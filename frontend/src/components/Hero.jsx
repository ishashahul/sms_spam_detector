import { ShieldAlert, ShieldCheck } from 'lucide-react'

export default function Hero() {
  return (
    <div className="text-center space-y-8 max-w-4xl mx-auto py-16 animate-fade-in relative z-10">
      <div className="flex justify-center items-center gap-6 mb-8 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-red-500/20 blur-3xl -z-10"></div>
        <div className="p-4 bg-green-500/10 rounded-2xl shadow-[0_0_30px_rgba(34,197,94,0.3)]">
          <ShieldCheck className="w-14 h-14 text-green-500" strokeWidth={1.5} />
        </div>
        <div className="p-4 bg-red-500/10 rounded-2xl shadow-[0_0_30px_rgba(239,68,68,0.3)]">
          <ShieldAlert className="w-14 h-14 text-red-500" strokeWidth={1.5} />
        </div>
      </div>
      
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-foreground via-foreground/90 to-primary/80 drop-shadow-sm">
        Intelligent SMS <br className="hidden md:block"/> Spam Detection
      </h1>
      
      <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-light">
        Protect your inbox using our state-of-the-art Natural Language Processing pipeline. 
        Detect spam messages instantly with unparalleled precision.
      </p>
    </div>
  )
}
