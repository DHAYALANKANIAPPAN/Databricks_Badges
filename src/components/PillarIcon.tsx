import {
  Building2,
  Cloud,
  Database,
  Layers,
  Leaf,
  Network,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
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
    case 'aws-cloud':
      return <Cloud className={className} />;
    case 'cisco-security':
      return <Network className={className} />;
    case 'mongodb-nosql':
      return <Leaf className={className} />;
    default:
      return <Layers className={className} />;
  }
}
