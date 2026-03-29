import { ArrowDown } from 'lucide-react';

export default function HowItWorks() {
    return (
        <div className="min-h-screen bg-[#050505] text-green-500 font-mono p-4 md:p-8 flex flex-col pt-32 select-none">
            {/* Ambient Backgrounds */}
            <div className="fixed top-0 right-0 w-[50vw] h-[50vw] bg-green-500/5 blur-[120px] rounded-full pointer-events-none translate-x-1/2 -translate-y-1/2" />
            
            <div className="max-w-4xl mx-auto w-full relative z-10 flex flex-col gap-12 mt-8 pb-32">
                
                <div className="text-center mb-10">
                    <h1 className="font-tourney text-4xl md:text-5xl text-white uppercase tracking-tighter mb-4">
                        Engine Architecture
                    </h1>
                    <p className="text-white/40 tracking-widest uppercase text-xs">
                        The Three-Phase Node Execution Loop
                    </p>
                </div>

                {/* Flow Container */}
                <div className="flex flex-col items-center gap-6">
                    
                    {/* Step 1: Reset */}
                    <div className="w-full max-w-xl bg-white/5 border border-white/10 p-8 rounded-2xl relative group hover:border-green-500/50 transition-colors duration-500">
                        <div className="absolute -left-3 -top-3 w-8 h-8 rounded-full bg-green-500 text-black flex items-center justify-center font-bold text-sm shadow-[0_0_20px_rgba(34,197,94,0.5)]">
                            1
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2 tracking-wider">env.reset()</h2>
                        <p className="text-white/50 text-sm leading-relaxed">
                            The simulation resets to Day 0. The environment pulls historical market data across defined asset classes, resets the agent's cash reserve to default ($10,000), and clears all holdings to initialize the node fresh.
                        </p>
                    </div>

                    {/* Arrow */}
                    <div className="flex flex-col items-center gap-2 text-white/20 animate-pulse my-2">
                        <div className="w-0.5 h-8 bg-gradient-to-b from-white/20 to-green-500/50" />
                        <ArrowDown className="w-6 h-6 text-green-500/50" />
                    </div>

                    {/* Step 2: Step */}
                    <div className="w-full max-w-xl bg-white/5 border border-white/10 p-8 rounded-2xl relative group hover:border-blue-500/50 transition-colors duration-500">
                        <div className="absolute -left-3 -top-3 w-8 h-8 rounded-full bg-blue-500 text-black flex items-center justify-center font-bold text-sm shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                            2
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2 tracking-wider">agent.step()</h2>
                        <p className="text-white/50 text-sm leading-relaxed">
                            The agent ingests the multi-dimensional observation space (OHLC metrics, Moving Averages, RSI). It runs internal neural estimations and executes an array output vector: <span className="text-blue-400 font-bold">[BUY, SELL, HOLD]</span> directed at the core tickers representing tactical exposure.
                        </p>
                    </div>

                    {/* Arrow */}
                    <div className="flex flex-col items-center gap-2 text-white/20 animate-pulse my-2" style={{ animationDelay: '0.5s' }}>
                        <div className="w-0.5 h-8 bg-gradient-to-b from-white/20 to-purple-500/50" />
                        <ArrowDown className="w-6 h-6 text-purple-500/50" />
                    </div>

                    {/* Step 3: State */}
                    <div className="w-full max-w-xl bg-white/5 border border-white/10 p-8 rounded-2xl relative group hover:border-purple-500/50 transition-colors duration-500">
                        <div className="absolute -left-3 -top-3 w-8 h-8 rounded-full bg-purple-500 text-black flex items-center justify-center font-bold text-sm shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                            3
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2 tracking-wider">env.state() <span className="text-white/30 text-sm font-normal">→ Reward Calculate</span></h2>
                        <p className="text-white/50 text-sm leading-relaxed">
                            The backend processes the orders, accounting for transactional variance (slippage and percentage fees). It mutates the state matrix, shifting the internal timeframe by 1 tick, and triggers an exact cumulative <span className="text-purple-400 font-bold">Reward</span> metric evaluating portfolio delta to drive reinforcement behavior.
                        </p>
                    </div>
                    
                </div>
            </div>
        </div>
    );
}
