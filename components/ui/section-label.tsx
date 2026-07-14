import React from 'react';
import { Text } from '@/components/ui/text';

type Props = { title: string; className?: string };

export function SectionLabel({ title, className = '' }: Props) {
  return (
    <Text
      className={`text-[11px] tracking-widest text-slate-400 font-semibold uppercase mb-2 mt-2 ${className}`}
    >
      {title}
    </Text>
  );
}
