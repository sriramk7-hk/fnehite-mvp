import React from 'react';
import { Sprout, BookOpen, LineChart } from 'lucide-react-native';
import type { InvestingExperienceOption, ExperienceIconKey } from '@/data/registration';
import { SelectableCard } from './selectable-card';

type Props = {
    option: InvestingExperienceOption;
    selected: boolean;
    onPress: () => void;
};

const ICON_MAP: Record<ExperienceIconKey, React.ComponentType<{ size: number; color: string }>> = {
    seedling: Sprout,
    book: BookOpen,
    chart: LineChart,
};

export function ExperienceCard({ option, selected, onPress }: Props) {
    const IconComponent = ICON_MAP[option.iconKey];
    return (
        <SelectableCard
            title={option.header}
            description={option.description}
            selected={selected}
            onPress={onPress}
            icon={<IconComponent size={20} color={selected ? '#0891b2' : '#475569'} />}
        />
    );
}

export default ExperienceCard;
