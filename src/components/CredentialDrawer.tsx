import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Building2,
  Calendar,
  ExternalLink,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PILLAR_MAP, PROFILE, type Credential } from '../data/credentials';
import { BadgeVisual } from './BadgeVisual';
import { formatIssuedDate } from '../utils/formatDate';

interface CredentialDrawerProps {
  credential: Credential | null;
  onClose: () => void;
}

export function CredentialDrawer({ credential, onClose }: CredentialDrawerProps) {
  useEffect(() => {
    if (!credential) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [credential, onClose]);

  return (
    <AnimatePresence>
      {credential && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-credential-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B3139]/40 backdrop-blur-[2px]"
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 38 }}
            className="relative z-10 flex h-full w-full max-w-[460px] flex-col border-l border-[#E5E7EB] bg-white shadow-drawer"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E5E7EB] px-6 py-4">
              <div className="flex items-center gap-2">
                <span className="font-mono-tabular text-[12px] font-semibold text-[#1B3139]">
                  {credential.id}
                </span>
                <span className="text-[#D1D5DB]">•</span>
                <span className="text-[12px] font-medium text-[#6B7280]">
                  Credential Details
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close details drawer"
                className="rounded-lg p-1.5 text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#1B3139]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="subtle-scroll flex-1 overflow-y-auto px-6 py-6">
              {(() => {
                const pillar = PILLAR_MAP[credential.pillarId];
                return (
                  <div className="space-y-6">
                    {/* Large badge visual */}
                    <BadgeVisual credential={credential} size="drawer" />

                    {/* Pillar & type pills */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="inline-flex items-center rounded-md border px-2.5 py-1 font-mono-tabular text-[11px] font-semibold"
                        style={{
                          backgroundColor: pillar.accentSoft,
                          borderColor: pillar.accentBorder,
                          color: pillar.accentText,
                        }}
                      >
                        {pillar.code}: {pillar.title}
                      </span>
                      <span className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1 text-[11px] font-semibold text-[#1B3139]">
                        {credential.type}
                      </span>
                    </div>

                    {/* Full untruncated title */}
                    <div>
                      <h2
                        id="drawer-credential-title"
                        className="text-[20px] font-bold leading-snug text-[#1B3139]"
                      >
                        {credential.title}
                      </h2>
                      <p className="mt-1 text-[12px] text-[#6B7280]">
                        {credential.rawTitle}
                      </p>
                    </div>

                    {/* Metadata grid */}
                    <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-4">
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
                          <Building2 className="h-3.5 w-3.5" />
                          <span>Issuer</span>
                        </div>
                        <div className="mt-1 text-[13px] font-semibold text-[#1B3139]">
                          {credential.issuer}
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
                          <Award className="h-3.5 w-3.5" />
                          <span>Recipient</span>
                        </div>
                        <div className="mt-1 text-[13px] font-semibold text-[#1B3139]">
                          {PROFILE.fullName}
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>Issued</span>
                        </div>
                        <div className="mt-1 font-mono-tabular text-[12.5px] font-medium text-[#1B3139]">
                          {formatIssuedDate(credential.issued)}
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
                          <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" />
                          <span>Validity</span>
                        </div>
                        <div className="mt-1 font-mono-tabular text-[12.5px] font-medium text-[#1B3139]">
                          {credential.expires
                            ? `Until ${formatIssuedDate(credential.expires)}`
                            : 'Does not expire'}
                        </div>
                      </div>
                    </div>

                    {/* Takeaway summary */}
                    <div>
                      <h3 className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6B7280]">
                        Key Takeaway
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#374151]">
                        {credential.takeaway}
                      </p>
                    </div>

                    {/* Tags */}
                    <div>
                      <h3 className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6B7280]">
                        Topics & Capabilities
                      </h3>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {credential.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-1 text-[12px] font-medium text-[#1B3139]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Direct verification URL preview */}
                    <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-3.5">
                      <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.06em] text-[#6B7280]">
                        {credential.platform} Verification URL
                      </div>
                      <div className="mt-1 break-all font-mono-tabular text-[11px] text-[#4B5563]">
                        {credential.verifyUrl}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Footer CTA */}
            <div className="border-t border-[#E5E7EB] bg-[#F8F9FA] p-5">
              <a
                href={credential.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF3621] px-4 py-3 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[#E02815] focus:outline-none focus:ring-2 focus:ring-[#FF3621]/40 focus:ring-offset-1"
              >
                <span>Verify Credential on {credential.platform}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
