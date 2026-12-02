import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PlatformIcon from '../components/PlatformIcon';

const PLATFORMS = [
  {
    id: 'Instagram',
    name: 'Instagram',
    tagline: 'Share an Instagram username',
    gradient: 'from-purple-500 via-pink-500 to-amber-400',
    glow: 'group-hover:shadow-pink-500/20',
  },
  {
    id: 'TikTok',
    name: 'TikTok',
    tagline: 'Share a TikTok username',
    gradient: 'from-cyan-400 via-fuchsia-500 to-pink-500',
    glow: 'group-hover:shadow-cyan-500/20',
  },
  {
    id: 'X',
    name: 'X (Twitter)',
    tagline: 'Share an X username',
    gradient: 'from-zinc-200 via-purple-400 to-pink-400',
    glow: 'group-hover:shadow-purple-500/20',
  },
];

export default function SelectPlatformPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const initialUsername =
    location.state?.username || sessionStorage.getItem('whos_lurking_username') || '';

  useEffect(() => {
    if (!initialUsername) {
      navigate('/', { replace: true });
    }
  }, [initialUsername, navigate]);

  if (!initialUsername) {
    return null;
  }

  return (
    <section className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 sm:py-16">
      <div className="animate-fade-up w-full max-w-3xl">
        {/* Back & Username pill */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Change username
          </Link>

          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1.5 text-xs font-semibold text-purple-200">
            <span className="text-zinc-400">Handle:</span>
            <span className="font-mono text-pink-300">@{initialUsername}</span>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Choose a platform for your{' '}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              demo submission.
            </span>
          </h1>
          <p className="mt-3 text-base text-zinc-400 sm:text-lg">
            Choose a platform to open its demo connection page.
          </p>
        </div>

        {/* Platform Selection Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {PLATFORMS.map((platform) => {
            return (
              <button
                key={platform.id}
                type="button"
                onClick={() =>
                  navigate(`/connect/${encodeURIComponent(platform.id)}`, {
                    state: { username: initialUsername },
                  })
                }
                className={`group relative flex flex-col items-center rounded-3xl border border-white/10 bg-white/[0.03] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-white/[0.06] hover:shadow-xl ${platform.glow} cursor-pointer`}
              >
                {/* Icon */}
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${platform.gradient} p-[1px] shadow-lg transition-transform duration-300 group-hover:scale-105`}
                >
                  <div className="flex h-full w-full items-center justify-center rounded-[15px] bg-[#0c0a14] text-white">
                    <PlatformIcon platform={platform.id} className="h-7 w-7" />
                  </div>
                </div>

                {/* Name & Tagline */}
                <h2 className="mt-4 font-display text-lg font-bold text-white">
                  {platform.name}
                </h2>
                <p className="mt-1 text-xs text-zinc-400">{platform.tagline}</p>
              </button>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-zinc-500">
          Demo mode only. No social-media password is requested or stored.
        </p>
      </div>
    </section>
  );
}
