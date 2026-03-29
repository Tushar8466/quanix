"use client";

export default function Footer() {
    return (
        <footer className="w-full py-20 bg-black border-t border-white/5 relative overflow-hidden flex flex-col items-center">
            {/* Ambient Background Light */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-white/5 blur-[120px] rounded-full pointer-events-none" />
            
            <div className="max-w-7xl mx-auto px-10 relative z-10 w-full flex flex-col md:flex-row justify-between items-start gap-12 lg:gap-20">
                <div className="flex flex-col gap-6 max-w-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-white rounded flex items-center justify-center font-tourney text-black text-xs font-black rotate-[-10deg]">
                            Q
                        </div>
                        <span className="font-tourney text-white text-lg uppercase tracking-[0.2em] font-medium pt-1">Quanix</span>
                    </div>
                    <p className="font-tourney text-[9px] md:text-[10px] text-white/20 uppercase tracking-[0.3em] font-medium leading-loose">
                        Designed for the elite, executed by the autonomous. Every signal is a promise of stability and growth.
                    </p>
                </div>
                
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-16 lg:gap-24">
                    <div className="flex flex-col gap-6">
                        <div className="font-tourney text-white/50 text-[10px] uppercase tracking-[0.4em] mb-2">Systems</div>
                        {['Terminal', 'Core V4', 'Network', 'Security'].map(item => (
                            <a key={item} href="#" className="font-tourney text-[9px] text-white/20 hover:text-white uppercase tracking-[0.3em] font-black transition-colors">
                                {item}
                            </a>
                        ))}
                    </div>
                    <div className="flex flex-col gap-6">
                        <div className="font-tourney text-white/50 text-[10px] uppercase tracking-[0.4em] mb-2">Company</div>
                        {['Press', 'Legal', 'Privacy', 'Contact'].map(item => (
                            <a key={item} href="#" className="font-tourney text-[9px] text-white/20 hover:text-white uppercase tracking-[0.3em] font-black transition-colors">
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-20 flex pt-10 border-t border-white/5 w-full flex-col md:flex-row items-center justify-between font-tourney text-[8px] text-white/10 uppercase tracking-[0.5em] px-10 max-w-7xl">
                <span>© 2026 Quanix Protocol. Unauthorized access strictly prohibited.</span>
                <span className="mt-4 md:mt-0 font-mono">LATENCY: 0.12MS / SIGNAL: 100%</span>
            </div>
        </footer>
    );
}
