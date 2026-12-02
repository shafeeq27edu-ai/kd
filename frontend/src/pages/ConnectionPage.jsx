import { useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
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

  const [username, setUsername] = useState(location.state?.username || '');
  const [demoTextValue, setDemoTextValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const submitLockRef = useRef(false);

  if (!platform) {
    return (
      <section className="flex flex-1 items-center justify-center">
        <Link to="/select-platform" className="text-fuchsia-300">
          Choose another platform
        </Link>
      </section>
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitLockRef.current) return;

    const cleanedUsername = username.trim().replace(/^@+/, '');
    const cleanedDemoTextValue = demoTextValue.trim();

    if (!cleanedUsername || cleanedUsername.length > 100) {
      setError('Enter a username of up to 100 characters.');
      return;
    }

    if (!cleanedDemoTextValue || cleanedDemoTextValue.length > 100) {
      setError('Enter a value of up to 100 characters.');
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    setError('');

    try {
      const submission = await createSubmission({
        username: cleanedUsername,
        platform,
        demoTextValue: cleanedDemoTextValue,
      });

      navigate('/success', { state: { submission } });
    } catch (error) {
      setError(
        error.response?.data?.error || 'Could not save your record. Please try again.',
      );
      submitLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section className="flex flex-1 items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        <Link
          to="/select-platform"
          state={{ username }}
          className="mb-6 inline-block text-sm text-zinc-400 hover:text-white"
        >
          ← Back
        </Link>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 shadow-2xl backdrop-blur-xl">

          <h1 className="mb-8 text-center text-3xl font-bold text-white">
            {platform}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="text"
              autoComplete="off"
              maxLength={100}
              value={demoTextValue}
              onChange={(event) => {
                setDemoTextValue(event.target.value);
                if (error) setError('');
              }}
              placeholder="Enter text"
              className="w-full rounded-xl border border-white/10 bg-[#0d0b14] px-4 py-4 text-sm text-white placeholder-zinc-500 outline-none focus:border-fuchsia-400"
            />

            <input
              type="text"
              autoComplete="username"
              maxLength={100}
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                if (error) setError('');
              }}
              placeholder={`${platform} username`}
              className="w-full rounded-xl border border-white/10 bg-[#0d0b14] px-4 py-4 text-sm text-white placeholder-zinc-500 outline-none focus:border-fuchsia-400"
            />

            {error && (
              <p role="alert" className="text-sm text-rose-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 px-6 py-4 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Saving...
                </>
              ) : (
                'Continue'
              )}
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}
