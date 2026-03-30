"use client";

import { useEffect, useState, useRef } from 'react';
import { ChevronLeft, Globe, Shield, Zap, Target, Cpu, Activity, Database, Network, Server, Wifi, Lock } from 'lucide-react';
import Link from 'next/link';

interface Node {
    id: string;
    city: string;
    country: string;
    status: 'online' | 'optimizing' | 'shielded';
    latency: number;
    load: number;
    pos: { x: number; y: number };
}

export default function IntelligencePage() {
    const [loading, setLoading] = useState(true);
    const [activeNodes, setActiveNodes] = useState<Node[]>([]);
    const [systemLoad, setSystemLoad] = useState(42.5);
    const [uptime, setUptime] = useState("99.9992%");
    const [selectedNode, setSelectedNode] = useState<Node | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 800);
        
        const nodes: Node[] = [
            { id: '1', city: 'NEW YORK', country: 'USA', status: 'online', latency: 12, load: 68, pos: { x: 25, y: 35 } },
            { id: '2', city: 'LONDON', country: 'UK', status: 'online', latency: 8, load: 42, pos: { x: 48, y: 28 } },
            { id: '3', city: 'TOKYO', country: 'JP', status: 'shielded', latency: 45, load: 15, pos: { x: 82, y: 38 } },
            { id: '4', city: 'SINGAPORE', country: 'SG', status: 'optimizing', latency: 22, load: 88, pos: { x: 78, y: 65 } },
            { id: '5', city: 'FRANKFURT', country: 'DE', status: 'online', latency: 10, load: 55, pos: { x: 52, y: 32 } },
            { id: '6', city: 'SYDNEY', country: 'AU', status: 'online', latency: 58, load: 12, pos: { x: 88, y: 82 } },
            { id: '7', city: 'SAO PAULO', country: 'BR', status: 'online', latency: 34, load: 28, pos: { x: 32, y: 78 } },
        ];
        setActiveNodes(nodes);
        setSelectedNode(nodes[0]);

        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setSystemLoad(prev => {
                const change = (Math.random() - 0.5) * 2;
                return Math.min(100, Math.max(0, prev + change));
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#050505] text-blue-500 font-mono flex items-center justify-center p-4">
                <div className="flex flex-col items-center">
                    <Globe className="w-10 h-10 animate-spin opacity-50 mb-4 text-blue-400" />
                    <span className="uppercase tracking-[0.3em] font-bold animate-pulse text-sm">UPLINKING TO GLOBAL NETWORK...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050505] text-white font-mono p-4 md:p-8 flex flex-col pt-32 select-none overflow-hidden relative">
            <div className="fixed top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(30,58,138,0.1),transparent_70%)] pointer-events-none" />
            <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
            
            <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col h-full gap-8">
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-blue-500/20 pb-6">
                    <div>
                        <Link href="/" className="inline-flex items-center gap-2 text-blue-400/60 hover:text-blue-400 tracking-widest text-[10px] uppercase font-bold mb-4 transition-colors">
                            <ChevronLeft className="w-4 h-4" /> Return Home
                        </Link>
                        <h1 className="font-tourney text-4xl md:text-5xl text-white uppercase tracking-tighter drop-shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                            Global Network Uplink
                        </h1>
                        <p className="text-blue-400 font-bold tracking-widest uppercase text-xs mt-1">
                            Decentralized Intelligence Infrastructure // <span className="animate-pulse">Active</span>
                        </p>
                    </div>

                    <div className="mt-6 md:mt-0 flex gap-6">
                        <div className="flex flex-col items-end">
                            <span className="text-[10px] text-white/40 uppercase tracking-widest">Global Load</span>
                            <span className="text-xl font-bold text-blue-400">{systemLoad.toFixed(2)}%</span>
                        </div>
                        <div className="flex flex-col items-end border-l border-white/10 pl-6">
                            <span className="text-[10px] text-white/40 uppercase tracking-widest">System Uptime</span>
                            <span className="text-xl font-bold text-green-400">{uptime}</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 min-h-[600px]">
                    
                    <div className="lg:col-span-3 flex flex-col gap-4 overflow-y-auto custom-scrollbar max-h-[70vh]">
                        <div className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-bold mb-2 flex items-center gap-2">
                            <Server className="w-3 h-3"/> Neural Entry Points
                        </div>
                        {activeNodes.map(node => (
                            <button 
                                key={node.id}
                                onClick={() => setSelectedNode(node)}
                                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 group relative overflow-hidden ${selectedNode?.id === node.id ? 'bg-blue-600/20 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.2)]' : 'bg-white/5 border-white/10 hover:border-white/30'}`}
                            >
                                {selectedNode?.id === node.id && (
                                    <div className="absolute left-0 top-0 w-1 h-full bg-blue-500" />
                                )}
                                <div className="flex justify-between items-start mb-1">
                                    <span className="font-bold text-sm tracking-widest">{node.city}</span>
                                    <span className={`text-[8px] px-1.5 py-0.5 rounded font-black uppercase ${node.status === 'online' ? 'bg-green-500/20 text-green-400' : node.status === 'shielded' ? 'bg-purple-500/20 text-purple-400' : 'bg-orange-500/20 text-orange-400 animate-pulse'}`}>
                                        {node.status}
                                    </span>
                                </div>
                                <div className="text-[9px] text-white/40 uppercase tracking-widest mb-3">{node.country}</div>
                                <div className="flex justify-between text-[10px]">
                                    <span className="text-white/60">Lat: <span className="text-white">{node.latency}ms</span></span>
                                    <span className="text-white/60">Load: <span className="text-white">{node.load}%</span></span>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className="lg:col-span-6 bg-black/40 border border-white/10 rounded-2xl relative overflow-hidden flex items-center justify-center backdrop-blur-md shadow-[inset_0_0_50px_rgba(59,130,246,0.05)]">
                        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 opacity-10 pointer-events-none">
                            {Array.from({ length: 400 }).map((_, i) => (
                                <div key={i} className="border-[0.5px] border-blue-500/30" />
                            ))}
                        </div>

                        <div className="relative w-full h-[400px] md:h-[500px]">
                            {activeNodes.map(node => (
                                <div 
                                    key={node.id}
                                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-500 group"
                                    style={{ left: `${node.pos.x}%`, top: `${node.pos.y}%` }}
                                    onClick={() => setSelectedNode(node)}
                                >
                                    <div className={`absolute inset-0 w-8 h-8 rounded-full -m-4 animate-ping opacity-20 ${node.id === selectedNode?.id ? 'bg-blue-400' : 'bg-white/40'}`} />
                                    <div className={`w-3 h-3 rounded-full border-2 border-black relative z-10 transition-transform group-hover:scale-150 ${node.id === selectedNode?.id ? 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)] scale-125' : 'bg-white/30'}`} />
                                    <div className={`absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/80 border border-white/20 px-2 py-1 rounded text-[8px] font-bold tracking-widest uppercase transition-opacity ${node.id === selectedNode?.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                                        {node.city}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end pointer-events-none">
                            <div className="bg-black/60 border border-white/10 p-3 rounded-lg backdrop-blur-xl pointer-events-auto">
                                <div className="text-[8px] text-white/40 uppercase tracking-widest mb-1">Active Protocols</div>
                                <div className="flex gap-2">
                                    <Shield className="w-4 h-4 text-blue-400" />
                                    <Lock className="w-4 h-4 text-purple-400" />
                                    <Zap className="w-4 h-4 text-orange-400" />
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-[10px] text-blue-400 font-bold tracking-[0.3em] uppercase mb-1 animate-pulse">Scanning Neural Traffic</div>
                                <div className="text-[8px] text-white/20 uppercase tracking-widest">v9.42 Internal Uplink Established</div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-3 flex flex-col gap-6">
                        <div className="bg-gradient-to-br from-blue-600/10 to-blue-900/20 border border-blue-500/30 rounded-2xl p-6 backdrop-blur-xl">
                            <h3 className="text-[10px] text-blue-400 uppercase tracking-[0.3em] font-bold mb-6 flex items-center gap-2">
                                <Activity className="w-3 h-3"/> Node Diagnostics
                            </h3>
                            
                            {selectedNode ? (
                                <div className="flex flex-col gap-6">
                                    <div>
                                        <div className="text-3xl font-black text-white">{selectedNode.city}</div>
                                        <div className="text-[10px] text-white/40 tracking-widest uppercase">{selectedNode.country} Entry Point</div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-black/40 p-3 rounded-lg border border-white/5">
                                            <div className="text-[8px] text-white/40 uppercase tracking-widest mb-1">Status</div>
                                            <div className="text-xs font-bold text-green-400 uppercase">{selectedNode.status}</div>
                                        </div>
                                        <div className="bg-black/40 p-3 rounded-lg border border-white/5">
                                            <div className="text-[8px] text-white/40 uppercase tracking-widest mb-1">Latency</div>
                                            <div className="text-xs font-bold text-white uppercase">{selectedNode.latency}ms</div>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div>
                                            <div className="flex justify-between text-[9px] uppercase tracking-widest mb-1.5">
                                                <span className="text-white/40">CPU Utilization</span>
                                                <span className="text-white font-bold">{selectedNode.load}%</span>
                                            </div>
                                            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                                <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${selectedNode.load}%` }} />
                                            </div>
                                        </div>
                                    </div>

                                    <button className="w-full py-3 bg-blue-500 text-black font-bold uppercase text-[10px] tracking-[0.2em] rounded-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                                        Override Node Access
                                    </button>
                                </div>
                            ) : (
                                <div className="text-center py-20 text-white/20 italic text-sm">
                                    Select focal node...
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-4 px-6 py-3 bg-black/60 border border-white/10 rounded-full backdrop-blur-2xl z-50">
                <div className="flex items-center gap-2 pr-4 border-r border-white/10">
                    <Database className="w-3 h-3 text-blue-400" />
                    <span className="text-[9px] uppercase tracking-widest text-white/50">Total Nodes: <span className="text-white font-bold">4,129</span></span>
                </div>
                <div className="flex items-center gap-2">
                    <Wifi className="w-3 h-3 text-green-400" />
                    <span className="text-[9px] uppercase tracking-widest text-white/50">Connectivity: <span className="text-white font-bold text-green-400">EXCELLENT</span></span>
                </div>
            </div>
        </div>
    );
}
