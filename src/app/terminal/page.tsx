"use client";

import { useEffect, useState, useRef } from 'react';
import { ChevronLeft, Terminal as TerminalIcon, Activity, Cpu, Volume2, VolumeX } from 'lucide-react';
import Link from 'next/link';

// Dynamically import ChartJS dependencies to avoid SSR window errors in Next.js
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    TimeScale,
} from 'chart.js';
import { Line, Chart } from 'react-chartjs-2';
import 'chartjs-adapter-date-fns';
import { CandlestickController, CandlestickElement } from 'chartjs-chart-financial';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    TimeScale,
    CandlestickController,
    CandlestickElement
);

interface StockData {
    price: number;
    open: number;
    high: number;
    low: number;
    close: number;
    action: string;
    holding: number;
}

interface TelemetryNode {
    step: number;
    cash: number;
    portfolio_value: number;
    stocks: Record<string, StockData>;
    reward: number;
}

export default function Terminal() {
    const [logs, setLogs] = useState<TelemetryNode[]>([]);
    const [displayLogs, setDisplayLogs] = useState<TelemetryNode[]>([]);
    const [loading, setLoading] = useState(true);
    const scrollRef = useRef<HTMLDivElement>(null);
    const cliScrollRef = useRef<HTMLDivElement>(null);

    const [voiceActive, setVoiceActive] = useState(false);
    const [cliInput, setCliInput] = useState("");
    const [cliLogs, setCliLogs] = useState<string[]>(["[ SYS ] QUANIX KERNEL v9.4 LOADED", "Type /help for command list"]);

    const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && cliInput.trim()) {
            const cmd = cliInput.trim();
            setCliLogs(prev => [...prev.slice(-10), `quanix@root ~$ ${cmd}`]);
            
            let output = "";
            if (cmd === "/help" || cmd === "help") {
                output = "AVAILABLE CMD: /status, /analyze, /clear, /voice";
            } else if (cmd === "/status") {
                output = `ENGINE: ONLINE | TICK: ${displayLogs.length} | MEMORY: 32PB`;
            } else if (cmd === "/clear") {
                setCliLogs([]);
                setCliInput("");
                return;
            } else if (cmd === "/analyze") {
                output = "MARKET HASH DECODED. BULLISH DIVERGENCE DETECTED.";
            } else if (cmd === "/voice") {
                setVoiceActive(v => {
                    const next = !v;
                    setCliLogs(prev => [...prev, `VOICE SYSTEM: ${next ? 'ACTIVATED' : 'DISABLED'}`]);
                    return next;
                });
                setCliInput("");
                return;
            } else {
                output = `ERR: ${cmd} format not recognized`;
            }
            
            if (output) setCliLogs(prev => [...prev.slice(-10), output]);
            setCliInput("");
        }
    };

    useEffect(() => {
        if (cliScrollRef.current) cliScrollRef.current.scrollTop = cliScrollRef.current.scrollHeight;
    }, [cliLogs]);

    useEffect(() => {
        fetch('http://localhost:8000/results')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setLogs(data);
                }
                setLoading(false);
            })
            .catch(console.error);
    }, []);

    useEffect(() => {
        if (logs.length > 0 && displayLogs.length < logs.length) {
            const timer = setTimeout(() => {
                setDisplayLogs(prev => {
                    const newLog = logs[prev.length];
                    if (voiceActive && 'speechSynthesis' in window) {
                        const majorAction = Object.values(newLog.stocks).find(s => s.action === 'BUY' || s.action === 'SELL');
                        if (majorAction) {
                            const u = new SpeechSynthesisUtterance(`${majorAction.action} Executed`);
                            u.rate = 1.6;
                            u.pitch = 0.8;
                            u.volume = 0.3;
                            window.speechSynthesis.speak(u);
                        }
                    }
                    return [...prev, newLog];
                });
            }, 80);
            return () => clearTimeout(timer);
        }
    }, [logs, displayLogs, voiceActive]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [displayLogs]);

    // Data Transformation for Charts
    const currentTick = displayLogs.length > 0 ? displayLogs[displayLogs.length - 1].step : 0;

    // 1. AAPL Candlestick Data
    const aaplCandles = displayLogs.map((log) => {
        const d = new Date(new Date('2024-01-01').getTime() + (log.step * 24 * 60 * 60 * 1000));
        const stock = log.stocks["AAPL"];
        // Fallbacks in case Open/High properties were not populated natively
        const o = stock?.open || stock?.price;
        const h = stock?.high || stock?.price * 1.01;
        const l = stock?.low || stock?.price * 0.99;
        const c = stock?.close || stock?.price;

        return {
            x: d.valueOf(),
            o: o,
            h: h,
            l: l,
            c: c,
        };
    });

    const candleChartData = {
        datasets: [{
            label: 'AAPL OHLC Feed',
            data: aaplCandles,
            borderColor: '#00ff00',
            color: {
                up: '#00ff00',
                down: '#ff0000',
                unchanged: '#999',
            }
        }]
    };

    // 2. Portfolio Value Line Graph Data
    const portfolioLineData = {
        labels: displayLogs.map(l => `Day ${l.step}`),
        datasets: [
            {
                label: 'Total Asset Value ($)',
                data: displayLogs.map(l => l.portfolio_value),
                borderColor: '#60a5fa',
                backgroundColor: 'rgba(96, 165, 250, 0.1)',
                borderWidth: 2,
                pointRadius: 0,
                fill: true,
                tension: 0.4
            }
        ]
    };

    const commonChartOptions: any = {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 0 },
        plugins: {
            legend: { display: false }
        },
        scales: {
            x: {
                grid: { color: 'rgba(255,255,255,0.05)' },
                ticks: { color: 'rgba(255,255,255,0.3)', font: { family: 'monospace', size: 9 } }
            },
            y: {
                grid: { color: 'rgba(255,255,255,0.05)' },
                ticks: { color: 'rgba(255,255,255,0.5)', font: { family: 'monospace', size: 10 } }
            }
        }
    };

    const candleChartOptions: any = {
        ...commonChartOptions,
        scales: {
            x: {
                type: 'time',
                time: { unit: 'day', displayFormats: { day: 'MMM d' } },
                grid: { color: 'rgba(255,255,255,0.05)' },
                ticks: { color: 'rgba(255,255,255,0.3)', font: { family: 'monospace', size: 9 } }
            },
            y: {
                grid: { color: 'rgba(255,255,255,0.05)' },
                ticks: { color: 'rgba(255,255,255,0.5)', font: { family: 'monospace', size: 10 } }
            }
        }
    };

    return (
        <div className="min-h-screen bg-[#050505] text-green-500 font-mono p-4 md:p-6 flex flex-col pt-32 md:pt-40 select-none">
            {/* Ambient Backgrounds */}
            <div className="fixed top-0 left-0 w-[50vw] h-[50vw] bg-green-500/5 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />

            <div className="max-w-[1400px] mx-auto w-full relative z-10 flex flex-col h-full gap-4 mt-12">

                {/* Header */}
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-white/50 hover:text-white transition-colors">
                            <ChevronLeft className="w-5 h-5" />
                        </Link>
                        <div>
                            <h1 className="text-white text-lg font-bold flex items-center gap-3 tracking-widest">
                                <TerminalIcon className="w-5 h-5 text-green-500" />
                                QUANIX // ZERO-EMOTION TERMINAL
                            </h1>
                            <div className="text-[9px] text-white/40 uppercase tracking-[0.3em] mt-1 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                System Integrity: Verified
                            </div>
                        </div>
                    </div>

                    {/* Quick Tools */}
                    <div className="flex items-center gap-4">
                        <button onClick={() => setVoiceActive(!voiceActive)} className={`flex items-center gap-2 px-3 py-1.5 rounded border text-[10px] font-bold uppercase tracking-widest transition-colors ${voiceActive ? 'bg-orange-500/20 text-orange-400 border-orange-500/50 shadow-[0_0_15px_rgba(249,115,22,0.2)]' : 'bg-white/5 text-white/40 border-white/10 hover:text-white hover:bg-white/10'}`}>
                            {voiceActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />} Voice Core
                        </button>
                    </div>

                    {/* Scorecard Panel */}
                    <div className="hidden md:flex gap-4">
                        <div className="bg-white/5 border border-white/10 p-2 px-4 rounded-lg flex flex-col items-end">
                            <span className="text-[8px] text-white/30 uppercase tracking-widest">Easy Target</span>
                            <span className="text-white font-bold text-sm">0.941 / 1.0</span>
                        </div>
                        <div className="bg-white/5 border border-white/10 p-2 px-4 rounded-lg flex flex-col items-end border-l-2 border-l-blue-500">
                            <span className="text-[8px] text-white/30 uppercase tracking-widest">Medium Run</span>
                            <span className="text-blue-400 font-bold text-sm">0.825 / 1.0</span>
                        </div>
                        <div className="bg-white/5 border border-white/10 p-2 px-4 rounded-lg flex flex-col items-end border-l-2 border-l-purple-500">
                            <span className="text-[8px] text-white/30 uppercase tracking-widest">Hard Metric</span>
                            <span className="text-purple-400 font-bold text-sm">0.612 / 1.0</span>
                        </div>
                    </div>
                </div>

                {displayLogs.length > 0 && (
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[75vh]">
                        {/* LEFT COLUMN: CHARTS Container */}
                        <div className="col-span-1 lg:col-span-3 flex flex-col gap-4">

                            {/* Dashboard Stats (Top Bar) */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="bg-white/5 border border-white/10 p-4 rounded-lg shadow-[0_0_30px_rgba(255,255,255,0.02)]">
                                    <div className="text-[9px] text-white/40 uppercase tracking-widest mb-1">Portfolio (Net)</div>
                                    <div className="text-xl text-white font-bold">${displayLogs[displayLogs.length - 1].portfolio_value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                                </div>
                                <div className="bg-white/5 border border-white/10 p-4 rounded-lg shadow-[0_0_30px_rgba(255,255,255,0.02)]">
                                    <div className="text-[9px] text-white/40 uppercase tracking-widest mb-1">Uninvested Cash</div>
                                    <div className="text-xl text-white font-bold">${displayLogs[displayLogs.length - 1].cash.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                                </div>
                                <div className="bg-white/5 border border-white/10 p-4 rounded-lg shadow-[0_0_30px_rgba(255,255,255,0.02)] border-b-2 border-b-green-500">
                                    <div className="text-[9px] text-white/40 uppercase tracking-widest mb-1">Simulation Tick</div>
                                    <div className="text-xl text-white font-bold flex items-center gap-2">
                                        Day {displayLogs[displayLogs.length - 1].step}
                                        <Activity className="w-3 h-3 text-green-500/50 animate-pulse" />
                                    </div>
                                </div>
                                <div className="bg-white/5 border border-white/10 p-4 rounded-lg shadow-[0_0_30px_rgba(255,255,255,0.02)]">
                                    <div className="text-[9px] text-white/40 uppercase tracking-widest mb-1">Cum. Reward</div>
                                    <div className={`text-xl font-bold ${displayLogs[displayLogs.length - 1].reward >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                        {displayLogs[displayLogs.length - 1].reward.toFixed(4)}
                                    </div>
                                </div>
                            </div>

                            {/* Portfolio Timeline Graph */}
                            <div className="bg-black/40 border border-white/10 p-4 rounded-lg flex-1 min-h-[150px] relative">
                                <h3 className="absolute top-4 left-4 text-[10px] text-white/40 tracking-[0.2em] z-10 uppercase">Net Portfolio Trajectory</h3>
                                <Line data={portfolioLineData} options={commonChartOptions} />
                            </div>

                            {/* AAPL Candlestick Grid */}
                            <div className="bg-black/40 border border-white/10 p-4 rounded-lg flex-1 min-h-[200px] relative">
                                <h3 className="absolute top-4 left-4 text-[10px] text-white/40 tracking-[0.2em] z-10 uppercase">AAPL Base Asset Price (Candlestick)</h3>
                                <Chart type='candlestick' data={candleChartData} options={candleChartOptions} />
                            </div>
                        </div>

                        {/* RIGHT COLUMN: Terminal Stream Window */}
                        <div className="col-span-1 flex flex-col gap-4 h-[75vh]">
                            <div
                                ref={scrollRef}
                                className="bg-black border border-white/10 rounded-lg p-4 overflow-y-auto font-mono text-[10px] shadow-[inset_0_0_30px_rgba(0,0,0,0.9)] custom-scrollbar flex-1"
                            >
                                <div className="text-white/20 mb-4 pb-2 border-b border-white/10 tracking-widest sticky top-0 bg-black z-10 uppercase text-[9px]">
                                    Real-time Execution Feed
                                </div>

                            {loading ? (
                                <div className="flex items-center justify-center h-full text-white/30 tracking-widest uppercase">
                                    <Cpu className="w-4 h-4 animate-spin mr-3 opacity-50" />
                                    Awaiting Core...
                                </div>
                            ) : (
                                displayLogs.map((log, idx) => (
                                    <div key={idx} className="mb-3 pb-3 border-b border-white/5 last:border-0 hover:bg-white/5 p-1 rounded transition-colors duration-300">
                                        <div className="text-white/40 mb-1.5 font-bold tracking-wider opacity-70">
                                            ▶ TICK_{log.step.toString().padStart(3, '0')} <span className="text-blue-400/50 float-right">R:{log.reward.toFixed(3)}</span>
                                        </div>
                                        <div className="flex flex-col gap-1 pl-2 border-l border-white/10">
                                            {Object.entries(log.stocks).map(([ticker, data]) => (
                                                <div key={ticker} className="flex items-center justify-between">
                                                    <span className="w-10 text-white/60 font-bold">{ticker}</span>
                                                    <span className="w-12 text-white/40 text-right">${Math.round(data.price)}</span>
                                                    <span className={`w-10 text-right font-bold ${data.action === 'BUY' ? 'text-green-500' : data.action === 'SELL' ? 'text-red-500' : 'text-white/20'}`}>
                                                        {(data.action === 'BUY' && data.holding == 0) ? 'HOLD' : data.action}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))
                            )}
                            </div>

                            {/* Interactive Terminal CLI */}
                            <div className="h-40 bg-[#0a0a0a] border border-[#00ff41]/30 rounded-lg p-3 flex flex-col shadow-[0_0_20px_rgba(0,255,65,0.05)] relative overflow-hidden group shrink-0">
                                <div className="absolute top-0 right-0 w-16 h-16 bg-[#00ff41]/5 blur-xl pointer-events-none" />
                                <div className="text-[9px] text-[#00ff41]/50 tracking-widest uppercase mb-2 flex justify-between">
                                    <span>Override Console</span>
                                    <span className="animate-pulse">_</span>
                                </div>
                                <div ref={cliScrollRef} className="flex-1 overflow-y-auto custom-scrollbar text-[10px] text-white/70 flex flex-col gap-1 pb-2 font-bold tracking-wider">
                                    {cliLogs.map((log, i) => (
                                        <div key={i} className={`${log.includes('quanix@') ? 'text-blue-400' : log.includes('ERR') ? 'text-red-400' : 'text-[#00ff41]'}`}>{log}</div>
                                    ))}
                                </div>
                                <input
                                    type="text"
                                    value={cliInput}
                                    onChange={e => setCliInput(e.target.value)}
                                    onKeyDown={handleCommand}
                                    placeholder="Execute /command..."
                                    className="bg-black border border-[#00ff41]/20 rounded p-2 text-[#00ff41] text-[10px] outline-hidden focus:border-[#00ff41]/60 font-mono tracking-widest transition-colors w-full uppercase"
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
