import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Database,
  Loader2,
  RefreshCw,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import PlatformIcon, { InstagramIcon, TikTokIcon, XTwitterIcon } from '../components/PlatformIcon';
import StatCard from '../components/StatCard';
import { deleteSubmission, getStats, getSubmissions } from '../services/api';
import { useAuth } from '../auth/AuthProvider';
import { useNavigate } from 'react-router-dom';

const PLATFORM_FILTERS = ['All', 'Instagram', 'TikTok', 'X'];

export default function AdminDashboardPage() {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useState([]);
  const [stats, setStats] = useState({ total: 0, instagram: 0, tiktok: 0, x: 0 });
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/admin/login', { replace: true });
    } catch (logoutError) {
      setError(logoutError.message || 'Unable to log out. Please try again.');
    }
  };

  const fetchDashboardData = useCallback(async (isManualRefresh = false) => {
    if (isManualRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError('');

    try {
      const [submissionsData, statsData] = await Promise.all([
        getSubmissions(),
        getStats(),
      ]);
      setSubmissions(submissionsData);
      setStats(statsData);
    } catch (err) {
      const message =
        err.response?.data?.error ||
        'Unable to reach the backend API. Ensure Express and PostgreSQL are running.';
      setError(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData(false);
  }, [fetchDashboardData]);

  const handleDelete = async (id) => {
    setDeletingId(id);
    setError('');

    try {
      await deleteSubmission(id);
      const deletedItem = submissions.find((item) => item.id === id);
      setSubmissions((prev) => prev.filter((item) => item.id !== id));

      if (deletedItem) {
        setStats((prev) => ({
          total: Math.max(0, prev.total - 1),
          instagram:
            deletedItem.platform === 'Instagram'
              ? Math.max(0, prev.instagram - 1)
              : prev.instagram,
          tiktok:
            deletedItem.platform === 'TikTok'
              ? Math.max(0, prev.tiktok - 1)
              : prev.tiktok,
          x: deletedItem.platform === 'X' ? Math.max(0, prev.x - 1) : prev.x,
        }));
      }
    } catch (err) {
      const message =
        err.response?.data?.error || 'Failed to delete submission. Please try again.';
      setError(message);
    } finally {
      setDeletingId(null);
    }
  };

  const filteredSubmissions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return submissions.filter((item) => {
      const matchesPlatform =
        platformFilter === 'All' || item.platform === platformFilter;
      const matchesSearch =
        !query || item.username.toLowerCase().includes(query);
      return matchesPlatform && matchesSearch;
    });
  }, [submissions, searchQuery, platformFilter]);

  const formatDate = (isoString) => {
    try {
      return new Intl.DateTimeFormat('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(isoString));
    } catch {
      return isoString;
    }
  };

  return (
    <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
      <div className="animate-fade-up space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-300">
              <Database className="h-3.5 w-3.5" />
              Historical Records
            </div>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white">
              Admin Dashboard
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Review existing records. New demo previews are not saved.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => fetchDashboardData(true)}
              disabled={loading || refreshing}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:border-purple-400/50 hover:bg-white/10 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Refreshing...' : 'Refresh Data'}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center rounded-xl border border-pink-500/30 bg-pink-500/10 px-4 py-2.5 text-sm font-semibold text-pink-200 transition-colors hover:border-pink-400/60 hover:bg-pink-500/20 cursor-pointer"
            >
              Log out
            </button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Submissions"
            value={loading ? '—' : stats.total}
            icon={<Users className="h-6 w-6 text-purple-300" />}
            accentClass="from-purple-500/25 to-fuchsia-500/20"
          />
          <StatCard
            label="Instagram Users"
            value={loading ? '—' : stats.instagram}
            icon={<InstagramIcon className="h-6 w-6 text-pink-300" />}
            accentClass="from-pink-500/25 to-amber-500/20"
          />
          <StatCard
            label="TikTok Users"
            value={loading ? '—' : stats.tiktok}
            icon={<TikTokIcon className="h-6 w-6 text-cyan-300" />}
            accentClass="from-cyan-500/25 to-fuchsia-500/20"
          />
          <StatCard
            label="X Users"
            value={loading ? '—' : stats.x}
            icon={<XTwitterIcon className="h-5 w-5 text-zinc-200" />}
            accentClass="from-zinc-400/20 to-purple-500/20"
          />
        </div>

        {/* Error Alert */}
        {error && (
          <div
            role="alert"
            className="flex items-center gap-3 rounded-2xl border border-rose-500/35 bg-rose-500/10 px-4 py-3.5 text-sm text-rose-200"
          >
            <AlertCircle className="h-5 w-5 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Filters & Table Container */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl">
          {/* Toolbar */}
          <div className="flex flex-col gap-3 border-b border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="relative flex-1 max-w-sm">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search username..."
                aria-label="Search usernames"
                className="w-full rounded-xl border border-white/10 bg-[#0b0912] py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:border-fuchsia-400/60 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/20"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {PLATFORM_FILTERS.map((filter) => {
                const active = platformFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setPlatformFilter(filter)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md shadow-purple-500/25'
                        : 'border border-white/10 bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {filter === 'X' ? 'X (Twitter)' : filter}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Table */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
              <Loader2 className="h-8 w-8 animate-spin text-fuchsia-400" />
              <p className="mt-3 text-sm">Loading submissions...</p>
            </div>
          ) : filteredSubmissions.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-400">
                <Database className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-white">
                {submissions.length === 0 ? 'No submissions yet' : 'No matching records'}
              </h2>
              <p className="mt-1 max-w-sm text-sm text-zinc-400">
                {submissions.length === 0
                  ? 'Once visitors submit a handle on the landing page, records will appear here.'
                  : 'Try clearing your search or selecting a different platform filter.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/10 bg-white/[0.02] text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  <tr>
                    <th className="px-5 py-3.5">ID</th>
                    <th className="px-5 py-3.5">Username</th>
                    <th className="px-5 py-3.5">Platform</th>
                    <th className="px-5 py-3.5">Demo Text Value</th>
                    <th className="px-5 py-3.5">Submission Date</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8">
                  {filteredSubmissions.map((item) => (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-white/[0.03]"
                    >
                      <td className="px-5 py-4 font-mono text-xs text-zinc-400">
                        #{item.id}
                      </td>
                      <td className="px-5 py-4 font-mono font-medium text-white">
                        @{item.username}
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-200">
                          <PlatformIcon platform={item.platform} className="h-3.5 w-3.5" />
                          {item.platform === 'X' ? 'X (Twitter)' : item.platform}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-mono text-xs text-fuchsia-200">
                        {item.demoTextValue || '—'}
                      </td>
                      <td className="px-5 py-4 text-xs text-zinc-400 whitespace-nowrap">
                        {formatDate(item.createdAt)}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          disabled={deletingId === item.id}
                          aria-label={`Delete submission ${item.username}`}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/25 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 transition-colors hover:border-rose-500/50 hover:bg-rose-500/20 disabled:opacity-50 cursor-pointer"
                        >
                          {deletingId === item.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="h-3.5 w-3.5" />
                          )}
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
