import { useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Loader2, ShieldAlert, Sparkles } from 'lucide-react';
import PlatformIcon from '../components/PlatformIcon';
import { createSubmission } from '../services/api';

const PLATFORM_NAMES = {
  Instagram: 'Instagram',
  TikTok: 'TikTok',
  X: 'X',
};

export default function ConnectionPage() {
  const { platform: platformParam } = useParams();
  const platform = PLATFORM_NAMES[platformParam];
  const location = useLocation();
  const navigate = useNavigate();
  const [username, setUsername] = useState(
    location.state?.username || sessionStorage.getItem('whos_lurking_username') || '',
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const submitLockRef = useRef(false);

  if (!platform) {
    return (
      <section className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold text-white">Platform not found</h1>
          <Link to="/select-platform" className="mt-4 inline-block text-sm text-fuchsia-300">
            Choose another platform
          </Link>
        </div>
      </section>
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitLockRef.current) return;

    const cleanedUsername = username.trim().replace(/^@+/, '');
    if (!cleanedUsername || cleanedUsername.length > 100) {
      setError('Enter a username of 1 to 100 characters.');
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    setError('');

    try {
      const submission = await createSubmission({
        username: cleanedUsername,
        platform,
      });
      sessionStorage.removeItem('whos_lurking_username');
      navigate('/success', { state: { submission } });
    } catch (err) {
      setError(
        err.response?.data?.error ||
          'Could not save your demo submission. Please try again.',
      );
      submitLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 sm:py-16">
      <div className="animate-fade-up w-full max-w-xl">
        <Link
          to="/select-platform"
          state={{ username }}
          className="mb-7 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Choose another platform
        </Link>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-purple-950/30 backdrop-blur-xl sm:p-9">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-purple-500/20 to-pink-500/20 text-pink-300 shadow-[0_0_28px_rgba(217,70,239,0.2)]">
            <PlatformIcon platform={platform} className="h-8 w-8" />
          </div>

          <h1 className="mt-6 text-center font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Connect your {platform} account.
          </h1>
          <p className="mt-3 text-center text-sm text-zinc-400">
            Enter your public username to record a demo submission.
          </p>

          <div className="mt-7 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-4 text-sm text-amber-100/90">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
              <div>
                <p className="font-semibold text-amber-200">DEMO MODE — no social account is connected</p>
                <p className="mt-1 text-xs leading-relaxed text-amber-100/75">
                  This project has no social OAuth provider configured. We never ask for or store
                  your social-media password. Only your username, platform, submission time, and
                  demo status are recorded. This cannot identify profile visitors.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block text-sm font-medium text-zinc-300" htmlFor="social-username">
              {platform} username
            </label>
            <div className="relative">
              <PlatformIcon
                platform={platform}
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-pink-400"
              />
              <input
                id="social-username"
                type="text"
                autoComplete="username"
                maxLength={100}
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                  if (error) setError('');
                }}
                placeholder={`Enter your ${platform} username`}
                className="w-full rounded-2xl border border-white/10 bg-[#0d0b14]/90 py-3.5 pl-12 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-fuchsia-400/70 focus:ring-2 focus:ring-fuchsia-500/25"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-3 text-sm text-rose-200"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 px-6 py-3.5 text-sm font-bold text-white shadow-[0_0_28px_rgba(217,70,239,0.4)] transition-all hover:scale-[1.01] hover:shadow-[0_0_38px_rgba(236,72,153,0.55)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Recording demo submission...
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5" />
                  Continue with {platform}
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
