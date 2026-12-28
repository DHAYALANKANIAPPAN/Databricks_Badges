import { motion } from 'framer-motion';
import { ArrowUpRight, SearchX } from 'lucide-react';
import {
  PILLAR_MAP,
  type Credential,
  type CredentialType,
} from '../data/credentials';
import { BadgeVisual } from './BadgeVisual';
import { formatIssuedDate } from '../utils/formatDate';

interface CredentialGridProps {
  credentials: Credential[];
  onSelect: (credential: Credential) => void;
  onResetFilters: () => void;
}

const TYPE_STYLES: Record<CredentialType, { label: string; className: string }> = {
  'Academy Accreditation': {
    label: 'Accreditation',
    className: 'border-[#FF3621]/25 bg-[#FF3621]/10 text-[#B82213]',
  },
  'Knowledge Badge': {
    label: 'Knowledge Badge',
    className: 'border-[#1B3139]/15 bg-[#1B3139]/5 text-[#1B3139]',
  },
  'Partner Training': {
    label: 'Partner Training',
    className: 'border-[#D97706]/25 bg-[#FEF3C7]/70 text-[#92400E]',
  },
  'Credly Badge': {
    label: 'Credly Verified',
    className: 'border-[#0284C7]/25 bg-[#E0F2FE]/80 text-[#0369A1]',
  },
};

export function CredentialGrid({
  credentials,
  onSelect,
  onResetFilters,
}: CredentialGridProps) {
  if (credentials.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D1D5DB] bg-white px-6 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3F4F6] text-[#6B7280]">
          <SearchX className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-[15px] font-semibold text-[#1B3139]">
          No matching credentials
        </h3>
        <p className="mt-1 max-w-sm text-[13px] text-[#6B7280]">
          Try clearing your search query or switching back to all categories.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-[13px] font-semibold text-[#1B3139] transition-colors hover:border-[#FF3621] hover:text-[#FF3621]"
        >
          Reset filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {credentials.map((credential, idx) => {
        const pillar = PILLAR_MAP[credential.pillarId];
        const typeMeta = TYPE_STYLES[credential.type];

        return (
          <motion.article
            key={credential.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.22,
              delay: Math.min(idx * 0.015, 0.24),
              ease: 'easeOut',
            }}
            onClick={() => onSelect(credential)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(credential);
              }
            }}
            className="group flex h-full cursor-pointer flex-col rounded-xl border border-[#E5E7EB] bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D1D5DB] hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-[#FF3621]/30"
          >
            {/* Official badge preview frame */}
            <BadgeVisual credential={credential} size="card" />

            {/* Card body */}
            <div className="flex flex-1 flex-col p-4">
              {/* Top row: monospace ID + type badge */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center rounded-md border px-2 py-0.5 font-mono-tabular text-[11px] font-semibold"
                  style={{
                    backgroundColor: pillar.accentSoft,
                    borderColor: pillar.accentBorder,
                    color: pillar.accentText,
                  }}
                >
                  {credential.id}
                </span>
                <span
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-wide ${typeMeta.className}`}
                >
                  {typeMeta.label}
                </span>
              </div>

              {/* Title */}
              <h3 className="mt-3 text-[15px] font-bold leading-snug text-[#1B3139] transition-colors group-hover:text-[#C82514]">
                {credential.title}
              </h3>

              {/* Concise 2-line summary */}
              <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#4B5563]">
                {credential.takeaway}
              </p>

              {/* Issued metadata */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11.5px] text-[#6B7280]">
                <span>{formatIssuedDate(credential.issued)}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate font-medium text-[#4B5563]">
                  {credential.issuer}
                </span>
              </div>

              {/* Bottom row: max 2 tags + direct Verify link */}
              <div className="mt-auto pt-4">
                <div className="flex items-center justify-between gap-2 border-t border-[#F3F4F6] pt-3">
                <div className="flex min-w-0 flex-wrap gap-1.5">
                  {credential.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex max-w-[110px] truncate rounded-md border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 text-[11px] font-medium text-[#4B5563]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={credential.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[12px] font-semibold text-[#C82514] transition-colors hover:bg-[#FF3621]/10 hover:text-[#FF3621]"
                >
                  <span>Verify</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                </div>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
