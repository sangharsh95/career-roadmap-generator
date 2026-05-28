import Link from 'next/link';
import { Compass, Clock, Home } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="glass sticky top-0 z-50 px-6 py-4 border-b border-[var(--card-border)]">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-gradient-to-r from-blue-500 to-emerald-400 p-2 rounded-lg group-hover:scale-105 transition-transform">
            <Compass size={24} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-emerald-400 transition-all">
            Margdarshak AI
          </span>
        </Link>
        
        <div className="flex gap-6 items-center">
          <Link href="/" className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
            <Home size={18} />
            <span>Dashboard</span>
          </Link>
          <Link href="/history" className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
            <Clock size={18} />
            <span>History</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
