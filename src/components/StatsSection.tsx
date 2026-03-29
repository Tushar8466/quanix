"use client";

export default function StatsSection() {
    const stats = [
        { label: "Neural Training Days", value: "3,402" },
        { label: "Successful Executions", value: "89.2%" },
        { label: "Active Nodes", value: "4,204" },
        { label: "Volume Analyzed", value: "$4.2B" }
    ];

    return (
        <section className="relative w-full py-24 bg-[#050505] border-y border-white/5 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
            
            <div className="max-w-7xl mx-auto px-10 relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="flex flex-col gap-2 group">
                            <div className="font-tourney text-white/20 text-[10px] uppercase tracking-[0.4em] group-hover:text-white/40 transition-colors">
                                {stat.label}
                            </div>
                            <div className="font-tourney text-3xl md:text-5xl lg:text-6xl text-white tracking-tighter transition-all group-hover:scale-105 group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                                {stat.value}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
