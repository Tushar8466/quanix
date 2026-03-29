"use client";

import { useEffect, useState } from 'react';
import { ChevronLeft, Play, Square, RotateCcw, Trophy, Skull } from 'lucide-react';
import Link from 'next/link';

interface AgentStats {
    id: string;
    name: string;
    strategy: string;
    color: string;
    portfolio: number;
    trades: number;
    winRate: number;
    sharpe: number;
    returns: number[];
}

export default function ArenaPage() {
    const [loading, setLoading] = useState(true);
    const [battleActive, setBattleActive] = useState(false);
    const [tick, setTick] = useState(0);
    const [speed, setSpeed] = useState(1);
    const [episodeLength, setEpisodeLength] = useState(60);
    const [winner, setWinner] = useState<AgentStats | null>(null);

    // Initial state
    const createAgents = (): AgentStats[] => [
        { id: 'alpha', name: 'AGENT ALPHA', strategy: 'MOMENTUM TRADER', color: '#00ff41', portfolio: 10000, trades: 0, winRate: 0, sharpe: 0, returns: [] },
        { id: 'beta', name: 'AGENT BETA', strategy: 'MEAN REVERSION', color: '#00d4ff', portfolio: 10000, trades: 0, winRate: 0, sharpe: 0, returns: [] },
        { id: 'gamma', name: 'AGENT GAMMA', strategy: 'TREND FOLLOWER', color: '#ff00ff', portfolio: 10000, trades: 0, winRate: 0, sharpe: 0, returns: [] },
        { id: 'delta', name: 'AGENT DELTA', strategy: 'RANDOM WALKER', color: '#ff3131', portfolio: 10000, trades: 0, winRate: 0, sharpe: 0, returns: [] }
    ];

    const [agents, setAgents] = useState<AgentStats[]>(createAgents());
    const [tradeLog, setTradeLog] = useState<any[]>([]);

    useEffect(() => {
        setTimeout(() => setLoading(false), 500);
    }, []);

    useEffect(() => {
        if (!battleActive || tick >= episodeLength) {
            if (tick >= episodeLength && !winner && agents.length > 0) {
                // Determine winner
                const sorted = [...agents].sort((a,b) => b.portfolio - a.portfolio);
                setWinner(sorted[0]);
                setBattleActive(false);
            }
            return;
        }

        const interval = setTimeout(() => {
            setTick(t => t + 1);

            const updatedAgents = agents.map(a => {
                const vol = a.id === 'delta' ? 0.05 : 0.02; // Delta is random walker
                const change = a.portfolio * (Math.random() * (vol * 2) - vol) * (a.id === 'alpha' ? 1.05 : 1);
                const newPort = a.portfolio + change;
                const newReturns = [...a.returns, change];
                
                // Calculate simple mock sharpe
                const retMean = newReturns.reduce((acc, r) => acc + r, 0) / newReturns.length;
                const mockSharpe = Math.abs(retMean) / (vol * 100) || 0;

                return {
                    ...a,
                    portfolio: newPort,
                    trades: a.trades + (Math.random() > 0.3 ? 1 : 0),
                    winRate: Math.min(100, Math.max(0, 50 + (change > 0 ? 5 : -5))),
                    sharpe: parseFloat(mockSharpe.toFixed(2)),
                    returns: newReturns
                };
            });

            setAgents(updatedAgents);

            if (Math.random() > 0.5) {
                const ac = ['BUY', 'SELL', 'HOLD'];
                const tk = ['AAPL', 'TSLA', 'GOOGL'];
                setTradeLog(prev => [{
                    tick: tick + 1,
                    alpha: { t: tk[Math.floor(Math.random()*3)], a: ac[Math.floor(Math.random()*3)] },
                    beta: { t: tk[Math.floor(Math.random()*3)], a: ac[Math.floor(Math.random()*3)] },
                    gamma: { t: tk[Math.floor(Math.random()*3)], a: ac[Math.floor(Math.random()*3)] },
                    delta: { t: tk[Math.floor(Math.random()*3)], a: ac[Math.floor(Math.random()*3)] }
                }, ...prev.slice(0, 19)]);
            }

        }, 200 / speed);

        return () => clearTimeout(interval);
    }, [battleActive, tick, agents, episodeLength, speed, winner]);

    const resetBattle = () => {
        setBattleActive(false);
        setTick(0);
        setAgents(createAgents());
        setTradeLog([]);
        setWinner(null);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#000000] text-[#ff3131] font-mono flex items-center justify-center p-4">
                <div className="flex flex-col items-center">
                    <Trophy className="w-10 h-10 animate-spin opacity-50 mb-4" />
                    <span className="uppercase tracking-[0.3em] font-bold animate-pulse text-sm">INITIALIZING ARENA...</span>
                </div>
            </div>
        );
    }

    const sortedAgents = [...agents].sort((a,b) => b.portfolio - a.portfolio);
    const maxPortfolio = Math.max(...agents.map(a => a.portfolio), 10001);

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white font-mono p-4 md:p-8 flex flex-col pt-32 select-none relative overflow-hidden">
            {/* Ambient Backgrounds */}
            <div className="fixed top-0 left-1/2 w-[70vw] h-[50vw] bg-[#ff3131]/5 blur-[150px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 z-0" />
            
            <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col gap-8 pb-32 mt-12">
                
                {/* SECTION 1: HEADER */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-[#ff3131]/20 pb-4">
                    <div>
                        <Link href="/" className="inline-flex items-center gap-2 text-[#ff3131]/60 hover:text-[#ff3131] tracking-widest text-[10px] uppercase font-bold mb-4 transition-colors">
                            <ChevronLeft className="w-4 h-4" /> Return Home
                        </Link>
                        <h1 className="font-tourney text-4xl md:text-5xl text-white uppercase tracking-tighter drop-shadow-[0_0_20px_rgba(255,49,49,0.3)]">
                            Agent Battle Arena
                        </h1>
                        <p className="text-[#ff3131] font-bold tracking-widest uppercase text-xs mt-1 animate-pulse">
                            4 Agents. 1 Market. Zero Mercy.
                        </p>
                    </div>

                    <div className="mt-6 md:mt-0 flex gap-4 text-[10px] uppercase tracking-widest bg-black/40 p-3 rounded-lg border border-[#ff3131]/20 items-center">
                        <div className="text-white/50 border-r border-[#ff3131]/20 pr-4">Episode Tick: <strong className="text-white text-base ml-2">{tick} / {episodeLength}</strong></div>
                        <button onClick={() => setBattleActive(!battleActive)} disabled={!!winner} className={`px-4 py-2 font-bold rounded flex items-center gap-2 transition-all ${battleActive ? 'bg-black text-[#ff3131] border border-[#ff3131]' : 'bg-[#ff3131] text-black border border-[#ff3131] hover:shadow-[0_0_20px_rgba(255,49,49,0.5)]'}`}>
                            {battleActive ? <Square className="w-3 h-3"/> : <Play className="w-3 h-3"/>} {battleActive ? 'PAUSE' : 'START BATTLE'}
                        </button>
                    </div>
                </div>

                {/* SECTION 2: AGENT CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                    {agents.map((agent) => {
                        const ret = ((agent.portfolio - 10000)/10000)*100;
                        return (
                            <div key={agent.id} className="bg-black/40 border p-5 rounded-xl backdrop-blur-md relative overflow-hidden group hover:-translate-y-1 transition-transform" style={{ borderColor: `${agent.color}40` }}>
                                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-current to-transparent opacity-10 blur-xl" style={{ color: agent.color }} />
                                
                                <div className="text-[10px] font-black tracking-[0.2em] mb-1" style={{ color: agent.color }}>{agent.name}</div>
                                <div className="text-[8px] text-white/50 tracking-widest uppercase mb-4 border-b border-white/10 pb-2">{agent.strategy}</div>
                                
                                <div className="text-2xl font-black text-white mb-1 drop-shadow-md">
                                    ${agent.portfolio.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                                </div>
                                
                                <div className={`text-[11px] font-bold ${ret >= 0 ? 'text-[#00ff41]' : 'text-[#ff3131]'}`}>
                                    {ret >= 0 ? '+' : ''}{ret.toFixed(2)}% Return
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* SECTION 6: CONTROLS & SETTINGS */}
                <div className="bg-black/60 border border-[#1a1a1a] p-4 rounded-xl flex flex-wrap gap-6 items-center">
                    <button onClick={resetBattle} className="flex items-center gap-2 px-4 py-1.5 bg-neutral-900 border border-neutral-700 rounded text-neutral-400 font-bold uppercase text-[10px] tracking-widest hover:text-white">
                        <RotateCcw className="w-3 h-3" /> Reset Engine
                    </button>
                    
                    <div className="flex items-center gap-3">
                        <span className="text-[10px] uppercase text-white/40 font-bold tracking-widest">Speed:</span>
                        <div className="flex border border-neutral-800 rounded p-1">
                            {[1, 2, 5].map(s => (
                                <button key={s} onClick={() => setSpeed(s)} className={`px-2 py-0.5 text-[9px] font-bold rounded ${speed === s ? 'bg-[#ff3131]/20 text-[#ff3131]' : 'text-neutral-500 hover:text-white'}`}>
                                    {s}x
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                        <span className="text-[10px] uppercase text-white/40 font-bold tracking-widest">Length:</span>
                        <div className="flex border border-neutral-800 rounded p-1">
                            {[30, 60, 90].map(l => (
                                <button key={l} disabled={battleActive} onClick={() => setEpisodeLength(l)} className={`px-2 py-0.5 text-[9px] font-bold rounded ${episodeLength === l ? 'bg-[#ff3131]/20 text-[#ff3131]' : 'text-neutral-500'} ${battleActive && 'opacity-50 cursor-not-allowed'}`}>
                                    {l}D
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* SECTION 3: LIVE RACE */}
                <div className="bg-black/40 border border-[#ff3131]/20 rounded-xl p-6 relative overflow-hidden backdrop-blur-md">
                    <h3 className="text-[10px] text-white/40 uppercase tracking-[0.3em] mb-6 font-bold flex items-center gap-2"><Trophy className="w-3 h-3 text-yellow-500"/> Live Protocol Race Tracking</h3>
                    
                    <div className="flex flex-col gap-4">
                        {sortedAgents.map((agent, index) => {
                            const width = (agent.portfolio / maxPortfolio) * 100;
                            const isLeader = index === 0;
                            const isLoser = index === 3;
                            return (
                                <div key={agent.id} className="relative flex items-center h-8">
                                    <div className="w-32 flex-shrink-0 text-[9px] font-bold tracking-widest z-10 flex items-center gap-2 drop-shadow-md" style={{ color: agent.color }}>
                                        #{index + 1} {agent.name.split(' ')[1]}
                                        {isLeader && <Trophy className="w-3 h-3 text-yellow-500" />}
                                        {isLoser && <Skull className="w-3 h-3 text-[#ff3131]/50" />}
                                    </div>
                                    <div className="flex-1 bg-neutral-900 h-2 rounded-full overflow-hidden ml-4 shadow-inner">
                                        <div 
                                            className="h-full rounded-full transition-all duration-300 ease-linear relative"
                                            style={{ width: `${width}%`, backgroundColor: agent.color, boxShadow: `0 0 10px ${agent.color}` }}
                                        >
                                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-[200%] bg-white/30 skew-x-[-20deg]" />
                                        </div>
                                    </div>
                                    <div className="w-24 text-right text-[10px] font-bold text-white pl-4 drop-shadow-md">
                                        ${agent.portfolio.toLocaleString(undefined, {maximumFractionDigits:0})}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* SECTION 5: BATTLE STATS TABLE */}
                    <div className="bg-black/40 border border-[#1a1a1a] rounded-xl p-1 overflow-hidden backdrop-blur-md">
                        <table className="w-full text-left text-[9px] uppercase tracking-wider">
                            <thead className="text-white/40 bg-black/80 font-bold border-b border-[#1a1a1a]">
                                <tr>
                                    <th className="p-3">Agent</th>
                                    <th className="p-3">Return</th>
                                    <th className="p-3">Win Rate</th>
                                    <th className="p-3">Sharpe</th>
                                    <th className="p-3">Trades</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sortedAgents.map(a => {
                                    const ret = ((a.portfolio - 10000)/10000)*100;
                                    return (
                                        <tr key={a.id} className="border-b border-[#1a1a1a] last:border-0 hover:bg-white/5 transition-colors">
                                            <td className="p-3 font-bold" style={{ color: a.color }}>{a.name.split(' ')[1]}</td>
                                            <td className={`p-3 font-bold ${ret >= 0 ? 'text-[#00ff41]' : 'text-[#ff3131]'}`}>{ret >= 0 ? '+' : ''}{ret.toFixed(2)}%</td>
                                            <td className="p-3 text-white/70">{a.winRate.toFixed(1)}%</td>
                                            <td className="p-3 text-white/70">{a.sharpe}</td>
                                            <td className="p-3 text-white/50">{a.trades}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* SECTION 4: BATTLE TRADE LOG */}
                    <div className="bg-black/60 border border-[#1a1a1a] rounded-xl p-4 overflow-hidden backdrop-blur-md flex flex-col h-64 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
                        <div className="text-[8px] text-white/30 uppercase tracking-[0.2em] mb-3 pb-2 border-b border-white/5 font-bold flex gap-4">
                            <div className="w-8">Tick</div>
                            {agents.map(a => <div key={a.id} className="flex-1" style={{color: a.color}}>{a.name.split(' ')[1]}</div>)}
                        </div>
                        <div className="overflow-y-auto custom-scrollbar flex-1 text-[8px] font-bold">
                            {tradeLog.map((log, i) => (
                                <div key={i} className="flex gap-4 mb-2 opacity-80 hover:opacity-100">
                                    <div className="w-8 text-neutral-600">t{log.tick.toString().padStart(3, '0')}</div>
                                    {agents.map(a => {
                                        const action = log[a.id]?.a;
                                        return (
                                            <div key={a.id} className="flex-1 flex gap-1">
                                                <span className="text-white/40">{log[a.id]?.t}</span>
                                                <span className={action === 'BUY' ? 'text-[#00ff41]' : action === 'SELL' ? 'text-[#ff3131]' : 'text-neutral-500'}>{action}</span>
                                            </div>
                                        )
                                    })}
                                </div>
                            ))}
                            {tradeLog.length === 0 && <div className="text-neutral-600 italic text-center mt-10">Awaiting market execution feed...</div>}
                        </div>
                    </div>
                </div>
            </div>

            {/* SECTION 7: WINNER ANNOUNCEMENT */}
            {winner && (
                <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
                    <div className="absolute inset-0 z-0 bg-radial-gradient from-transparent to-black pointer-events-none" />
                    <div className="relative z-10 max-w-2xl w-full bg-black/50 border rounded-2xl p-8 md:p-12 text-center transform scale-110 shadow-[0_0_100px_rgba(0,0,0,0.8)]" style={{ borderColor: `${winner.color}50`, boxShadow: `0 0 50px ${winner.color}30` }}>
                        
                        <Trophy className="w-20 h-20 mx-auto mb-6" style={{ color: winner.color }} />
                        <h2 className="font-tourney text-5xl md:text-7xl font-black uppercase tracking-tighter mb-2" style={{ color: winner.color, textShadow: `0 0 20px ${winner.color}70` }}>
                            {winner.name} WINS
                        </h2>
                        <div className="text-white/50 tracking-[0.3em] text-sm uppercase font-bold mb-10">
                            {winner.strategy} Strategy Dominance
                        </div>

                        <div className="flex justify-center gap-8 mb-12 border-y border-white/10 py-6">
                            <div className="flex flex-col items-center">
                                <span className="text-[10px] text-white/40 tracking-widest uppercase mb-1">Final Portfolio</span>
                                <span className="text-3xl font-black text-white">${winner.portfolio.toLocaleString(undefined, {maximumFractionDigits:2})}</span>
                            </div>
                            <div className="w-px bg-white/10" />
                            <div className="flex flex-col items-center">
                                <span className="text-[10px] text-white/40 tracking-widest uppercase mb-1">Return</span>
                                <span className="text-3xl font-black text-[#00ff41]">+(((winner.portfolio - 10000)/10000)*100).toFixed(2)%</span>
                            </div>
                        </div>

                        <button onClick={resetBattle} className="px-10 py-4 bg-white text-black font-tourney text-xl font-black uppercase tracking-[0.2em] rounded-full hover:scale-105 active:scale-95 transition-transform" style={{ boxShadow: `0 0 30px ${winner.color}50` }}>
                            Rematch Arena
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
