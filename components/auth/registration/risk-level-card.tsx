import React from 'react';
import type { RiskToleranceOption } from '@/data/registration';
import { SelectableCard } from './selectable-card';
import { BarMeterIcon } from './bar-meter-icon';

type Props = {
    option: RiskToleranceOption;
    selected: boolean;
    onPress: () => void;
};

export function RiskLevelCard({ option, selected, onPress }: Props) {
    return (
        <SelectableCard
            title={option.header}
            description={option.description}
            selected={selected}
            onPress={onPress}
            icon={<BarMeterIcon level={option.level} activeColor={selected ? '#0891b2' : '#64748b'} />}
        />
    );
}

export default RiskLevelCard;
