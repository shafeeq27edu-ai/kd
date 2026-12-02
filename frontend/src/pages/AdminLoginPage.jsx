import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, Loader2, LockKeyhole, ShieldCheck } from 'lucide-react';
import { useAuth } from '../auth/AuthProvider';
import supabase, { AUTHORIZED_ADMIN_EMAIL } from '../services/supabase';

export default function AdminLoginPage() {
  const { user, loading, signInWithPassword, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(
    location.state?.unauthorized ? 'Unauthorized Access. This account cannot access the admin dashboard.' : '',
  );

  useEffect(() => {
    if (loading || !user) return;

    if (user.email?.trim().toLowerCase() === AUTHORIZED_ADMIN_EMAIL) {
      navigate('/admin', { replace: true });
      return;
    }

    signOut()
      .then(() => {
        setError('Unauthorized Access. This account cannot access the admin dashboard.');
      })
      .catch((signOutError) => {
        console.error('Unable to end an unauthorized admin session:', signOutError);
        setError('Unauthorized Access. Sign out of this account and try again.');
      });
  }, [loading, navigate, signOut, user]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setError('');

    try {
      const { user: signedInUser } = await signInWithPassword({ email, password });
      if (signedInUser?.email?.trim().toLowerCase() !== AUTHORIZED_ADMIN_EMAIL) {
        await signOut();
        setError('Unauthorized Access. This account cannot access the admin dashboard.');
        return;
      }

      const destination = location.state?.from?.pathname || '/admin';
      navigate(destination === '/admin' ? destination : '/admin', { replace: true });
    } catch (signInError) {
      setError(
        signInError.message === 'Supabase authentication is not configured.'
          ? signInError.message
          : signInError.message || 'Unable to sign in. Check your credentials and try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 sm:py-16">
      <div className="animate-fade-up w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-2xl shadow-purple-950/40 backdrop-blur-xl sm:p-9">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-[0_0_30px_rgba(217,70,239,0.35)]">
          <LockKeyhole className="h-8 w-8" />
        </div>
        <p className="mt-5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-fuchsia-300">
          Restricted area
        </p>
        <h1 className="mt-2 text-center font-display text-3xl font-extrabold tracking-tight text-white">
          Admin sign in
        </h1>
        <p className="mt-2 text-center text-sm text-zinc-400">
          Sign in with the authorized administrator account.
        </p>

        {!supabase && (
          <div role="alert" className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-100">
            Configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable admin sign in.
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-3 text-sm text-rose-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="mb-1.5 block text-sm font-medium text-zinc-300">
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0b0912] px-4 py-3 text-sm text-white outline-none transition focus:border-fuchsia-400/60 focus:ring-2 focus:ring-fuchsia-500/20"
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="mb-1.5 block text-sm font-medium text-zinc-300">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0b0912] px-4 py-3 text-sm text-white outline-none transition focus:border-fuchsia-400/60 focus:ring-2 focus:ring-fuchsia-500/20"
            />
          </div>
          <button
            type="submit"
            disabled={submitting || loading || !supabase}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 px-5 py-3.5 text-sm font-bold text-white shadow-[0_0_24px_rgba(217,70,239,0.3)] transition hover:shadow-[0_0_32px_rgba(236,72,153,0.5)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting || loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ShieldCheck className="h-4 w-4" />
            )}
            {submitting ? 'Signing in...' : 'Sign in securely'}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-zinc-500">
          Authorized account: {AUTHORIZED_ADMIN_EMAIL}
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
        >
          <Eye className="h-4 w-4" />
          Return to the app
        </Link>
      </div>
    </section>
  );
}
