import { useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, Loader2, LockKeyhole, ShieldCheck } from 'lucide-react';
import PlatformIcon from '../components/PlatformIcon';
import { createSubmission } from '../services/api';

const PLATFORM_NAMES = { Instagram: 'Instagram', TikTok: 'TikTok', X: 'X' };

export default function ConnectionPage() {
  const { platform: platformParam } = useParams();
  const platform = PLATFORM_NAMES[platformParam];
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const submitLockRef = useRef(false);

  if (!platform) {
    return (
      <section className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold text-white">Platform not found</h1>
          <Link to="/select-platform" className="mt-4 inline-block text-sm text-fuchsia-300">Choose another platform</Link>
        </div>
      </section>
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitLockRef.current) return;
    const cleanedUsername = username.trim().replace(/^@+/, '');
    if (!cleanedUsername || cleanedUsername.length > 100) {
      setError('Enter a demo username between 1 and 100 characters.');
      return;
    }
    if (password.length < 8 || password.length > 128) {
      setError('Enter a demo password between 8 and 128 characters.');
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    setError('');
    try {
      const submission = await createSubmission({ username: cleanedUsername, password, platform });
      setPassword('');
      navigate('/success', { state: { submission } });
    } catch (err) {
      setError(err.response?.data?.error || 'Could not save your demo record. Please try again.');
      submitLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
      <div className="animate-fade-up w-full max-w-5xl">
        <Link to="/select-platform" className="inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          All platforms
        </Link>

        <div className="mt-7 grid overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#100d18]/80 shadow-2xl shadow-black/30 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="relative hidden min-h-[560px] flex-col justify-between overflow-hidden border-r border-white/[0.07] bg-gradient-to-br from-violet-950/70 via-[#171020] to-[#100d18] p-9 lg:flex">
            <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-fuchsia-500/15 blur-[90px]" />
            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-fuchsia-200">
                <PlatformIcon platform={platform} className="h-7 w-7" />
              </div>
              <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-fuchsia-200/80">Step 02 · Demo profile</p>
              <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-white">
                Your identity,<br />without the risk.
              </h1>
              <p className="mt-4 max-w-xs text-sm leading-7 text-zinc-400">
                A simulated sign-in form to demonstrate validation, password hashing and database storage.
              </p>
            </div>
            <div className="relative rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                <ShieldCheck className="h-4 w-4 text-emerald-300" /> Demo sandbox
              </div>
              <p className="mt-2 text-xs leading-5 text-zinc-500">No social login, OAuth connection or access to a real account.</p>
            </div>
          </aside>

          <div className="p-6 sm:p-9 lg:p-11">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-fuchsia-200 lg:hidden">
                <PlatformIcon platform={platform} className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-fuchsia-300">{platform} · Demo</p>
                <p className="mt-1 text-xs text-zinc-500">A simulated connection flow</p>
              </div>
            </div>

            <h2 className="mt-8 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Sign in to continue</h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-zinc-400">
              Enter a made-up ID and password to create a sample database record.
            </p>

            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-violet-300/15 bg-violet-300/[0.05] p-4">
              <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-violet-200" />
              <p className="text-xs leading-5 text-violet-100/75">
                Demo only: use fictional credentials you created for this project, never a real social-media password.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label htmlFor="demo-username" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-zinc-300">
                  {platform} ID / username
                </label>
                <div className="flex items-center rounded-2xl border border-white/10 bg-black/20 transition focus-within:border-fuchsia-300/50 focus-within:ring-2 focus-within:ring-fuchsia-400/10">
                  <span className="pl-4 font-mono text-sm text-zinc-500">@</span>
                  <input
                    id="demo-username"
                    type="text"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck="false"
                    maxLength={100}
                    required
                    value={username}
                    onChange={(event) => { setUsername(event.target.value); if (error) setError(''); }}
                    placeholder="your_demo_id"
                    className="w-full rounded-r-2xl bg-transparent px-3 py-4 text-sm text-white outline-none placeholder:text-zinc-600"
                  />
                </div>
                <p className="mt-2 text-[11px] text-zinc-600">Example: demo_creator_24</p>
              </div>

              <div>
                <label htmlFor="demo-password" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-zinc-300">
                  Password
                </label>
                <div className="flex items-center rounded-2xl border border-white/10 bg-black/20 transition focus-within:border-fuchsia-300/50 focus-within:ring-2 focus-within:ring-fuchsia-400/10">
                  <input
                    id="demo-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    maxLength={128}
                    minLength={8}
                    required
                    value={password}
                    onChange={(event) => { setPassword(event.target.value); if (error) setError(''); }}
                    placeholder="Enter a demo password"
                    className="w-full rounded-l-2xl bg-transparent px-4 py-4 text-sm text-white outline-none placeholder:text-zinc-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="mr-2 rounded-xl p-2 text-zinc-500 transition hover:bg-white/5 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <p className="mt-2 text-[11px] text-zinc-600">Use 8–128 characters. This demo stores only a secure hash.</p>
              </div>

              {error && (
                <div role="alert" className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/[0.07] px-3.5 py-3 text-sm text-rose-200">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting || !username.trim() || password.length < 8}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-fuchsia-950/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-fuchsia-900/40 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                {isSubmitting ? 'Saving demo record…' : 'Register demo account'}
                {!isSubmitting && <ArrowRight className="ml-auto h-4 w-4 transition-transform group-hover:translate-x-1" />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
