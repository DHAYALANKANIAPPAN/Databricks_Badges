import { useEffect, useRef } from 'react';
import {
  ExternalLink,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  X,
} from 'lucide-react';
import {
  ACCREDIBLE_WALLET_URL,
  CREDLY_PROFILE_URL,
  PILLARS,
  PROFILE,
  type PillarId,
} from '../data/credentials';
import { DatabricksMark } from './DatabricksMark';
import { PillarIcon } from './PillarIcon';

interface SidebarProps {
  selectedPillar: PillarId | 'all';
  onSelectPillar: (pillarId: PillarId | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  counts: Record<PillarId | 'all', number>;
  totalCount: number;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  selectedPillar,
  onSelectPillar,
  searchQuery,
  onSearchChange,
  counts,
  totalCount,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (collapsed) onToggleCollapse();
        setTimeout(() => searchRef.current?.focus(), 60);
      } else if (!isTyping && e.key === '/') {
        e.preventDefault();
        if (collapsed) onToggleCollapse();
        setTimeout(() => searchRef.current?.focus(), 60);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [collapsed, onToggleCollapse]);

  const handleSelect = (pillarId: PillarId | 'all') => {
    onSelectPillar(pillarId);
    onCloseMobile();
  };

  const databricksPillars = PILLARS.filter((p) => p.group === 'databricks');
  const credlyPillars = PILLARS.filter((p) => p.group === 'credly');

  const renderNavItem = (
    id: PillarId | 'all',
    label: string,
    accent: string,
    isCompact: boolean,
    code?: string,
  ) => {
    const active = selectedPillar === id;
    const count = counts[id] ?? 0;

    return (
      <li key={id}>
        <button
          type="button"
          onClick={() => handleSelect(id)}
          title={isCompact ? `${label} (${count})` : undefined}
          aria-current={active ? 'page' : undefined}
          className={`group relative flex w-full items-center rounded-lg text-left transition-all duration-150 ${
            isCompact ? 'justify-center px-2 py-2.5' : 'gap-2.5 px-2.5 py-2'
          } ${
            active
              ? 'bg-[#1B3139] text-white shadow-sm'
              : 'text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#1B3139]'
          }`}
        >
          {active && !isCompact && (
            <span
              aria-hidden="true"
              className="absolute bottom-1.5 left-0 top-1.5 w-[3px] rounded-r-full bg-[#FF3621]"
            />
          )}

          <span
            className={`flex shrink-0 items-center justify-center rounded-md ${
              isCompact ? 'h-5 w-5' : 'h-6 w-6'
            }`}
            style={
              active
                ? { color: '#FFFFFF' }
                : { color: id === 'all' ? '#4B5563' : accent }
            }
          >
            <PillarIcon pillarId={id} className="h-4 w-4" />
          </span>

          {!isCompact && (
            <>
              <div className="min-w-0 flex-1">
                {code && (
                  <span
                    className={`mr-1.5 font-mono-tabular text-[10px] font-semibold ${
                      active ? 'text-[#FF8A7A]' : 'text-[#9CA3AF]'
                    }`}
                  >
                    {code}
                  </span>
                )}
                <span className="truncate text-[13px] font-medium leading-snug">
                  {label}
                </span>
              </div>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 font-mono-tabular text-[11px] font-semibold ${
                  active
                    ? 'bg-white/15 text-white'
                    : 'bg-[#F3F4F6] text-[#4B5563] group-hover:bg-[#E5E7EB]'
                }`}
              >
                {count}
              </span>
            </>
          )}
        </button>
      </li>
    );
  };

  const renderContent = (isCompact: boolean) => (
    <div className="flex h-full flex-col bg-white">
      {/* Brand header */}
      <div
        className={`flex items-center border-b border-[#E5E7EB] ${
          isCompact ? 'justify-center px-2 py-4' : 'justify-between px-4 py-4'
        }`}
      >
        <button
          type="button"
          onClick={() => handleSelect('all')}
          className={`flex items-center gap-2.5 text-left ${isCompact ? 'justify-center' : ''}`}
          title="Databricks & Cloud Credentials"
        >
          <DatabricksMark className="h-7 w-7 shrink-0" />
          {!isCompact && (
            <div className="min-w-0">
              <div className="truncate text-[14px] font-bold leading-tight text-[#1B3139]">
                Databricks Credentials
              </div>
              <span className="mt-1 inline-flex items-center rounded-full bg-[#FF3621]/10 px-2 py-0.5 font-mono-tabular text-[9px] font-semibold uppercase tracking-[0.06em] text-[#C82514]">
                Partner Academy + Credly
              </span>
            </div>
          )}
        </button>

        {/* Mobile close button */}
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation"
          className="rounded-lg p-1.5 text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#1B3139] lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Desktop collapse button (expanded state) */}
        {!isCompact && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
            className="hidden rounded-lg p-1.5 text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#1B3139] lg:inline-flex"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Desktop expand button (collapsed rail state) */}
      {isCompact && (
        <div className="hidden justify-center border-b border-[#E5E7EB] py-2.5 lg:flex">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="rounded-lg p-2 text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#1B3139]"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Search */}
      <div className={isCompact ? 'px-2 pt-3' : 'px-3.5 pt-4'}>
        {isCompact ? (
          <button
            type="button"
            onClick={() => {
              onToggleCollapse();
              setTimeout(() => searchRef.current?.focus(), 80);
            }}
            aria-label="Search credentials"
            title="Search credentials (⌘K)"
            className="flex w-full items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-2.5 text-[#6B7280] transition-colors hover:border-[#D1D5DB] hover:text-[#1B3139]"
          >
            <Search className="h-4 w-4" />
          </button>
        ) : (
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              ref={searchRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search badges, AWS, Cisco..."
              aria-label="Search credentials"
              className="w-full rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] py-2 pl-9 pr-12 text-[13px] text-[#1B3139] placeholder-[#9CA3AF] transition-colors focus:border-[#FF3621] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF3621]/15"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#1B3139]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-[#E5E7EB] bg-white px-1.5 py-0.5 font-mono-tabular text-[10px] font-medium text-[#6B7280]">
                ⌘K
              </kbd>
            )}
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav
        aria-label="Credential categories"
        className={`subtle-scroll flex-1 overflow-y-auto ${
          isCompact ? 'px-2 py-4' : 'px-3 py-4'
        }`}
      >
        <ul className="space-y-1">
          {renderNavItem('all', 'All Credentials', '#1B3139', isCompact)}
        </ul>

        {!isCompact && (
          <div className="mb-2 mt-5 px-2 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.08em] text-[#9CA3AF]">
            Databricks Academy
          </div>
        )}
        <ul className={`space-y-1 ${isCompact ? 'mt-3 border-t border-[#E5E7EB] pt-3' : ''}`}>
          {databricksPillars.map((p) =>
            renderNavItem(p.id, p.title, p.accent, isCompact, p.code),
          )}
        </ul>

        {!isCompact && (
          <div className="mb-2 mt-5 px-2 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.08em] text-[#9CA3AF]">
            Credly Verified
          </div>
        )}
        <ul className={`space-y-1 ${isCompact ? 'mt-3 border-t border-[#E5E7EB] pt-3' : ''}`}>
          {credlyPillars.map((p) =>
            renderNavItem(p.id, p.title, p.accent, isCompact, p.code),
          )}
        </ul>
      </nav>

      {/* Footer */}
      <div
        className={`border-t border-[#E5E7EB] bg-[#F8F9FA]/70 ${
          isCompact ? 'p-2.5' : 'p-4'
        }`}
      >
        {isCompact ? (
          <a
            href={ACCREDIBLE_WALLET_URL}
            target="_blank"
            rel="noopener noreferrer"
            title={`Verify ${PROFILE.fullName}'s Accredible Wallet (${totalCount} credentials)`}
            aria-label="Verify Accredible Wallet"
            className="flex w-full items-center justify-center rounded-lg bg-[#FF3621] p-2.5 text-white shadow-sm transition-colors hover:bg-[#E02815]"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        ) : (
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#9A4E04] text-[12px] font-bold tracking-tight text-white shadow-sm">
                {PROFILE.initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-semibold text-[#1B3139]">
                  {PROFILE.fullName}
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-[#6B7280]">
                  <span className="font-mono-tabular font-semibold text-[#1B3139]">
                    {totalCount}
                  </span>
                  <span>Verified Credentials</span>
                </div>
              </div>
            </div>

            <a
              href={ACCREDIBLE_WALLET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FF3621] px-3.5 py-2 text-[12.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#E02815] focus:outline-none focus:ring-2 focus:ring-[#FF3621]/40 focus:ring-offset-1"
            >
              <span>Verify Accredible Wallet</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <a
              href={CREDLY_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-[12.5px] font-semibold text-[#1B3139] transition-colors hover:border-[#FF3621]/50 hover:text-[#C82514]"
            >
              <span>View Credly Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={`sticky top-0 z-30 hidden h-screen shrink-0 border-r border-[#E5E7EB] shadow-sidebar transition-[width] duration-200 ease-out lg:block ${
          collapsed ? 'w-[72px]' : 'w-[288px]'
        }`}
      >
        {renderContent(collapsed)}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Credentials navigation"
        >
          <div
            className="fixed inset-0 bg-[#1B3139]/40 backdrop-blur-[2px]"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 flex h-full w-[288px] max-w-[85vw] flex-col border-r border-[#E5E7EB] shadow-2xl">
            {renderContent(false)}
          </aside>
        </div>
      )}
    </>
  );
}
