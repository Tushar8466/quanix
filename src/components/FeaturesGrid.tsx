"use client";

import { Brain, Cpu, Globe, Zap } from 'lucide-react';

export default function FeaturesGrid() {
    const features = [
      {
        icon: <Brain className="w-6 h-6 text-white" />,
        title: "Autonomous Intelligence",
        desc: "Neural networks that think 1,000x faster than traditional systems. Trained on centuries of market data."
      },
      {
        icon: <Zap className="w-6 h-6 text-white" />,
        title: "Micro-Latency Execution",
        desc: "Executed in microseconds through our global fiber network. Every trade counts, every millisecond matters."
      },
      {
        icon: <Cpu className="w-6 h-6 text-white" />,
        title: "Custom Silicon Acceleration",
        desc: "Proprietary hardware modules designed specifically for financial modeling and complex risk analysis."
      },
      {
        icon: <Globe className="w-6 h-6 text-white" />,
        title: "Universal Connectivity",
        desc: "Seamlessly integrated across all major markets and liquidity pools globally for unmatched depth."
      }
    ];

    return (
        <section className="relative w-full py-32 bg-black overflow-hidden select-none">
            {/* Ambient Background Light */}
            <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-indigo-500/5 blur-[200px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-blue-500/5 blur-[180px] rounded-full pointer-events-none" />
            
            <div className="max-w-7xl mx-auto px-10 relative z-10">
                <div className="flex flex-col gap-6 mb-24 max-w-2xl">
                    <div className="font-tourney text-white/40 text-[10px] uppercase tracking-[0.5em] mb-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">Core Infrastructure</div>
                    <h2 className="font-tourney text-4xl md:text-5xl lg:text-7xl text-white uppercase tracking-tighter leading-[0.8] drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                        Built For The<br />
                        Next Million Years.
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1 w-full bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-[0_32px_128px_-16px_rgba(0,0,0,0.8)]">
                    {features.map((feature, idx) => (
                        <div key={idx} className="bg-black p-10 flex flex-col gap-8 group hover:bg-white/5 transition-all duration-500 cursor-crosshair border-white/5">
                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:rotate-[10deg] transition-all duration-500 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                                {feature.icon}
                            </div>
                            <div className="flex flex-col gap-4">
                                <h3 className="font-tourney text-white text-xl uppercase tracking-wider group-hover:text-blue-400 transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="font-tourney text-[9px] md:text-[10px] text-white/30 uppercase tracking-[0.3em] font-medium leading-loose group-hover:text-white/60 transition-colors">
                                    {feature.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
