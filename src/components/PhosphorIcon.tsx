import React from 'react';
import type { IconProps, IconWeight } from 'phosphor-react-native';
import {
  House,
  CalendarDots,
  Barbell,
  ListChecks,
  User,
  Bell,
  MapPin,
  SealCheck,
  ArrowSquareOut,
  CaretUp,
  CaretDown,
  CheckCircle,
  FlagCheckered,
  AirplaneTilt,
  Megaphone,
  Trophy,
  Check,
  Info,
  FileText,
  ClipboardText,
  Timer,
  GlobeHemisphereWest,
} from 'phosphor-react-native';

const registry = {
  House,
  CalendarDots,
  Barbell,
  ListChecks,
  User,
  Bell,
  MapPin,
  SealCheck,
  ArrowSquareOut,
  CaretUp,
  CaretDown,
  CheckCircle,
  FlagCheckered,
  AirplaneTilt,
  Megaphone,
  Trophy,
  Check,
  Info,
  FileText,
  ClipboardText,
  Timer,
  GlobeHemisphereWest,
} as const;

export type IconName = keyof typeof registry;

interface Props extends IconProps {
  name: IconName;
  weight?: IconWeight;
}

export function PhosphorIcon({ name, ...props }: Props) {
  const Cmp = registry[name];
  if (!Cmp) return null;
  return <Cmp {...props} />;
}
