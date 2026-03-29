import { BarChart2, ShieldAlert, TrendingUp } from 'lucide-react';

export default function Leaderboard() {
    return (
        <div className="min-h-screen bg-[#050505] text-white font-mono p-4 md:p-8 flex flex-col pt-32 select-none">
            {/* Ambient Backgrounds */}
            <div className="fixed top-0 left-1/2 w-[70vw] h-[50vw] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
            
            <div className="max-w-6xl mx-auto w-full relative z-10 flex flex-col gap-12 mt-8 pb-32">
                
                <div className="text-center mb-10">
                    <h1 className="font-tourney text-4xl md:text-5xl uppercase tracking-tighter mb-4">
                        Optimization Leaderboard
                    </h1>
                    <p className="text-white/40 tracking-widest uppercase text-xs">
                        ZeroEmotion Algorithmic Benchmark Testing
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Easy Node */}
                    <div className="bg-black border flex flex-col justify-between border-green-500/20 p-8 rounded-2xl shadow-[0_0_40px_rgba(34,197,94,0.05)] hover:shadow-[0_0_60px_rgba(34,197,94,0.15)] transition-all duration-500 group relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-green-500/50" />
                        <div>
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-xl font-bold uppercase tracking-widest text-green-500">Tier: Easy</h2>
                                <span className="px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-[10px] font-bold">1 Stock</span>
                            </div>

                            <div className="mb-8">
                                <div className="flex justify-between text-xs text-white/50 mb-2 font-bold tracking-widest">
                                    <span>Engine Score</span>
                                    <span className="text-white">0.941 / 1.0</span>
                                </div>
                                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                    <div className="w-[94%] h-full bg-green-500 shadow-[0_0_10px_#22c55e]" />
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 text-white/40 text-[10px] tracking-widest uppercase"><TrendingUp className="w-3 h-3 text-green-500"/> Return %</span>
                                    <span className="text-white font-bold text-sm">+18.42%</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 text-white/40 text-[10px] tracking-widest uppercase"><BarChart2 className="w-3 h-3 text-blue-500"/> Sharpe Ratio</span>
                                    <span className="text-white font-bold text-sm">2.14</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 text-white/40 text-[10px] tracking-widest uppercase"><ShieldAlert className="w-3 h-3 text-red-500"/> Max Drawdown</span>
                                    <span className="text-white font-bold text-sm">-4.10%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Medium Node */}
                    <div className="bg-black border flex flex-col justify-between border-blue-500/20 p-8 rounded-2xl shadow-[0_0_50px_rgba(59,130,246,0.1)] hover:shadow-[0_0_80px_rgba(59,130,246,0.2)] transition-all duration-500 group relative overflow-hidden scale-105 z-10">
                        <div className="absolute top-0 left-0 w-full h-1 bg-blue-500" />
                        <div className="absolute inset-0 bg-blue-500/5 pointer-events-none" />
                        <div>
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-xl font-bold uppercase tracking-widest text-blue-400">Tier: Medium</h2>
                                <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-[10px] font-bold animate-pulse shadow-[0_0_15px_rgba(59,130,246,0.5)] border border-blue-500/30">CURRENT RUN</span>
                            </div>

                            <div className="mb-8">
                                <div className="flex justify-between text-xs text-white/50 mb-2 font-bold tracking-widest">
                                    <span>Engine Score</span>
                                    <span className="text-white">0.825 / 1.0</span>
                                </div>
                                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                    <div className="w-[82%] h-full bg-blue-500 shadow-[0_0_10px_#3b82f6] group-hover:w-[84%] transition-all duration-1000" />
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 text-white/40 text-[10px] tracking-widest uppercase"><TrendingUp className="w-3 h-3 text-green-500"/> Return %</span>
                                    <span className="text-white font-bold text-sm">+24.81%</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 text-white/40 text-[10px] tracking-widest uppercase"><BarChart2 className="w-3 h-3 text-blue-500"/> Sharpe Ratio</span>
                                    <span className="text-white font-bold text-sm">1.88</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 text-white/40 text-[10px] tracking-widest uppercase"><ShieldAlert className="w-3 h-3 text-red-500"/> Max Drawdown</span>
                                    <span className="text-white font-bold text-sm">-12.04%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Hard Node */}
                    <div className="bg-black border flex flex-col justify-between border-purple-500/20 p-8 rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.05)] hover:shadow-[0_0_60px_rgba(168,85,247,0.15)] transition-all duration-500 group relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-purple-500/50" />
                        <div>
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-xl font-bold uppercase tracking-widest text-purple-400">Tier: Hard</h2>
                                <span className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full text-[10px] font-bold">7 Stocks + Shorts</span>
                            </div>

                            <div className="mb-8">
                                <div className="flex justify-between text-xs text-white/50 mb-2 font-bold tracking-widest">
                                    <span>Engine Score</span>
                                    <span className="text-white">0.612 / 1.0</span>
                                </div>
                                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                    <div className="w-[61%] h-full bg-purple-500 shadow-[0_0_10px_#a855f7]" />
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 text-white/40 text-[10px] tracking-widest uppercase"><TrendingUp className="w-3 h-3 text-green-500"/> Return %</span>
                                    <span className="text-white font-bold text-sm">+41.22%</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 text-white/40 text-[10px] tracking-widest uppercase"><BarChart2 className="w-3 h-3 text-blue-500"/> Sharpe Ratio</span>
                                    <span className="text-white font-bold text-sm">1.15</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 text-white/40 text-[10px] tracking-widest uppercase"><ShieldAlert className="w-3 h-3 text-red-500"/> Max Drawdown</span>
                                    <span className="text-white font-bold text-sm">-28.91%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
