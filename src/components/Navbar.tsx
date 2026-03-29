"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-8 flex items-center justify-between pointer-events-none">
            {/* Logo */}
            <div className="flex items-center gap-3 group cursor-pointer pointer-events-auto shadow-[0_0_20px_rgba(0,0,0,0.8)] rounded-lg backdrop-blur bg-black/50 p-2">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-tourney text-black text-xl font-black rotate-[-10deg] group-hover:rotate-0 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                    Q
                </div>
                <span className="font-tourney text-white text-xl uppercase tracking-[0.2em] font-medium pt-1">Quanix</span>
            </div>

            {/* Navigation Links */}
            <div className="hidden lg:flex items-center gap-6 bg-black/80 backdrop-blur-2xl px-10 py-3.5 rounded-full border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.8)] pointer-events-auto">
                {[
                    { name: 'Terminal', path: '/terminal' },
                    { name: 'Brain', path: '/brain' },
                    { name: 'Arena', path: '/arena' },
                    { name: 'Matrix', path: '/matrix' },
                    { name: 'Market', path: '/leaderboard' },
                    { name: 'Intelligence', path: '/how-it-works' },
                    { name: 'Network', path: '/docs' }
                ].map((item) => {
                    const isActive = pathname === item.path;
                    return (
                        <Link
                            key={item.name}
                            href={item.path}
                            className={`font-tourney text-[9px] uppercase tracking-[0.3em] font-black transition-all hover:scale-110 ${isActive ? 'text-white drop-shadow-[0_0_10px_white]' : 'text-white/50 hover:text-white'}`}
                        >
                            {item.name}
                        </Link>
                    );
                })}
            </div>

            {/* CTA Button */}
            <div>
                <button className="font-tourney px-8 py-3 font-black text-[10px] uppercase tracking-[0.2em] text-black bg-white rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)] cursor-pointer">
                    Sync Terminal
                </button>
            </div>
        </nav>
    );
}
