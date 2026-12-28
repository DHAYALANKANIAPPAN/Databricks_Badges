import { Building2, Database, Layers, ShieldCheck, Workflow } from 'lucide-react';
import type { PillarId } from '../data/credentials';

interface PillarIconProps {
  pillarId: PillarId | 'all';
  className?: string;
}

export function PillarIcon({ pillarId, className = 'h-4 w-4' }: PillarIconProps) {
  switch (pillarId) {
    case 'data-engineering':
      return <Workflow className={className} />;
    case 'ai-governance':
      return <ShieldCheck className={className} />;
    case 'lakebase':
      return <Database className={className} />;
    case 'enterprise-architecture':
      return <Building2 className={className} />;
    default:
      return <Layers className={className} />;
  }
}
