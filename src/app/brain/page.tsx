"use client";

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, BrainCircuit, Activity, Cpu, Network, Zap } from 'lucide-react';
import Link from 'next/link';

// Helper component for the Neural Network Canvas
function NeuralNetworkCanvas({ tick }: { tick: number }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Resize
        const resize = () => {
            const parent = canvas.parentElement;
            if (parent) {
                canvas.width = parent.clientWidth;
                canvas.height = parent.clientHeight;
            }
        };
        resize();
        window.addEventListener('resize', resize);

        // Network Config
        const layers = [6, 8, 6, 3];
        const padding = 40;
        
        let animationFrameId: number;
        let t = 0;

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const w = canvas.width;
            const h = canvas.height;
            const layerSpacing = (w - padding * 2) / (layers.length - 1);

            // Compute node positions
            const nodes: { x: number, y: number, a: number }[][] = [];
            for (let i = 0; i < layers.length; i++) {
                const nodeCount = layers[i];
                const nodeSpacing = (h - padding * 2) / Math.max(1, nodeCount);
                const layerNodes = [];
                for (let j = 0; j < nodeCount; j++) {
                    const yOffset = (h - (nodeCount - 1) * nodeSpacing) / 2;
                    layerNodes.push({
                        x: padding + i * layerSpacing,
                        y: yOffset + j * nodeSpacing,
                        // Simulate generic pulsing activation logic based on tick and position
                        a: Math.sin(t * 0.05 + i + j * 0.5) * 0.5 + 0.5 
                    });
                }
                nodes.push(layerNodes);
            }

            // Draw Connections
            for (let i = 0; i < nodes.length - 1; i++) {
                const currentLayer = nodes[i];
                const nextLayer = nodes[i + 1];
                
                for (let j = 0; j < currentLayer.length; j++) {
                    for (let k = 0; k < nextLayer.length; k++) {
                        const n1 = currentLayer[j];
                        const n2 = nextLayer[k];
                        const act = (n1.a + n2.a) / 2; // Activation strength

                        ctx.beginPath();
                        ctx.moveTo(n1.x, n1.y);
                        ctx.lineTo(n2.x, n2.y);
                        ctx.lineWidth = 1 + act;
                        
                        if (act > 0.7 && Math.random() > 0.9) {
                            // High activation burst
                            ctx.strokeStyle = `rgba(0, 255, 65, ${act * 0.8})`;
                        } else {
                            ctx.strokeStyle = `rgba(0, 255, 65, ${act * 0.15})`;
                        }
                        ctx.stroke();
                    }
                }
            }

            // Draw Nodes
            for (let i = 0; i < nodes.length; i++) {
                for (let j = 0; j < nodes[i].length; j++) {
                    const node = nodes[i][j];
                    ctx.beginPath();
                    ctx.arc(node.x, node.y, 6 + node.a * 3, 0, Math.PI * 2);
                    
                    if (node.a > 0.6) {
                        ctx.fillStyle = '#00ff41';
                        ctx.shadowColor = '#00ff41';
                        ctx.shadowBlur = 15 * node.a;
                    } else {
                        ctx.fillStyle = '#1a1a1a';
                        ctx.strokeStyle = '#00ff41';
                        ctx.lineWidth = 1;
                        ctx.shadowBlur = 0;
                        ctx.stroke();
                    }
                    ctx.fill();
                    ctx.shadowBlur = 0; // reset
                }
            }

            // Draw Labels
            ctx.fillStyle = 'rgba(255,255,255,0.4)';
            ctx.font = '10px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('INPUT (State)', nodes[0][0].x, h - 10);
            ctx.fillText('HIDDEN 1', nodes[1][0].x, h - 10);
            ctx.fillText('HIDDEN 2', nodes[2][0].x, h - 10);
            ctx.fillText('OUTPUT (Action)', nodes[3][0].x, h - 10);

            // Output specific labels
            ctx.textAlign = 'left';
            ctx.fillStyle = '#00ff41';
            ctx.fillText(' BUY', nodes[3][0].x + 15, nodes[3][0].y + 3);
            ctx.fillStyle = '#ff3131';
            ctx.fillText(' SELL', nodes[3][1].x + 15, nodes[3][1].y + 3);
            ctx.fillStyle = 'rgba(255,255,255,0.6)';
            ctx.fillText(' HOLD', nodes[3][2].x + 15, nodes[3][2].y + 3);

            t += 1;
            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, [tick]);

    return <canvas ref={canvasRef} className="w-full h-full" />;
}

export default function BrainPage() {
    const [loading, setLoading] = useState(true);
    const [tick, setTick] = useState(0);
    const [confidence, setConfidence] = useState(87.3);
    const [probs, setProbs] = useState({ buy: 72, sell: 18, hold: 10 });

    useEffect(() => {
        setTimeout(() => setLoading(false), 500);
    }, []);

    // Simulation Loop
    useEffect(() => {
        if (loading) return;
        const iv = setInterval(() => {
            setTick(t => t + 1);
            
            // Wobble confidence
            setConfidence(c => Math.max(10, Math.min(99.9, c + (Math.random() * 6 - 3))));
            
            // Randomize probs occasionally to simulate real ticks
            if (Math.random() > 0.7) {
                const b = Math.random() * 80;
                const s = Math.random() * (100 - b);
                const h = 100 - b - s;
                setProbs({ buy: b, sell: s, hold: h });
            }
        }, 800);
        return () => clearInterval(iv);
    }, [loading]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#000000] text-[#00ff41] font-mono flex items-center justify-center p-4">
                <div className="flex flex-col items-center">
                    <BrainCircuit className="w-10 h-10 animate-spin opacity-50 mb-4" />
                    <span className="uppercase tracking-[0.3em] font-bold animate-pulse text-sm">INITIALIZING NEURAL CORE...</span>
                </div>
            </div>
        );
    }

    // Heatmap generic data
    const heatmapGrid = Array(15).fill(0).map(() => Array(25).fill(0).map(() => Math.random()));
    
    // Concat synthetic progress data
    const progressLines = Array(100).fill(0).map((_, i) => ({
        x: i,
        y: Math.max(0.1, 1.5 * Math.exp(-i / 20) + (Math.random() * 0.1)),
    }));

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-[#00ff41] font-mono p-4 md:p-8 flex flex-col pt-32 select-none relative overflow-x-hidden">
            {/* Ambient Background */}
            <div className="fixed top-0 right-0 w-[40vw] h-[40vw] bg-[#00ff41]/5 blur-[150px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/4 z-0" />
            
            <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col gap-6 pb-20 mt-12">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-[#00ff41]/20 pb-4">
                    <div>
                        <Link href="/" className="inline-flex items-center gap-2 text-[#00ff41]/60 hover:text-[#00ff41] tracking-widest text-[10px] uppercase font-bold mb-4 transition-colors">
                            <ChevronLeft className="w-4 h-4" /> Return Home
                        </Link>
                        <h1 className="font-tourney text-4xl md:text-5xl text-white uppercase tracking-tighter drop-shadow-[0_0_20px_rgba(0,255,65,0.3)] flex items-center gap-4">
                            <BrainCircuit className="w-10 h-10 text-[#00ff41]" />
                            Agent Brain
                        </h1>
                        <p className="text-[#00ff41] font-bold tracking-widest uppercase text-xs mt-1">
                            Neural Network Subsurface Telemetry
                        </p>
                    </div>

                    <div className="hidden md:flex flex-col items-end pt-4">
                        <div className="text-[10px] text-white/50 tracking-[0.3em] uppercase">Compute Node Active</div>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse shadow-[0_0_10px_#00ff41]" />
                            <span className="text-white font-bold font-mono">192.168.0.42</span>
                        </div>
                    </div>
                </div>

                {/* Main Grid: 2 Cols Top Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* SECTION 1: NEURAL NETWORK VISUALIZER */}
                    <div className="lg:col-span-2 bg-black/60 border border-[#1a1a1a] rounded-xl p-6 relative overflow-hidden backdrop-blur-md h-[400px] flex flex-col shadow-[inset_0_0_50px_rgba(0,0,0,0.8)]">
                        <h3 className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-bold flex items-center gap-2 absolute top-6 left-6 z-10">
                            <Network className="w-3 h-3 text-[#00ff41]"/> Deep Q-Network Topology
                        </h3>
                        <div className="absolute right-6 top-6 z-10 text-[9px] text-[#00ff41]/50 uppercase tracking-widest text-right">
                            Input Dim: 6<br/>
                            Hidden Layers: [8, 6]<br/>
                            Output Dim: 3 (Action Space)
                        </div>
                        <div className="flex-1 mt-8 relative">
                            <NeuralNetworkCanvas tick={tick} />
                        </div>
                    </div>

                    <div className="flex flex-col gap-6">
                        {/* SECTION 2: CONFIDENCE METER */}
                        <div className="bg-black/40 border border-[#1a1a1a] rounded-xl p-6 flex flex-col items-center justify-center relative overlow-hidden h-[188px]">
                            <h3 className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-bold absolute top-4 left-4">Model Confidence</h3>
                            
                            <div className="relative w-32 h-16 overflow-hidden mt-6">
                                <div className="absolute top-0 left-0 w-32 h-32 rounded-full border-4 border-[#1a1a1a] border-t-[#00ff41] border-r-yellow-500 border-l-[#ff3131]" style={{ transform: 'rotate(-45deg)' }} />
                                <div 
                                    className="absolute bottom-0 left-1/2 w-1 h-20 bg-white origin-bottom rounded-full transition-transform duration-300 ease-out shadow-[0_0_10px_white]"
                                    style={{ transform: `translate(-50%, 0) rotate(${ (confidence / 100) * 180 - 90 }deg)` }}
                                />
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-4 h-4 bg-[#0a0a0a] rounded-full border-2 border-white" />
                            </div>
                            <div className="mt-4 text-2xl font-black text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                                {confidence.toFixed(1)}%
                            </div>
                            <div className="text-[9px] text-white/30 uppercase tracking-[0.2em] mt-1">Convergence Certainty</div>
                        </div>

                        {/* SECTION 3: DECISION BREAKDOWN */}
                        <div className="bg-black/40 border border-[#1a1a1a] rounded-xl p-6 flex flex-col justify-center h-[188px]">
                            <h3 className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-bold mb-4 flex items-center gap-2"><Zap className="w-3 h-3 text-yellow-500"/> Action Probability Dist</h3>
                            
                            <div className="flex flex-col gap-3 w-full">
                                {/* BUY */}
                                <div className="relative h-6 w-full bg-white/5 border border-white/10 rounded overflow-hidden">
                                    <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#00ff41]/50 to-[#00ff41] transition-all duration-500" style={{ width: `${probs.buy}%`, boxShadow: '0 0 10px rgba(0,255,65,0.5)' }} />
                                    <div className="absolute inset-0 flex justify-between items-center px-3 z-10 text-[10px] uppercase font-bold text-white drop-shadow-md">
                                        <span>Buy</span>
                                        <span>{probs.buy.toFixed(1)}%</span>
                                    </div>
                                </div>
                                {/* SELL */}
                                <div className="relative h-6 w-full bg-white/5 border border-white/10 rounded overflow-hidden">
                                    <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#ff3131]/50 to-[#ff3131] transition-all duration-500" style={{ width: `${probs.sell}%` }} />
                                    <div className="absolute inset-0 flex justify-between items-center px-3 z-10 text-[10px] uppercase font-bold text-white drop-shadow-md">
                                        <span>Sell</span>
                                        <span>{probs.sell.toFixed(1)}%</span>
                                    </div>
                                </div>
                                {/* HOLD */}
                                <div className="relative h-6 w-full bg-white/5 border border-white/10 rounded overflow-hidden">
                                    <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-neutral-500/50 to-neutral-500 transition-all duration-500" style={{ width: `${probs.hold}%` }} />
                                    <div className="absolute inset-0 flex justify-between items-center px-3 z-10 text-[10px] uppercase font-bold text-white drop-shadow-md">
                                        <span>Hold</span>
                                        <span>{probs.hold.toFixed(1)}%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Row Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                    {/* SECTION 4: AGENT MEMORY HEATMAP */}
                    <div className="bg-black/60 border border-[#1a1a1a] rounded-xl p-6 relative overflow-hidden backdrop-blur-md">
                        <h3 className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-bold mb-4 flex items-center gap-2"><Cpu className="w-3 h-3 text-[#00d4ff]"/> State Space Memory Heatmap</h3>
                        <div className="text-[8px] text-[#00d4ff] opacity-80 mb-2 uppercase tracking-widest">AGENT MEMORY MAP - 375 STATES</div>
                        
                        <div className="grid grid-flow-row gap-[1px] bg-black/50 border border-[#1a1a1a] p-1 rounded">
                            {heatmapGrid.map((row, rIdx) => (
                                <div key={rIdx} className="flex gap-[1px]">
                                    {row.map((val, cIdx) => (
                                        <div 
                                            key={cIdx} 
                                            className="w-full aspect-square rounded-[1px] hover:scale-150 transition-transform cursor-crosshair z-0 hover:z-10"
                                            style={{ backgroundColor: `rgba(0, 212, 255, ${val * 0.8 + 0.1})` }}
                                            title={`State Hash: ${(rIdx * 25 + cIdx).toString(16).toUpperCase()}\nVisits: ${Math.floor(val * 1000)}`}
                                        />
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* SECTION 5: LEARNING PROGRESS */}
                    <div className="bg-black/60 border border-[#1a1a1a] rounded-xl p-6 relative overflow-hidden backdrop-blur-md flex flex-col">
                        <h3 className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-bold mb-4 flex items-center gap-2"><Activity className="w-3 h-3 text-[#ff00ff]"/> Model Loss Convergence</h3>
                        
                        <div className="flex-1 relative border-l border-b border-[#1a1a1a] mt-4 ml-6 mb-6">
                            {/* Axis Labels */}
                            <span className="absolute -left-6 top-0 text-[8px] text-white/30 tracking-widest -rotate-90 origin-left translate-y-8 uppercase">Loss Map</span>
                            <span className="absolute -bottom-6 right-0 text-[8px] text-white/30 tracking-widest uppercase">Training Steps</span>

                            {/* SVG Chart */}
                            <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
                                <path 
                                    d={`M 0,${progressLines[0].y * 100} ${progressLines.map((p, i) => `L ${(i / 99) * 100}%,${p.y * 100}%`).join(' ')}`}
                                    fill="none"
                                    stroke="#ff00ff"
                                    strokeWidth="2"
                                    className="drop-shadow-[0_0_5px_rgba(255,0,255,0.8)]"
                                    vectorEffect="non-scaling-stroke"
                                />
                                {/* Annotation Line */}
                                <line x1="60%" y1="0" x2="60%" y2="100%" stroke="rgba(255,255,255,0.2)" strokeDasharray="4 4" strokeWidth="1" />
                                <text x="62%" y="10%" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="monospace" className="font-bold tracking-widest">
                                    CONVERGENCE ~ STEP 4200
                                </text>
                            </svg>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
