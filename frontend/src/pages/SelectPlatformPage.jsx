import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Instagram, Music2 } from 'lucide-react';
import PlatformIcon from '../components/PlatformIcon';

const PLATFORMS = [
  {
    id: 'Instagram',
    name: 'Instagram',
    handle: '@instagram',
    description: 'Photo, video and stories',
    gradient: 'from-amber-300 via-pink-500 to-violet-600',
    glow: 'group-hover:shadow-pink-500/10',
  },
  {
    id: 'TikTok',
    name: 'TikTok',
    handle: '@tiktok',
    description: 'Short-form video',
    gradient: 'from-cyan-300 via-fuchsia-500 to-rose-500',
    glow: 'group-hover:shadow-cyan-500/10',
  },
  {
    id: 'X',
    name: 'X',
    handle: '@x',
    description: 'Posts and conversations',
    gradient: 'from-zinc-200 via-zinc-400 to-violet-400',
    glow: 'group-hover:shadow-violet-500/10',
  },
];

export default function SelectPlatformPage() {
  const navigate = useNavigate();

  return (
    <section className="flex flex-1 items-center justify-center px-4 py-14 sm:px-6">
      <div className="animate-fade-up mx-auto w-full max-w-5xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          Back home
        </Link>

        <div className="mt-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-fuchsia-300">Step 01 · Select a network</p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Where are we <span className="bg-gradient-to-r from-violet-300 to-pink-300 bg-clip-text text-transparent">looking?</span>
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-400">
            Choose a platform to open its themed demo form. Your selection is only used to label the test record.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PLATFORMS.map((platform, index) => (
            <button
              key={platform.id}
              type="button"
              onClick={() => navigate(`/connect/${encodeURIComponent(platform.id)}`)}
              className={`group relative overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-white/[0.035] p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] hover:shadow-2xl ${platform.glow}`}
            >
              <div className={`pointer-events-none absolute -right-14 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${platform.gradient} opacity-[0.09] blur-3xl transition duration-500 group-hover:opacity-20`} />
              <div className="relative flex items-start justify-between">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${platform.gradient} p-px shadow-lg`}>
                  <div className="flex h-full w-full items-center justify-center rounded-[15px] bg-[#100d18] text-white">
                    <PlatformIcon platform={platform.id} className="h-7 w-7" />
                  </div>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 transition group-hover:border-fuchsia-300/30 group-hover:text-fuchsia-200">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
              <div className="relative mt-12">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">0{index + 1} / social network</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">{platform.name}</h2>
                <p className="mt-2 text-sm text-zinc-400">{platform.description}</p>
                <p className="mt-6 border-t border-white/[0.08] pt-4 font-mono text-xs text-zinc-500">{platform.handle}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-300/15 bg-amber-300/[0.045] p-4">
          <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-amber-300" />
          <p className="text-xs leading-5 text-amber-100/70">
            <span className="font-semibold text-amber-100">A quick safety note:</span> These are visual simulations only.
            Use a made-up username; no real social account is accessed or authenticated.
          </p>
        </div>
      </div>
    </section>
  );
}
