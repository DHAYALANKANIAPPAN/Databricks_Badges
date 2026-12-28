import { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Award,
  CheckCircle2,
  ExternalLink,
  Menu,
  Search,
  X,
} from 'lucide-react';
import {
  ACCREDIBLE_WALLET_URL,
  CREDENTIALS,
  CREDLY_PROFILE_URL,
  PILLAR_MAP,
  PROFILE,
  type Credential,
  type CredentialType,
  type PillarId,
} from './data/credentials';
import { Sidebar } from './components/Sidebar';
import { CredentialGrid } from './components/CredentialGrid';
import { CredentialDrawer } from './components/CredentialDrawer';
import { DatabricksMark } from './components/DatabricksMark';

type TypeFilter = 'all' | CredentialType;
type SortMode = 'newest' | 'id';

const TYPE_OPTIONS: Array<{ value: TypeFilter; label: string }> = [
  { value: 'all', label: 'All Types' },
  { value: 'Academy Accreditation', label: 'Accreditations' },
  { value: 'Knowledge Badge', label: 'Knowledge Badges' },
  { value: 'Partner Training', label: 'Partner Training' },
  { value: 'Credly Badge', label: 'Credly Badges' },
];

export default function App() {
  const [selectedPillar, setSelectedPillar] = useState<PillarId | 'all'>('all');
  const [selectedType, setSelectedType] = useState<TypeFilter>('all');
  const [sortMode, setSortMode] = useState<SortMode>('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCredential, setActiveCredential] = useState<Credential | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Compute pillar counts respecting active search & type filter
  const pillarCounts = useMemo(() => {
    const counts: Record<PillarId | 'all', number> = {
      all: 0,
      'data-engineering': 0,
      'ai-governance': 0,
      lakebase: 0,
      'enterprise-architecture': 0,
      'aws-cloud': 0,
      'cisco-security': 0,
      'mongodb-nosql': 0,
    };

    for (const cred of CREDENTIALS) {
      if (selectedType !== 'all' && cred.type !== selectedType) continue;
      if (normalizedQuery) {
        const haystack = [
          cred.id,
          cred.title,
          cred.rawTitle,
          cred.shortLabel,
          cred.issuer,
          cred.platform,
          cred.takeaway,
          cred.type,
          ...cred.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) continue;
      }
      counts.all += 1;
      counts[cred.pillarId] += 1;
    }

    return counts;
  }, [normalizedQuery, selectedType]);

  // Global stats breakdown
  const stats = useMemo(() => {
    return CREDENTIALS.reduce(
      (acc, c) => {
        if (c.group === 'credly') acc.credly += 1;
        else if (c.type === 'Academy Accreditation') acc.accreditations += 1;
        else if (c.type === 'Knowledge Badge') acc.knowledge += 1;
        else acc.partner += 1;
        return acc;
      },
      { accreditations: 0, knowledge: 0, partner: 0, credly: 0 },
    );
  }, []);

  // Filtered and sorted credential list
  const visibleCredentials = useMemo(() => {
    const filtered = CREDENTIALS.filter((cred) => {
      if (selectedPillar !== 'all' && cred.pillarId !== selectedPillar) return false;
      if (selectedType !== 'all' && cred.type !== selectedType) return false;
      if (normalizedQuery) {
        const haystack = [
          cred.id,
          cred.title,
          cred.rawTitle,
          cred.shortLabel,
          cred.issuer,
          cred.platform,
          cred.takeaway,
          cred.type,
          ...cred.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });

    if (sortMode === 'newest') {
      return [...filtered].sort((a, b) => {
        const dateCmp = (b.issued || '').localeCompare(a.issued || '');
        if (dateCmp !== 0) return dateCmp;
        return a.title.localeCompare(b.title);
      });
    }

    return filtered;
  }, [selectedPillar, selectedType, normalizedQuery, sortMode]);

  const activePillarMeta =
    selectedPillar === 'all' ? null : PILLAR_MAP[selectedPillar];

  const handleResetFilters = () => {
    setSelectedPillar('all');
    setSelectedType('all');
    setSearchQuery('');
  };

  return (
    <div className="flex min-h-screen bg-[#F8F9FA] text-[#1B3139]">
      <Sidebar
        selectedPillar={selectedPillar}
        onSelectPillar={setSelectedPillar}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        counts={pillarCounts}
        totalCount={CREDENTIALS.length}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top header */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E5E7EB] bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
              className="rounded-lg p-1.5 text-[#1B3139] hover:bg-[#F3F4F6]"
            >
              <Menu className="h-5 w-5" />
            </button>
            <DatabricksMark className="h-6 w-6" />
            <span className="text-[14px] font-bold text-[#1B3139]">
              Credentials
            </span>
          </div>
          <a
            href={ACCREDIBLE_WALLET_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-[#FF3621] px-2.5 py-1.5 text-[12px] font-semibold text-white"
          >
            <span>Wallet</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </header>

        {/* Main workspace */}
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          {/* Recipient profile header */}
          <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-card sm:p-6">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#9A4E04] text-[19px] font-bold tracking-tight text-white shadow-sm">
                  {PROFILE.initials}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-[22px] font-bold tracking-tight text-[#1B3139] sm:text-[26px]">
                      {PROFILE.fullName}
                    </h1>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/25 bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#047857]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified Profiles
                    </span>
                  </div>
                  <p className="mt-1 text-[13.5px] text-[#6B7280]">
                    <span className="font-mono-tabular font-semibold text-[#1B3139]">
                      {CREDENTIALS.length}
                    </span>{' '}
                    Credentials · 4 Issuers (Databricks, AWS, Cisco, MongoDB)
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={ACCREDIBLE_WALLET_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FF3621] px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-[#E02815]"
                >
                  <span>Accredible Wallet</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={CREDLY_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-[13px] font-semibold text-[#1B3139] transition-colors hover:border-[#0284C7]/50 hover:text-[#0369A1]"
                >
                  <span>Credly Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Compact stat strip */}
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#F3F4F6] pt-5 sm:grid-cols-3 lg:grid-cols-5">
              <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] px-3.5 py-2.5">
                <div className="text-[11px] font-medium text-[#6B7280]">
                  Total Verified
                </div>
                <div className="mt-0.5 flex items-baseline gap-1.5">
                  <span className="font-mono-tabular text-[20px] font-bold text-[#1B3139]">
                    {CREDENTIALS.length}
                  </span>
                  <span className="text-[11px] text-[#6B7280]">badges</span>
                </div>
              </div>
              <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] px-3.5 py-2.5">
                <div className="text-[11px] font-medium text-[#6B7280]">
                  Accreditations
                </div>
                <div className="mt-0.5 flex items-baseline gap-1.5">
                  <span className="font-mono-tabular text-[20px] font-bold text-[#FF3621]">
                    {stats.accreditations}
                  </span>
                  <span className="text-[11px] text-[#6B7280]">databricks</span>
                </div>
              </div>
              <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] px-3.5 py-2.5">
                <div className="text-[11px] font-medium text-[#6B7280]">
                  Knowledge Badges
                </div>
                <div className="mt-0.5 flex items-baseline gap-1.5">
                  <span className="font-mono-tabular text-[20px] font-bold text-[#1B3139]">
                    {stats.knowledge}
                  </span>
                  <span className="text-[11px] text-[#6B7280]">technical</span>
                </div>
              </div>
              <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] px-3.5 py-2.5">
                <div className="text-[11px] font-medium text-[#6B7280]">
                  Partner Training
                </div>
                <div className="mt-0.5 flex items-baseline gap-1.5">
                  <span className="font-mono-tabular text-[20px] font-bold text-[#92400E]">
                    {stats.partner}
                  </span>
                  <span className="text-[11px] text-[#6B7280]">specialized</span>
                </div>
              </div>
              <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] px-3.5 py-2.5 col-span-2 sm:col-span-1">
                <div className="text-[11px] font-medium text-[#6B7280]">
                  Credly Badges
                </div>
                <div className="mt-0.5 flex items-baseline gap-1.5">
                  <span className="font-mono-tabular text-[20px] font-bold text-[#0369A1]">
                    {stats.credly}
                  </span>
                  <span className="text-[11px] text-[#6B7280]">AWS · Cisco · Mongo</span>
                </div>
              </div>
            </div>
          </section>

          {/* Active section heading + filter toolbar */}
          <section className="mt-7 flex flex-col gap-4 border-b border-[#E5E7EB] pb-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  {activePillarMeta ? (
                    <span
                      className="rounded-md border px-2 py-0.5 font-mono-tabular text-[11px] font-semibold"
                      style={{
                        backgroundColor: activePillarMeta.accentSoft,
                        borderColor: activePillarMeta.accentBorder,
                        color: activePillarMeta.accentText,
                      }}
                    >
                      {activePillarMeta.code}
                    </span>
                  ) : (
                    <Award className="h-4 w-4 text-[#FF3621]" />
                  )}
                  <h2 className="text-[19px] font-bold text-[#1B3139]">
                    {activePillarMeta ? activePillarMeta.title : 'All Credentials'}
                  </h2>
                </div>
                <p className="mt-1 text-[13px] text-[#6B7280]">
                  {activePillarMeta
                    ? activePillarMeta.subtitle
                    : 'Databricks Partner Academy (57) plus Credly verified credentials across AWS (3), Cisco (2), and MongoDB (2).'}
                </p>
              </div>

              <div className="font-mono-tabular text-[12px] font-medium text-[#6B7280]">
                Showing{' '}
                <span className="font-semibold text-[#1B3139]">
                  {visibleCredentials.length}
                </span>{' '}
                of {CREDENTIALS.length}
              </div>
            </div>

            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              {/* Type filter pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {TYPE_OPTIONS.map((opt) => {
                  const active = selectedType === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setSelectedType(opt.value)}
                      className={`rounded-lg border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                        active
                          ? 'border-[#1B3139] bg-[#1B3139] text-white'
                          : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#D1D5DB] hover:text-[#1B3139]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Mobile search + sort */}
              <div className="flex items-center gap-2">
                <div className="relative flex-1 md:hidden">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9CA3AF]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter badges..."
                    aria-label="Filter badges"
                    className="w-full rounded-lg border border-[#E5E7EB] bg-white py-1.5 pl-8 pr-7 text-[12.5px] text-[#1B3139] focus:border-[#FF3621] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-[#6B7280]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSortMode((m) => (m === 'newest' ? 'id' : 'newest'))
                  }
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#4B5563] transition-colors hover:border-[#D1D5DB] hover:text-[#1B3139]"
                >
                  <ArrowUpDown className="h-3.5 w-3.5" />
                  <span>{sortMode === 'newest' ? 'Newest first' : 'By Category ID'}</span>
                </button>
              </div>
            </div>
          </section>

          {/* 2D Credential Card Grid */}
          <section className="mt-6">
            <CredentialGrid
              credentials={visibleCredentials}
              onSelect={setActiveCredential}
              onResetFilters={handleResetFilters}
            />
          </section>
        </main>

        {/* Minimal footer */}
        <footer className="mt-8 border-t border-[#E5E7EB] bg-white px-6 py-5">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 text-[12px] text-[#6B7280] sm:flex-row">
            <div>
              © {new Date().getFullYear()} {PROFILE.fullName} · Verified Databricks, AWS, Cisco & MongoDB Credentials
            </div>
            <div className="flex items-center gap-4">
              <a
                href={ACCREDIBLE_WALLET_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1B3139] hover:text-[#FF3621]"
              >
                Accredible Wallet ↗
              </a>
              <a
                href={CREDLY_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1B3139] hover:text-[#0284C7]"
              >
                Credly Profile ↗
              </a>
              <a
                href={PROFILE.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1B3139] hover:text-[#FF3621]"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Right-side slide-over detail drawer */}
      <CredentialDrawer
        credential={activeCredential}
        onClose={() => setActiveCredential(null)}
      />
    </div>
  );
}
