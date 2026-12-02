import { Link, useLocation } from 'react-router-dom';
import { Eye, ShieldCheck } from 'lucide-react';
import { useAuth } from '../auth/AuthProvider';
import { AUTHORIZED_ADMIN_EMAIL } from '../services/supabase';

export default function Layout({ children }) {
  const location = useLocation();
  const { user } = useAuth();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isAuthorizedAdmin = user?.email?.trim().toLowerCase() === AUTHORIZED_ADMIN_EMAIL;

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#08070d] text-zinc-100">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-60" />
        <div className="animate-float-slow absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-violet-600/[0.16] blur-[140px]" />
        <div className="animate-float-reverse absolute -right-40 top-1/4 h-[480px] w-[480px] rounded-full bg-fuchsia-600/[0.12] blur-[140px]" />
        <div className="absolute -bottom-48 left-1/3 h-[420px] w-[420px] rounded-full bg-pink-600/[0.08] blur-[130px]" />
      </div>

      <header className="relative z-10 border-b border-white/[0.06] bg-[#08070d]/75 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/" className="group flex items-center gap-3 text-white transition-opacity hover:opacity-85">
            <span className="flex h-10 w-10 items-center justify-center rounded-[0.9rem] border border-white/10 bg-gradient-to-br from-violet-500/25 to-pink-500/20 text-fuchsia-200 shadow-lg shadow-fuchsia-950/20 transition-transform group-hover:scale-105">
              <Eye className="h-5 w-5" />
            </span>
            <span className="font-display text-base font-extrabold tracking-[0.08em] sm:text-lg">
              WHO&apos;S <span className="bg-gradient-to-r from-violet-300 to-pink-300 bg-clip-text text-transparent">LURKING?</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-emerald-300/10 bg-emerald-300/[0.045] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-200/80 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              Learning sandbox
            </span>
            {isAuthorizedAdmin && (
              <Link
                to={isAdminRoute ? '/' : '/admin'}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.045] px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:border-fuchsia-300/30 hover:bg-fuchsia-300/[0.07] hover:text-white"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-fuchsia-200" />
                {isAdminRoute ? 'Back to app' : 'Admin dashboard'}
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col">{children}</main>

      <footer className="relative z-10 border-t border-white/[0.06] bg-[#08070d]/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-[11px] text-zinc-600 sm:flex-row sm:px-6 sm:text-left">
          <p className="font-semibold tracking-wide text-zinc-500">WHO&apos;S LURKING? <span className="text-fuchsia-300">·</span> A social data lab</p>
          <p>Independent educational project · No real account access</p>
        </div>
      </footer>
    </div>
  );
}
