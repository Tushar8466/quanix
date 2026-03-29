import Spline from '@splinetool/react-spline/next';

export default function Hero() {
    return (
        <section className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center">
            {/* 3D Spline Interactive Layer */}
            <div className="absolute inset-0 z-0">
                <Spline
                    scene="https://prod.spline.design/ITlVcAmDR35u1ebI/scene.splinecode"
                    style={{ width: '100%', height: '100%' }}
                />
            </div>

            {/* Header Text - Fixed Top-Left to clear central object and sit comfortably below Navbar */}
            <div className="absolute top-24 md:top-28 left-6 md:left-12 lg:left-24 z-10 w-full max-w-xl px-4 text-left pointer-events-none">
                <h1 className="font-tourney text-2xl md:text-3xl lg:text-5xl text-white uppercase tracking-tighter leading-[0.8] drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                    It Doesn't Predict The Market.<br />
                    It Understands It.
                </h1>
                <p className="mt-4 font-tourney text-[9px] md:text-xs text-white/30 uppercase tracking-[0.4em] max-w-sm leading-loose">
                    First autonomous agent learning from every rally and crash.
                </p>
            </div>

            {/* Action Buttons - Centered at the bottom */}
            <div className="absolute bottom-20 md:bottom-28 z-10 flex flex-col items-center gap-6 px-10">
                <div className="font-tourney px-5 py-1 text-[9px] font-semibold tracking-widest text-[#94a3b8] uppercase bg-white/5 rounded-full border border-white/10 backdrop-blur-md">
                    Autonomous Intelligence • Global Signal
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                    <button className="px-10 py-3.5 bg-white text-black font-black font-tourney text-[9px] uppercase tracking-[0.2em] rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.2)] cursor-pointer">
                        Sync Terminal
                    </button>
                    <button className="px-10 py-3.5 bg-white/5 hover:bg-white/10 text-white font-bold font-tourney text-[9px] uppercase tracking-[0.2em] rounded-full border border-white/20 backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer">
                        View Models
                    </button>
                </div>
            </div>

            {/* Telemetry HUD (Bottom Sides) */}
            <div className="absolute bottom-10 left-10 z-20 hidden md:flex flex-col gap-1 text-white/20 font-mono text-[8px] uppercase tracking-[0.4em] items-start">
                <div className="flex items-center gap-2 text-white/40">
                    <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                    <span className="font-mono tracking-widest pt-0.5">AGENT-092-ACTIVE</span>
                </div>
            </div>

            <div className="absolute bottom-10 right-10 z-20 hidden md:flex flex-col gap-1 text-white/20 font-mono text-[8px] uppercase tracking-[0.4em] items-end">
                <span className="text-white/40 font-mono tracking-widest pt-0.5">SIGNAL: 100% / 0.12MS</span>
            </div>
        </section>
    );
}

// ITlVcAmDR35u1ebI
// xhcFyecBEnHMHBlv