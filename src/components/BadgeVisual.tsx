import { useEffect, useState } from 'react';
import { Award } from 'lucide-react';
import { PILLAR_MAP, type Credential } from '../data/credentials';

interface BadgeVisualProps {
  credential: Credential;
  size?: 'card' | 'drawer';
}

export function BadgeVisual({ credential, size = 'card' }: BadgeVisualProps) {
  const pillar = PILLAR_MAP[credential.pillarId];
  const [sourceIndex, setSourceIndex] = useState(0);

  const sources = [credential.badgeImageUrl, credential.fallbackImageUrl].filter(
    (u): u is string => Boolean(u),
  );

  useEffect(() => {
    setSourceIndex(0);
  }, [credential.id]);

  const currentSrc = sources[sourceIndex];
  const isCard = size === 'card';

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#ECEEF1] ${
        isCard
          ? 'aspect-[16/10] w-full rounded-t-xl border-b border-[#E5E7EB]'
          : 'h-44 w-full rounded-xl border border-[#E5E7EB]'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.75) 0%, rgba(236,238,241,0) 70%)',
        }}
      />

      {currentSrc ? (
        <img
          src={currentSrc}
          alt={credential.rawTitle}
          loading={isCard ? 'lazy' : 'eager'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setSourceIndex((prev) => prev + 1)}
          className={`relative z-10 object-contain drop-shadow-[0_6px_14px_rgba(27,49,57,0.16)] transition-transform duration-300 ${
            isCard
              ? 'h-[82%] w-[82%] group-hover:scale-[1.06]'
              : 'h-[86%] w-[86%]'
          }`}
        />
      ) : (
        <div
          className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-2xl border bg-white shadow-sm"
          style={{ borderColor: pillar.accentBorder }}
        >
          <Award className="h-9 w-9" style={{ color: pillar.accent }} />
          <span
            className="mt-1 font-mono-tabular text-[11px] font-semibold"
            style={{ color: pillar.accentText }}
          >
            {credential.id}
          </span>
        </div>
      )}
    </div>
  );
}
