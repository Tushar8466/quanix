"use client";

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, Camera, Pause, Play, Download, Activity } from 'lucide-react';
import Link from 'next/link';

export default function MatrixPage() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [loading, setLoading] = useState(true);
    const [paused, setPaused] = useState(false);
    const [speed, setSpeed] = useState<number>(1);
    const [charSet, setCharSet] = useState<'mixed' | 'prices' | 'actions'>('mixed');
    const [density, setDensity] = useState<number>(0.95);
    const [easterEggActive, setEasterEggActive] = useState(false);
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    // Typing effect
    const [messageLog, setMessageLog] = useState<string>("DECODING MARKET SIGNAL...\n");
    
    // Easter egg listener
    useEffect(() => {
        let typed = "";
        const handleKeyDown = (e: KeyboardEvent) => {
            typed += e.key.toUpperCase();
            if (typed.length > 15) typed = typed.slice(1);
            if (typed.includes("ZEROEMMOTION")) {
                setEasterEggActive(true);
                setToastMessage("🏆 EASTER EGG FOUND: THE VOID");
                setTimeout(() => {
                    setEasterEggActive(false);
                    setToastMessage(null);
                }, 4000);
                typed = "";
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    // Loader delay
    useEffect(() => {
        setTimeout(() => setLoading(false), 500);
    }, []);

    // Matrix Rain Canvas
    useEffect(() => {
        if (loading || paused) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const mixedChars = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ249.94BUY307.69SELLAAPL0.023HOLDTSLAGOOGL".split("");
        const priceChars = "1234567890.+-".split("");
        const actionChars = "BUYSELLHOLD".split("");

        let chars = mixedChars;
        if (charSet === 'prices') chars = priceChars;
        if (charSet === 'actions') chars = actionChars;

        const fontSize = 14;
        const columns = canvas.width / fontSize;
        const drops: number[] = [];

        for (let x = 0; x < columns; x++) {
            drops[x] = Math.random() * -100; // Start off screen
        }

        const draw = () => {
            ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = easterEggActive ? "#ff3131" : "#00ff41";
            ctx.font = fontSize + "px monospace";

            for (let i = 0; i < drops.length; i++) {
                if (Math.random() > density) continue;

                const text = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i] += speed;
            }
        };

        const interval = setInterval(draw, 33); // ~30fps
        return () => clearInterval(interval);
    }, [loading, paused, speed, charSet, density, easterEggActive]);

    // Typewriter message decapsulation loop
    useEffect(() => {
        if (loading || paused) return;
        let count = 0;
        const messages = [
            "AAPL RSI: 28.4 → OVERSOLD", 
            "EXECUTING: BUY 10 SHARES", 
            "PORTFOLIO UPDATED: $8,838.15", 
            "TSLA VOLATILITY: HIGH",
            "HOLDING POSITIONS...",
            "GOOGL MACD CROSSOVER DETECTED",
            "REWARD SHIFT: +0.041"
        ];
        
        const typeInterval = setInterval(() => {
            setMessageLog(prev => {
                const logs = prev.split("\n");
                if (logs.length > 5) logs.shift();
                return logs.join("\n") + "\n" + messages[count % messages.length];
            });
            count++;
        }, 2000);
        return () => clearInterval(typeInterval);
    }, [loading, paused]);

    const captureCanvas = () => {
        if (!canvasRef.current) return;
        const url = canvasRef.current.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = url;
        a.download = "matrix_capture.png";
        a.click();
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#000000] text-[#00ff41] font-mono flex items-center justify-center p-4">
                <div className="flex flex-col items-center">
                    <Activity className="w-10 h-10 animate-spin opacity-50 mb-4" />
                    <span className="uppercase tracking-[0.3em] font-bold animate-pulse text-sm">INITIALIZING MATRIX...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#000000] text-[#00ff41] font-mono relative overflow-hidden select-none pt-20">
            {/* Background Canvas */}
            <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-70" />

            {/* Top Navigation */}
            <div className="relative z-10 p-6 flex items-center justify-between pointer-events-none">
                <Link href="/" className="p-2 bg-black/40 hover:bg-black/80 rounded-lg text-[#00ff41]/50 hover:text-[#00ff41] border border-[#00ff41]/20 transition-colors pointer-events-auto backdrop-blur-sm flex items-center gap-2 tracking-widest uppercase text-[10px] font-bold">
                    <ChevronLeft className="w-4 h-4" /> Exit Matrix
                </Link>
                {easterEggActive && (
                    <div className="text-[#ff3131] font-black text-4xl animate-pulse tracking-[1em] drop-shadow-[0_0_20px_#ff3131] rotate-[-5deg]">
                        THE VOID
                    </div>
                )}
            </div>

            {/* Toast */}
            {toastMessage && (
                <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-[#ff3131]/20 text-[#ff3131] px-8 py-3 rounded-full border border-[#ff3131] font-bold tracking-widest z-50 animate-bounce shadow-[0_0_30px_rgba(255,49,49,0.5)]">
                    {toastMessage}
                </div>
            )}

            {/* Floating Glass Panels */}
            <div className="absolute inset-0 z-10 flex flex-col md:flex-row items-center justify-center gap-8 p-10 mt-20 pointer-events-none">
                
                {/* AAPL */}
                <div className="w-64 bg-black/30 backdrop-blur-lg border border-[#00ff41]/30 p-5 rounded-xl shadow-[0_0_30px_rgba(0,255,65,0.1)] hover:scale-105 hover:bg-black/50 transition-all pointer-events-auto group">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-white font-bold tracking-widest">AAPL</span>
                        <span className="bg-[#00ff41]/20 text-[#00ff41] text-[9px] px-2 py-1 rounded font-bold border border-[#00ff41]/50">BUY</span>
                    </div>
                    <div className="text-3xl font-black text-white">$249.94</div>
                    <div className="text-[10px] text-[#00ff41]/50 mt-1 uppercase tracking-widest">+1.24% ACTIVE</div>
                    <div className="mt-4 h-10 w-full flex items-end gap-1 opacity-50 group-hover:opacity-100 transition-opacity">
                        {[4,7,3,8,5,9,6,10].map((h, i) => (
                            <div key={i} className="flex-1 bg-linear-to-t from-[#00ff41]/10 to-[#00ff41] rounded-t-sm" style={{ height: `${h*10}%` }} />
                        ))}
                    </div>
                </div>

                {/* TSLA */}
                <div className="w-64 bg-black/30 backdrop-blur-lg border border-[#00d4ff]/30 p-5 rounded-xl shadow-[0_0_30px_rgba(0,212,255,0.1)] hover:scale-105 hover:bg-black/50 transition-all pointer-events-auto transform translate-y-10 group">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-white font-bold tracking-widest">TSLA</span>
                        <span className="bg-[#ff3131]/20 text-[#ff3131] text-[9px] px-2 py-1 rounded font-bold border border-[#ff3131]/50">SELL</span>
                    </div>
                    <div className="text-3xl font-black text-white">$307.69</div>
                    <div className="text-[10px] text-[#ff3131]/50 mt-1 uppercase tracking-widest">-0.45% ACTIVE</div>
                    <div className="mt-4 h-10 w-full flex items-end gap-1 opacity-50 group-hover:opacity-100 transition-opacity">
                        {[10,8,9,6,7,4,3,2].map((h, i) => (
                            <div key={i} className="flex-1 bg-linear-to-t from-[#00d4ff]/10 to-[#00d4ff] rounded-t-sm" style={{ height: `${h*10}%` }} />
                        ))}
                    </div>
                </div>

                {/* GOOGL */}
                <div className="w-64 bg-black/30 backdrop-blur-lg border border-[#ff00ff]/30 p-5 rounded-xl shadow-[0_0_30px_rgba(255,0,255,0.1)] hover:scale-105 hover:bg-black/50 transition-all pointer-events-auto transform -translate-y-6 group">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-white font-bold tracking-widest">GOOGL</span>
                        <span className="bg-white/10 text-white/60 text-[9px] px-2 py-1 rounded font-bold border border-white/20">HOLD</span>
                    </div>
                    <div className="text-3xl font-black text-white">$392.78</div>
                    <div className="text-[10px] text-[#ff00ff]/50 mt-1 uppercase tracking-widest">0.00% ACTIVE</div>
                    <div className="mt-4 h-10 w-full flex items-end gap-1 opacity-50 group-hover:opacity-100 transition-opacity">
                        {[5,5,6,4,5,6,5,5].map((h, i) => (
                            <div key={i} className="flex-1 bg-linear-to-t from-[#ff00ff]/10 to-[#ff00ff] rounded-t-sm" style={{ height: `${h*10}%` }} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Typewriter Terminal Log Bottom Left */}
            <div className="absolute bottom-10 left-10 z-20 bg-black/60 border border-[#00ff41]/20 p-4 rounded-lg backdrop-blur-md w-96 font-mono text-xs text-[#00ff41] shadow-[0_0_20px_rgba(0,255,65,0.15)]">
                <div className="flex flex-col gap-1 whitespace-pre-wrap">
                    {messageLog}
                    <span className="animate-[blink_1s_step-end_infinite]">_</span>
                </div>
            </div>

            {/* Matrix Controls Bottom Right */}
            <div className="absolute bottom-10 right-10 z-20 bg-black/80 border border-[#00ff41]/40 p-4 rounded-xl backdrop-blur-xl flex flex-col gap-4 w-72 shadow-[0_0_30px_rgba(0,255,65,0.2)]">
                <div className="text-[9px] text-[#00ff41]/70 uppercase tracking-[0.3em] border-b border-[#00ff41]/20 pb-2">Matrix Link Configuration</div>
                
                {/* Speed Slider */}
                <div className="flex justify-between items-center text-[10px] uppercase">
                    <span className="text-white/50">Rain Speed</span>
                    <div className="flex gap-1">
                        {[0.5, 1, 2].map(s => (
                            <button key={s} onClick={() => setSpeed(s)} className={`px-2 py-0.5 rounded border ${speed === s ? 'bg-[#00ff41]/20 border-[#00ff41] text-[#00ff41]' : 'border-neutral-800 text-neutral-500 hover:text-white'}`}>
                                {s === 0.5 ? 'SLOW' : s === 1 ? 'NORM' : 'FAST'}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Charset Slider */}
                <div className="flex justify-between items-center text-[10px] uppercase">
                    <span className="text-white/50">Entities</span>
                    <div className="flex gap-1">
                        {['mixed', 'prices', 'actions'].map(c => (
                            <button key={c} onClick={() => setCharSet(c as any)} className={`px-2 py-0.5 rounded border ${charSet === c ? 'bg-[#00ff41]/20 border-[#00ff41] text-[#00ff41]' : 'border-neutral-800 text-neutral-500 hover:text-white'}`}>
                                {c.substring(0,4)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Density */}
                <div className="flex justify-between items-center text-[10px] uppercase border-b border-[#00ff41]/20 pb-4">
                    <span className="text-white/50">Density</span>
                    <div className="flex gap-1">
                        {[0.99, 0.95, 0.8].map((d, i) => (
                            <button key={d} onClick={() => setDensity(d)} className={`px-2 py-0.5 rounded border ${density === d ? 'bg-[#00ff41]/20 border-[#00ff41] text-[#00ff41]' : 'border-neutral-800 text-neutral-500 hover:text-white'}`}>
                                {i === 0 ? 'LOW' : i === 1 ? 'MED' : 'HIGH'}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex justify-between">
                    <button onClick={() => setPaused(!paused)} className="flex items-center gap-2 text-[10px] font-bold uppercase hover:text-white transition-colors text-[#00ff41] bg-[#00ff41]/10 px-3 py-1.5 rounded border border-[#00ff41]/30">
                        {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />} {paused ? 'Resume' : 'Pause'}
                    </button>
                    <button onClick={captureCanvas} className="flex items-center gap-2 text-[10px] font-bold uppercase hover:text-white transition-colors text-blue-400 bg-blue-400/10 px-3 py-1.5 rounded border border-blue-400/30">
                        <Camera className="w-3 h-3" /> Cap
                    </button>
                </div>
            </div>
            
        </div>
    );
}
