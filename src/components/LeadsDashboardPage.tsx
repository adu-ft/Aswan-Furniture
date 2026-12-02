import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Copy,
  FileSpreadsheet,
  Lock,
  LogOut,
  Phone,
  RefreshCw,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  buildLeadsXlsx,
  formatLeadDateTime,
  formatLeadPhone,
  formatLeadSource,
} from '../lib/exportLeads';
import {
  fetchAdminLeads,
  type AdminCredentials,
  type CustomerLead,
} from '../lib/supabase';

interface LeadsDashboardPageProps {
  onBackHome: () => void;
  onShowToast?: (message: string) => void;
}

const SESSION_STORAGE_KEY = 'aswan_admin_creds';

function loadStoredCredentials(): AdminCredentials | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminCredentials;
    if (!parsed?.username || !parsed?.password) return null;
    return parsed;
  } catch {
    return null;
  }
}

function saveStoredCredentials(creds: AdminCredentials | null) {
  try {
    if (!creds) {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } else {
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(creds));
    }
  } catch {
    // Ignore sessionStorage restrictions
  }
}

function isSameLocalDay(iso: string, refDate: Date): boolean {
  const d = new Date(iso);
  return (
    d.getFullYear() === refDate.getFullYear() &&
    d.getMonth() === refDate.getMonth() &&
    d.getDate() === refDate.getDate()
  );
}

function formatPagePath(pageUrl: string | null): string {
  if (!pageUrl) return '—';
  try {
    const parsed = new URL(pageUrl);
    return `${parsed.pathname}${parsed.hash}` || '/';
  } catch {
    return pageUrl;
  }
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function LeadsDashboardPage({
  onBackHome,
  onShowToast,
}: LeadsDashboardPageProps) {
  const [credentials, setCredentials] = useState<AdminCredentials | null>(() =>
    loadStoredCredentials()
  );
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [leads, setLeads] = useState<CustomerLead[]>([]);
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'welcome_popup' | 'custom_studio'>('all');

  const loadLeads = useCallback(async (creds: AdminCredentials) => {
    setLoadingLeads(true);
    setLoadError(null);
    try {
      const rows = await fetchAdminLeads(creds.username, creds.password);
      setLeads(rows);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to load leads.';
      setLoadError(message);
      if (message.toLowerCase().includes('invalid username')) {
        setCredentials(null);
        saveStoredCredentials(null);
      }
    } finally {
      setLoadingLeads(false);
    }
  }, []);

  useEffect(() => {
    if (credentials) {
      void loadLeads(credentials);
    }
  }, [credentials, loadLeads]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUser = usernameInput.trim();
    if (!trimmedUser || !passwordInput) {
      setAuthError('Enter your username and password.');
      return;
    }

    setSigningIn(true);
    setAuthError(null);
    try {
      const rows = await fetchAdminLeads(trimmedUser, passwordInput);
      const nextCreds: AdminCredentials = {
        username: trimmedUser,
        password: passwordInput,
      };
      setCredentials(nextCreds);
      saveStoredCredentials(nextCreds);
      setLeads(rows);
      setPasswordInput('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Invalid username or password.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = () => {
    setCredentials(null);
    setLeads([]);
    setLoadError(null);
    saveStoredCredentials(null);
    onShowToast?.('Signed out of Leads Dashboard.');
  };

  const handleCopyPhone = (phone: string) => {
    try {
      navigator.clipboard?.writeText(phone);
      onShowToast?.(`Copied ${phone}`);
    } catch {
      onShowToast?.(phone);
    }
  };

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      if (sourceFilter !== 'all' && lead.source !== sourceFilter) return false;
      if (!q) return true;
      return (
        (lead.name ?? '').toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q) ||
        (lead.page_url ?? '').toLowerCase().includes(q)
      );
    });
  }, [leads, searchQuery, sourceFilter]);

  const stats = useMemo(() => {
    const now = new Date();
    let todayCount = 0;
    let popupCount = 0;
    let studioCount = 0;
    for (const lead of leads) {
      if (isSameLocalDay(lead.created_at, now)) todayCount += 1;
      if (lead.source === 'welcome_popup') popupCount += 1;
      else studioCount += 1;
    }
    return {
      total: leads.length,
      today: todayCount,
      popup: popupCount,
      studio: studioCount,
    };
  }, [leads]);

  const handleExportExcel = () => {
    if (filteredLeads.length === 0) {
      onShowToast?.('No leads to export.');
      return;
    }
    const xlsxBytes = buildLeadsXlsx(filteredLeads);
    const buffer = xlsxBytes.buffer.slice(
      xlsxBytes.byteOffset,
      xlsxBytes.byteOffset + xlsxBytes.byteLength
    ) as ArrayBuffer;
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    triggerDownload(blob, `aswan-leads-${new Date().toISOString().slice(0, 10)}.xlsx`);
    onShowToast?.(`Exported ${filteredLeads.length} lead(s) to Excel.`);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E6E2DA]">
        <div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#6C736F] hover:text-[#244237] transition-colors cursor-pointer mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Storefront
          </button>
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9A7B4F]">
            Aswan Admin Workspace
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[#1A1D1B] mt-0.5">
            Customer Leads Dashboard
          </h1>
        </div>

        {credentials && (
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-medium text-[#4E5551] bg-white border border-[#E6E2DA] rounded-lg px-3 py-2">
              Signed in as <strong>{credentials.username}</strong>
            </span>
            <button
              type="button"
              onClick={() => void loadLeads(credentials)}
              disabled={loadingLeads}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#E6E2DA] hover:border-[#244237] text-xs font-semibold text-[#1A1D1B] transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingLeads ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleExportExcel}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#244237] hover:bg-[#1B332A] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Export Excel
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#E6E2DA] hover:border-[#A94F3B] text-xs font-semibold text-[#4E5551] hover:text-[#A94F3B] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        )}
      </div>

      {/* Sign-In Screen */}
      {!credentials ? (
        <div className="max-w-md mx-auto mt-10 bg-white rounded-2xl border border-[#E6E2DA] shadow-sm p-6 sm:p-8">
          <div className="w-11 h-11 rounded-xl bg-[#EBF1EE] text-[#244237] flex items-center justify-center mb-4">
            <Lock className="w-5 h-5" />
          </div>
          <h2 className="font-serif text-xl font-medium text-[#1A1D1B]">
            Admin Sign In
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#4E5551] leading-relaxed">
            Enter your admin username and password to view saved customer leads.
          </p>

          <form onSubmit={handleSignIn} className="mt-5 space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#4E5551] mb-1">
                Username
              </label>
              <input
                type="text"
                autoComplete="username"
                value={usernameInput}
                onChange={(e) => {
                  setUsernameInput(e.target.value);
                  if (authError) setAuthError(null);
                }}
                placeholder="admin"
                className="w-full h-11 rounded-lg border border-[#D4CFC5] focus:border-[#244237] px-3.5 text-sm text-[#1A1D1B] bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4E5551] mb-1">
                Password
              </label>
              <input
                type="password"
                autoComplete="current-password"
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  if (authError) setAuthError(null);
                }}
                placeholder="••••"
                className="w-full h-11 rounded-lg border border-[#D4CFC5] focus:border-[#244237] px-3.5 text-sm text-[#1A1D1B] bg-white focus:outline-none"
              />
            </div>

            {authError && (
              <p className="text-xs font-medium text-[#A94F3B]">{authError}</p>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="w-full h-11 rounded-lg bg-[#244237] hover:bg-[#1B332A] text-white text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer disabled:opacity-60"
            >
              {signingIn ? 'Signing In...' : 'Sign In to Dashboard'}
            </button>
          </form>
        </div>
      ) : (
        /* Authenticated Leads View */
        <div className="mt-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-xl bg-white border border-[#E6E2DA] p-4 sm:p-5">
              <div className="flex items-center justify-between text-[#6C736F]">
                <span className="text-xs font-semibold uppercase tracking-[0.06em]">
                  Total Leads
                </span>
                <Users className="w-4 h-4 text-[#244237]" />
              </div>
              <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1A1D1B] tabular-nums">
                {stats.total}
              </p>
            </div>

            <div className="rounded-xl bg-white border border-[#E6E2DA] p-4 sm:p-5">
              <div className="flex items-center justify-between text-[#6C736F]">
                <span className="text-xs font-semibold uppercase tracking-[0.06em]">
                  Today
                </span>
                <Calendar className="w-4 h-4 text-[#9A7B4F]" />
              </div>
              <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1A1D1B] tabular-nums">
                {stats.today}
              </p>
            </div>

            <div className="rounded-xl bg-white border border-[#E6E2DA] p-4 sm:p-5">
              <div className="flex items-center justify-between text-[#6C736F]">
                <span className="text-xs font-semibold uppercase tracking-[0.06em]">
                  Welcome Popup
                </span>
                <Sparkles className="w-4 h-4 text-[#9E6E52]" />
              </div>
              <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1A1D1B] tabular-nums">
                {stats.popup}
              </p>
            </div>

            <div className="rounded-xl bg-white border border-[#E6E2DA] p-4 sm:p-5">
              <div className="flex items-center justify-between text-[#6C736F]">
                <span className="text-xs font-semibold uppercase tracking-[0.06em]">
                  Custom Studio
                </span>
                <Phone className="w-4 h-4 text-[#244237]" />
              </div>
              <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1A1D1B] tabular-nums">
                {stats.studio}
              </p>
            </div>
          </div>

          {/* Search & Source Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white rounded-xl border border-[#E6E2DA] p-3.5 sm:p-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#8A8F8C] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, mobile number, or page..."
                className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#E6E2DA] focus:border-[#244237] text-sm text-[#1A1D1B] placeholder:text-[#8A8F8C] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: 'All Sources' },
                  { id: 'welcome_popup', label: 'Welcome Popup' },
                  { id: 'custom_studio', label: 'Custom Studio' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSourceFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    sourceFilter === tab.id
                      ? 'bg-[#244237] text-white'
                      : 'bg-[#FAF9F7] text-[#4E5551] hover:bg-[#EFECE6]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
              <span className="text-xs text-[#6C736F] ml-1 tabular-nums">
                {filteredLeads.length} of {leads.length}
              </span>
            </div>
          </div>

          {loadError && (
            <div className="rounded-xl bg-[#FDF2F0] border border-[#E8C5BE] px-4 py-3 text-sm text-[#A94F3B]">
              {loadError}
            </div>
          )}

          {/* Leads Table */}
          <div className="bg-white rounded-2xl border border-[#E6E2DA] overflow-hidden shadow-xs">
            {loadingLeads && leads.length === 0 ? (
              <div className="py-16 text-center text-sm text-[#6C736F]">
                Loading customer leads...
              </div>
            ) : filteredLeads.length === 0 ? (
              <div className="py-16 text-center px-4">
                <p className="font-serif text-lg text-[#1A1D1B]">No matching leads found</p>
                <p className="mt-1 text-xs sm:text-sm text-[#6C736F]">
                  {leads.length === 0
                    ? 'Submissions from the welcome popup will appear here automatically.'
                    : 'Try clearing your search or source filter.'}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FAF9F7] border-b border-[#E6E2DA] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6C736F]">
                      <th className="py-3.5 px-4 sm:px-5">Customer</th>
                      <th className="py-3.5 px-4">Mobile Number</th>
                      <th className="py-3.5 px-4">Source</th>
                      <th className="py-3.5 px-4">Page</th>
                      <th className="py-3.5 px-4 sm:px-5">Captured</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFECE6] text-sm">
                    {filteredLeads.map((lead) => {
                      const displayName = lead.name?.trim() || 'Guest Visitor';
                      const initial = displayName.charAt(0).toUpperCase();

                      return (
                        <tr
                          key={lead.id}
                          className="hover:bg-[#FAF9F7]/70 transition-colors"
                        >
                          <td className="py-3.5 px-4 sm:px-5">
                            <div className="flex items-center gap-3">
                              <span className="w-8 h-8 rounded-full bg-[#EBF1EE] text-[#244237] text-xs font-bold flex items-center justify-center shrink-0">
                                {initial}
                              </span>
                              <span
                                className={`font-medium ${
                                  lead.name?.trim()
                                    ? 'text-[#1A1D1B]'
                                    : 'text-[#8A8F8C] italic'
                                }`}
                              >
                                {displayName}
                              </span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2">
                              <a
                                href={`tel:${lead.phone}`}
                                className="font-medium text-[#1A1D1B] hover:text-[#244237] tabular-nums"
                              >
                                {formatLeadPhone(lead.phone)}
                              </a>
                              <button
                                type="button"
                                onClick={() => handleCopyPhone(formatLeadPhone(lead.phone))}
                                title="Copy mobile number"
                                aria-label={`Copy ${formatLeadPhone(lead.phone)}`}
                                className="p-1 rounded hover:bg-[#EFECE6] text-[#6C736F] hover:text-[#1A1D1B] cursor-pointer"
                              >
                                <Copy className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                lead.source === 'welcome_popup'
                                  ? 'bg-[#FDF3E7] text-[#8C5F47]'
                                  : 'bg-[#EBF1EE] text-[#244237]'
                              }`}
                            >
                              {formatLeadSource(lead.source)}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-xs text-[#6C736F] max-w-[200px] truncate">
                            {formatPagePath(lead.page_url)}
                          </td>
                          <td className="py-3.5 px-4 sm:px-5 text-xs text-[#4E5551] whitespace-nowrap tabular-nums">
                            {formatLeadDateTime(lead.created_at)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
