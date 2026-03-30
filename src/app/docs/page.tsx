import { FileText, Code2, Database, TerminalSquare } from 'lucide-react';

export default function Docs() {
    return (
        <div className="min-h-screen bg-[#050505] text-white font-mono p-4 md:p-8 flex flex-col pt-32 select-none">
            {/* Ambient Backgrounds */}
            <div className="fixed top-0 left-[-20vw] w-[40vw] h-[40vw] bg-green-500/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2" />

            <div className="max-w-5xl mx-auto w-full relative z-10 flex flex-col gap-12 mt-8 pb-32">

                <div className="mb-10 flex items-center gap-4 border-b border-white/10 pb-8">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                        <FileText className="w-8 h-8 text-white/50" />
                    </div>
                    <div>
                        <h1 className="font-tourney text-3xl md:text-5xl uppercase tracking-tighter mb-2">
                            API Reference
                        </h1>
                        <p className="text-white/40 tracking-widest uppercase text-xs">
                            Integrating external models with OpenEnv
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* Sidebar Nav */}
                    <div className="col-span-1 hidden md:flex flex-col gap-2">
                        <div className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold mb-4">Core API</div>
                        <a href="#reset" className="text-sm text-white/60 hover:text-green-500 transition-colors py-1 cursor-pointer">env.reset()</a>
                        <a href="#step" className="text-sm text-white/60 hover:text-blue-500 transition-colors py-1 cursor-pointer">env.step()</a>
                        <a href="#state" className="text-sm text-white/60 hover:text-purple-500 transition-colors py-1 cursor-pointer">env.state()</a>

                        <div className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold mt-8 mb-4">Definitions</div>
                        <a href="#spaces" className="text-sm text-white/60 hover:text-white transition-colors py-1 cursor-pointer">Action Space</a>
                        <a href="#observations" className="text-sm text-white/60 hover:text-white transition-colors py-1 cursor-pointer">Observation Space</a>
                    </div>

                    {/* Main Documentation Body */}
                    <div className="col-span-1 md:col-span-3 flex flex-col gap-16">

                        {/* reset() */}
                        <section id="reset" className="scroll-mt-32">
                            <h2 className="flex items-center gap-3 text-2xl font-bold text-green-500 mb-4 tracking-wider">
                                <Code2 className="w-5 h-5 text-green-500/50" /> reset()
                            </h2>
                            <p className="text-white/60 leading-relaxed mb-6 text-sm">
                                Re-initializes the simulation back to the start date of the active execution window, flushing existing active positions and restoring internal capital variables.
                            </p>
                            <div className="bg-black/80 border border-green-500/20 rounded-lg p-5 overflow-x-auto shadow-[inset_0_0_20px_rgba(0,0,0,1)]">
                                <pre className="text-sm"><code className="language-python">
                                    <span className="text-blue-400">def</span> <span className="text-yellow-200">reset</span>(<span className="text-orange-300">self</span>, seed: <span className="text-green-300">int</span> = <span className="text-purple-400">None</span>) -&gt; <span className="text-green-300">tuple</span>[np.ndarray, <span className="text-green-300">dict</span>]:
                                    <span className="text-green-600"># Reset capital allocation</span>
                                    <span className="text-orange-300">self</span>.current_balance = <span className="text-orange-300">self</span>.initial_balance
                                    <span className="text-orange-300">self</span>.holdings = &#123;ticker: <span className="text-purple-400">0</span> <span className="text-blue-400">for</span> ticker <span className="text-blue-400">in</span> <span className="text-orange-300">self</span>.tickers&#125;

                                    <span className="text-orange-300">self</span>.current_step = <span className="text-purple-400">0</span>
                                    <span className="text-blue-400">return</span> <span className="text-orange-300">self</span>.state(), &#123;&#125;
                                </code></pre>
                            </div>
                        </section>

                        {/* step() */}
                        <section id="step" className="scroll-mt-32">
                            <h2 className="flex items-center gap-3 text-2xl font-bold text-blue-500 mb-4 tracking-wider">
                                <TerminalSquare className="w-5 h-5 text-blue-500/50" /> step(action)
                            </h2>
                            <p className="text-white/60 leading-relaxed mb-6 text-sm">
                                Advances the environment to the next tick evaluating the given algorithm's action array, executing orders against slippage, updating prices, and calculating reward deltas.
                            </p>
                            <div className="bg-black/80 border border-blue-500/20 rounded-lg p-5 overflow-x-auto shadow-[inset_0_0_20px_rgba(0,0,0,1)]">
                                <pre className="text-sm"><code className="language-python">
                                    <span className="text-blue-400">def</span> <span className="text-yellow-200">step</span>(<span className="text-orange-300">self</span>, action_vector: np.ndarray) -&gt; <span className="text-green-300">tuple</span>:
                                    <span className="text-orange-300">self</span>._process_orders(action_vector)
                                    <span className="text-orange-300">self</span>.current_step += <span className="text-purple-400">1</span>

                                    obs = <span className="text-orange-300">self</span>.state()
                                    reward = <span className="text-orange-300">self</span>._compute_reward()
                                    done = <span className="text-orange-300">self</span>.current_step &gt;= <span className="text-orange-300">self</span>.max_steps

                                    <span className="text-blue-400">return</span> obs, reward, done, False, &#123;&#125;
                                </code></pre>
                            </div>
                        </section>

                        {/* Spaces */}
                        <section id="spaces" className="scroll-mt-32">
                            <h2 className="flex items-center gap-3 text-2xl font-bold text-white mb-6 tracking-wider">
                                <Database className="w-5 h-5 text-white/50" /> Vector Topology
                            </h2>

                            <h3 className="text-sm text-white/40 uppercase tracking-[0.2em] font-bold mb-3 border-b border-white/10 pb-2">Action Space</h3>
                            <div className="overflow-x-auto mb-10">
                                <table className="w-full text-left text-sm text-white/60 border-collapse">
                                    <thead>
                                        <tr className="border-b border-white/10 text-white/50 uppercase text-[10px] tracking-widest">
                                            <th className="py-3 px-4 font-normal">Index</th>
                                            <th className="py-3 px-4 font-normal">Action Type</th>
                                            <th className="py-3 px-4 font-normal">Execution Result</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5 border-b border-white/10">
                                        <tr className="hover:bg-white/5 transition-colors">
                                            <td className="py-3 px-4 font-bold text-white/80">0</td>
                                            <td className="py-3 px-4 text-green-400 font-bold">BUY</td>
                                            <td className="py-3 px-4">Utilizes 10% of cash reserve to acquire fractional shares.</td>
                                        </tr>
                                        <tr className="hover:bg-white/5 transition-colors">
                                            <td className="py-3 px-4 font-bold text-white/80">1</td>
                                            <td className="py-3 px-4 text-red-400 font-bold">SELL</td>
                                            <td className="py-3 px-4">Liquidates 10% of currently held shares back to liquid cash.</td>
                                        </tr>
                                        <tr className="hover:bg-white/5 transition-colors">
                                            <td className="py-3 px-4 font-bold text-white/80">2</td>
                                            <td className="py-3 px-4 text-white/40 font-bold">HOLD</td>
                                            <td className="py-3 px-4">Pass tick. No liquidity shift initiated.</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h3 className="text-sm text-white/40 uppercase tracking-[0.2em] font-bold mb-3 border-b border-white/10 pb-2">Observation Space</h3>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm text-white/60 border-collapse">
                                    <thead>
                                        <tr className="border-b border-white/10 text-white/50 uppercase text-[10px] tracking-widest">
                                            <th className="py-3 px-4 font-normal">Structure</th>
                                            <th className="py-3 px-4 font-normal">Shape</th>
                                            <th className="py-3 px-4 font-normal">Features (Per Asset)</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5 border-b border-white/10">
                                        <tr className="hover:bg-white/5 transition-colors">
                                            <td className="py-4 px-4 align-top">
                                                <div className="font-mono text-purple-400 mb-1">Box()</div>
                                                <div className="text-xs">Continuous float metrics.</div>
                                            </td>
                                            <td className="py-4 px-4 align-top">
                                                <code className="text-blue-300 bg-blue-500/10 px-2 py-0.5 rounded">1 + (N_ASSETS * 5)</code>
                                            </td>
                                            <td className="py-4 px-4">
                                                <ul className="list-disc pl-4 space-y-2 text-xs">
                                                    <li>[0]: Universal Cash Balance</li>
                                                    <li>[1]: Ticker Price (<span className="text-white">OHLC Close</span>)</li>
                                                    <li>[2]: Current Holding Quantities</li>
                                                    <li>[3]: Moving Average (5-day slope)</li>
                                                    <li>[4]: Moving Average (20-day slope)</li>
                                                    <li>[5]: RSI Indicator Momentum</li>
                                                </ul>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                        </section>

                    </div>
                </div>

            </div>
        </div>
    );
}
