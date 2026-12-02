import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import PlatformIcon from '../components/PlatformIcon';

const PLATFORMS = [
  {
    id: 'Instagram',
    name: 'Instagram',
    description: 'Try the Instagram-style demo flow',
    gradient: 'from-purple-500 via-pink-500 to-amber-400',
    glow: 'hover:shadow-pink-500/15',
  },
  {
    id: 'TikTok',
    name: 'TikTok',
    description: 'Try the TikTok-style demo flow',
    gradient: 'from-cyan-400 via-fuchsia-500 to-pink-500',
    glow: 'hover:shadow-cyan-500/15',
  },
  {
    id: 'X',
    name: 'X (Twitter)',
    description: 'Try the X-style demo flow',
    gradient: 'from-zinc-200 via-purple-400 to-pink-400',
    glow: 'hover:shadow-purple-500/15',
  },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <section className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 sm:py-16">
      <div className="animate-fade-up w-full max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-purple-200 shadow-sm shadow-purple-500/10">
          <Sparkles className="h-3.5 w-3.5 text-pink-400" />
          SOCIAL ACCOUNT FLOW · LEARNING LAB
        </div>

        <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
          Choose your{' '}
          <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
            social platform.
          </span>{' '}
          <span className="inline-block">👀</span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          Select a platform to explore its demo account form and see how a submission travels
          through the frontend, Express API, and database.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {PLATFORMS.map((platform) => (
            <button
              key={platform.id}
              type="button"
              onClick={() => navigate(`/connect/${encodeURIComponent(platform.id)}`)}
              className={`group flex flex-col items-center rounded-3xl border border-white/10 bg-white/[0.03] p-7 text-center shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-white/[0.06] hover:shadow-xl ${platform.glow}`}
            >
              <span className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${platform.gradient} p-[1px] shadow-lg transition-transform duration-300 group-hover:scale-105`}>
                <span className="flex h-full w-full items-center justify-center rounded-[15px] bg-[#0c0a14] text-white">
                  <PlatformIcon platform={platform.id} className="h-7 w-7" />
                </span>
              </span>
              <span className="mt-5 font-display text-xl font-bold text-white">
                {platform.name}
              </span>
              <span className="mt-2 min-h-10 text-sm leading-relaxed text-zinc-400">
                {platform.description}
              </span>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-fuchsia-300 transition-colors group-hover:text-pink-200">
                Choose platform
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-amber-500/20 bg-amber-500/[0.06] px-4 py-3 text-left">
          <p className="text-sm font-semibold text-amber-200">Learning demo only</p>
          <p className="mt-1 text-xs leading-relaxed text-amber-100/70">
            These are simulated platform flows. Use fictional test usernames only. This project
            does not collect real social-media passwords or connect to real social accounts.
          </p>
        </div>
      </div>
    </section>
  );
}
