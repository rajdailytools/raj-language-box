import {
  ArrowLeftRight,
  BookMarked,
  BookOpen,
  CalendarCheck2,
  CaseSensitive,
  CheckCircle2,
  Contrast,
  CopyPlus,
  Gauge,
  Globe,
  GraduationCap,
  Hash,
  Languages,
  ListPlus,
  PenLine,
  RefreshCw,
  ScanSearch,
  TableProperties,
  Wrench,
} from 'lucide-react';

interface ToolIconProps {
  name: string;
  className?: string;
}

export function ToolIcon({ name, className = 'w-5 h-5' }: ToolIconProps) {
  switch (name) {
    case 'Languages':
      return <Languages className={className} />;
    case 'ArrowLeftRight':
      return <ArrowLeftRight className={className} />;
    case 'Globe':
      return <Globe className={className} />;
    case 'ScanSearch':
      return <ScanSearch className={className} />;
    case 'CheckCircle2':
      return <CheckCircle2 className={className} />;
    case 'BookMarked':
      return <BookMarked className={className} />;
    case 'GraduationCap':
      return <GraduationCap className={className} />;
    case 'BookOpen':
      return <BookOpen className={className} />;
    case 'PenLine':
      return <PenLine className={className} />;
    case 'RefreshCw':
      return <RefreshCw className={className} />;
    case 'CopyPlus':
      return <CopyPlus className={className} />;
    case 'Contrast':
      return <Contrast className={className} />;
    case 'ListPlus':
      return <ListPlus className={className} />;
    case 'TableProperties':
      return <TableProperties className={className} />;
    case 'Hash':
      return <Hash className={className} />;
    case 'CaseSensitive':
      return <CaseSensitive className={className} />;
    case 'Gauge':
      return <Gauge className={className} />;
    case 'CalendarCheck2':
      return <CalendarCheck2 className={className} />;
    default:
      return <Wrench className={className} />;
  }
}
