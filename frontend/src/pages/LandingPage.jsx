import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, AlertCircle, ArrowRight } from 'lucide-react';
import { InstagramIcon } from '../components/PlatformIcon';

export default function LandingPage() {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    sessionStorage.removeItem('whos_lurking_username');
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = username.trim().replace(/^@+/, '');

    if (!cleaned) {
      setError('Drop a username first so we know whose tea to spill.');
      return;
    }

    if (cleaned.length > 100) {
      setError('Username must be 100 characters or fewer.');
      return;
    }

    setError('');
    navigate('/select-platform', { state: { username: cleaned } });
  };

  return (
    <section className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 sm:py-20">
      <div className="animate-fade-up w-full max-w-2xl text-center">
        {/* Top pill */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-purple-200 shadow-sm shadow-purple-500/10">
          <Sparkles className="h-3.5 w-3.5 text-pink-400" />
          SOCIAL ACCOUNT FLOW &middot; DEMO EXPERIENCE
        </div>

        {/* Main Headline */}
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl leading-[1.1]">
          Welcome. Let&apos;s see{' '}
          <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
            who&apos;s lurking.
          </span>{' '}
          <span className="inline-block">👀</span>
        </h1>

        {/* Subheadline */}
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          Practice a demo connection flow. Only your username, platform, and demo text
          are stored; this cannot show who viewed a profile or access a social account.
        </p>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto mt-10 max-w-xl rounded-3xl border border-white/10 bg-white/[0.03] p-4 shadow-2xl shadow-purple-950/30 backdrop-blur-xl sm:p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <InstagramIcon
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-pink-400/80"
              />
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter a social media username..."
                aria-label="Social media username"
                className="w-full rounded-2xl border border-white/10 bg-[#0d0b14]/90 py-3.5 pl-12 pr-4 text-sm text-white placeholder-zinc-500 transition-all duration-200 focus:border-fuchsia-400/70 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/25 sm:text-base"
              />
            </div>

            <button
              type="submit"
              className="group relative inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 px-6 py-3.5 text-sm font-bold text-white shadow-[0_0_28px_rgba(217,70,239,0.4)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_38px_rgba(236,72,153,0.6)] active:scale-[0.99] cursor-pointer sm:text-base whitespace-nowrap"
            >
              <span>Choose a platform</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-300 sm:text-sm"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </form>

        {/* Subtle trust / demo note */}
        <p className="mt-5 text-xs text-zinc-500">
          Demo connection flow · No social account is connected.
        </p>
      </div>
    </section>
  );
}
