import { useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, Fingerprint, Radar, ShieldCheck, Sparkles } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <section className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-16 sm:px-6 lg:py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-fuchsia-400/[0.07]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-300/[0.09]" />
      <div className="animate-fade-up relative z-10 mx-auto w-full max-w-5xl text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-fuchsia-300/15 bg-fuchsia-300/[0.07] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-fuchsia-200 sm:text-xs">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-300 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-fuchsia-300" />
          </span>
          A social data learning lab
        </div>

        <div className="relative mx-auto mt-9 flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-violet-500/25 to-pink-500/20 blur-2xl" />
          <div className="relative flex h-full w-full items-center justify-center rounded-[2rem] border border-white/10 bg-white/[0.055] shadow-2xl shadow-fuchsia-950/30">
            <Eye className="h-12 w-12 text-fuchsia-200 sm:h-14 sm:w-14" strokeWidth={1.35} />
            <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-[#171020] text-pink-200 shadow-lg">
              <Radar className="h-4 w-4" />
            </span>
          </div>
        </div>

        <p className="mt-8 text-sm font-medium tracking-wide text-zinc-400">Ever wondered who’s behind the screen?</p>
        <h1 className="mx-auto mt-3 max-w-4xl font-display text-5xl font-extrabold leading-[0.98] tracking-[-0.055em] text-white sm:text-7xl lg:text-8xl">
          Who&apos;s
          <span className="block bg-gradient-to-r from-violet-300 via-fuchsia-300 to-rose-300 bg-clip-text pb-2 text-transparent">
            lurking?
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
          Explore how a social-platform submission moves from a simple interface to a secure backend and database.
          Curious by design. Built for learning.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate('/select-platform')}
            className="group inline-flex min-w-48 items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 px-7 py-4 text-sm font-bold text-white shadow-[0_12px_45px_rgba(192,38,211,0.24)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_55px_rgba(217,70,239,0.34)] focus:outline-none focus:ring-2 focus:ring-fuchsia-300 focus:ring-offset-2 focus:ring-offset-[#09070f]"
          >
            Get started
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <span className="inline-flex items-center gap-2 px-3 py-3 text-xs text-zinc-500">
            <ShieldCheck className="h-4 w-4 text-emerald-300/80" />
            Demo experience · No real account access
          </span>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-3 text-left sm:grid-cols-3">
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 backdrop-blur">
            <Fingerprint className="h-5 w-5 text-violet-300" />
            <p className="mt-3 text-sm font-semibold text-zinc-200">Choose a platform</p>
            <p className="mt-1 text-xs leading-5 text-zinc-500">Pick Instagram, TikTok or X.</p>
          </div>
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 backdrop-blur">
            <Sparkles className="h-5 w-5 text-fuchsia-300" />
            <p className="mt-3 text-sm font-semibold text-zinc-200">Try the demo</p>
            <p className="mt-1 text-xs leading-5 text-zinc-500">Submit a fictional handle.</p>
          </div>
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 backdrop-blur">
            <ShieldCheck className="h-5 w-5 text-emerald-300" />
            <p className="mt-3 text-sm font-semibold text-zinc-200">See it saved</p>
            <p className="mt-1 text-xs leading-5 text-zinc-500">Watch the database confirm it.</p>
          </div>
        </div>

        <p className="mx-auto mt-7 max-w-xl text-[11px] leading-5 text-zinc-600">
          This is an independent educational project, not affiliated with Instagram, TikTok or X.
          Never enter real account credentials.
        </p>
      </div>
    </section>
  );
}
