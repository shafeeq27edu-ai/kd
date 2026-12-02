import { Link, useLocation } from 'react-router-dom';
import { Eye, ShieldCheck } from 'lucide-react';

export default function Layout({ children }) {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="relative min-h-screen flex flex-col bg-[#07060b] text-zinc-100 overflow-hidden">
      {/* Ambient background glow & grid */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-70" />
        <div className="animate-float-slow absolute -top-36 -left-32 h-[460px] w-[460px] rounded-full bg-purple-600/20 blur-[130px]" />
        <div className="animate-float-reverse absolute top-1/3 -right-32 h-[440px] w-[440px] rounded-full bg-pink-600/18 blur-[130px]" />
        <div className="absolute -bottom-40 left-1/3 h-[360px] w-[360px] rounded-full bg-fuchsia-700/15 blur-[120px]" />
      </div>

      {/* Top Navigation */}
      <header className="relative z-10 border-b border-white/8 bg-[#07060b]/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            to="/"
            className="group flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg shadow-purple-500/25 transition-transform duration-300 group-hover:scale-105">
              <Eye className="h-5 w-5 text-white" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight sm:text-xl">
              WHO&apos;S{' '}
              <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                LURKING?
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-pink-400 animate-pulse" />
              4K Radar Active
            </span>

            <Link
              to={isAdmin ? '/' : '/admin/login'}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                isAdmin
                  ? 'border-pink-500/40 bg-pink-500/15 text-pink-200 hover:bg-pink-500/25'
                  : 'border-white/10 bg-white/5 text-zinc-300 hover:border-purple-400/40 hover:bg-white/10 hover:text-white'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {isAdmin ? 'Back to App' : 'Admin'}
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col">{children}</main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/8 bg-[#07060b]/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-zinc-500 sm:flex-row sm:px-6">
          <p className="font-medium text-zinc-400">
            WHO&apos;S LURKING? 👀 &middot; Social Analytics Demo
          </p>
          <p>Built for learning &amp; PostgreSQL persistence &middot; No real account access</p>
        </div>
      </footer>
    </div>
  );
}
