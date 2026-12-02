import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Home, ShieldCheck } from 'lucide-react';
import PlatformIcon from '../components/PlatformIcon';
import { useAuth } from '../auth/AuthProvider';
import { AUTHORIZED_ADMIN_EMAIL } from '../services/supabase';

export default function SuccessPage() {
  const location = useLocation();
  const submission = location.state?.submission;
  const { user } = useAuth();
  const isAuthorizedAdmin = user?.email?.trim().toLowerCase() === AUTHORIZED_ADMIN_EMAIL;

  if (!submission) {
    return (
      <section className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="animate-fade-up w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center backdrop-blur-xl">
          <h1 className="font-display text-2xl font-bold text-white">No active preview</h1>
          <p className="mt-2 text-sm text-zinc-400">
            Start from the homepage to preview a username and platform locally.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-purple-500/25 transition-transform hover:scale-[1.02]"
          >
            <Home className="h-4 w-4" />
            Return to Homepage
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 sm:py-16">
      <div className="animate-fade-up w-full max-w-lg rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center shadow-2xl shadow-purple-950/30 backdrop-blur-xl sm:p-10">
        {/* Animated Success Icon */}
        <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
          <span className="animate-pulse-ring absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/40 to-pink-500/40" />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-[0_0_28px_rgba(236,72,153,0.5)]">
            <CheckCircle2 className="h-9 w-9" />
          </div>
        </div>

        {/* Confirmation Text */}
        <h1 className="mt-7 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Your demo record is{' '}
          <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
            saved.
          </span>
        </h1>
        <p className="mt-3 text-base text-zinc-400">
          Your username, platform, and demo password were saved. No social account was connected, and
          this demo cannot identify profile visitors.
        </p>

        {/* Local Preview Summary */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#0c0a14]/80 p-5 text-left">
          <div className="flex items-center justify-between border-b border-white/8 pb-3.5">
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Username
            </span>
            <span className="font-mono text-sm font-semibold text-pink-300">
              @{submission.username}
            </span>
          </div>

          <div className="flex items-center justify-between pt-3.5">
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Platform
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-200">
              <PlatformIcon platform={submission.platform} className="h-3.5 w-3.5" />
              {submission.platform === 'X' ? 'X (Twitter)' : submission.platform}
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-white/8 pt-3.5">
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Password
            </span>
            <span className="font-mono text-sm font-semibold text-fuchsia-300">
              {submission.demoTextValue}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 px-6 py-3.5 text-sm font-bold text-white shadow-[0_0_24px_rgba(217,70,239,0.4)] transition-all duration-200 hover:scale-[1.02]"
          >
            <Home className="h-4 w-4" />
            Return to Homepage
          </Link>

          {isAuthorizedAdmin && (
            <Link
              to="/admin"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 text-sm font-semibold text-zinc-300 transition-colors hover:border-purple-400/40 hover:bg-white/10 hover:text-white"
            >
              <ShieldCheck className="h-4 w-4" />
              View in Admin
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
