import {
  AlignLeft,
  ArrowDownAZ,
  ArrowLeftRight,
  BarChart3,
  BookMarked,
  BookOpen,
  CalendarCheck2,
  CaseSensitive,
  CheckCircle2,
  Clock,
  Contrast,
  CopyPlus,
  Dices,
  FileText,
  Gauge,
  Globe,
  GraduationCap,
  Hash,
  Headphones,
  Languages,
  ListChecks,
  ListPlus,
  Mail,
  MessageCircle,
  MessageSquareText,
  Mic,
  PenLine,
  RefreshCw,
  ScanSearch,
  SearchCode,
  Sparkles,
  SpellCheck,
  TableProperties,
  Target,
  Type,
  Volume2,
  Wand2,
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
    case 'SpellCheck':
      return <SpellCheck className={className} />;
    case 'Mic':
      return <Mic className={className} />;
    case 'Volume2':
      return <Volume2 className={className} />;
    case 'Headphones':
      return <Headphones className={className} />;
    case 'Mail':
      return <Mail className={className} />;
    case 'FileText':
      return <FileText className={className} />;
    case 'AlignLeft':
      return <AlignLeft className={className} />;
    case 'Clock':
      return <Clock className={className} />;
    case 'Type':
      return <Type className={className} />;
    case 'ArrowDownAZ':
      return <ArrowDownAZ className={className} />;
    case 'BarChart3':
      return <BarChart3 className={className} />;
    case 'SearchCode':
      return <SearchCode className={className} />;
    case 'Dices':
      return <Dices className={className} />;
    case 'MessageCircle':
      return <MessageCircle className={className} />;
    case 'MessageSquareText':
      return <MessageSquareText className={className} />;
    case 'ListChecks':
      return <ListChecks className={className} />;
    case 'Target':
      return <Target className={className} />;
    case 'Wand2':
      return <Wand2 className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    default:
      return <Wrench className={className} />;
  }
}
