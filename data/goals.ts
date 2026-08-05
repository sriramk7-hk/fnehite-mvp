export const GOAL_TABS = [
    { label: 'Active', value: 'active' },
    { label: 'Achieved', value: 'achieved' }
]

export const GOAL_CATEGORIES = [
    { key: 'higher_education', label: 'Higher Education', icon: '🎓', tint: '#EDE9FB' },
    { key: 'overseas_education', label: 'Overseas Education', icon: '🌏', tint: '#DFF3E8' },
    { key: 'marriage', label: 'Marriage', icon: '💍', tint: '#FCEAE2' },
    { key: 'first_business', label: 'First Business', icon: '🚀', tint: '#FCEAE2' },
    { key: 'first_home', label: 'First Home', icon: '🏠', tint: '#F7ECD3' },
    { key: 'dream_travel', label: 'Dream Travel', icon: '✈️', tint: '#EDE9FB' },
    { key: 'emergency_fund', label: 'Emergency Fund', icon: '🛟', tint: '#F7ECD3' },
    { key: 'custom', label: 'Custom Goal', icon: '✨', tint: '#F4EFE5' },
] as const;

export const DREAM_IDEAS = [
    { key: 'first_home', label: '🏠 First Home' },
    { key: 'marriage', label: '💍 Marriage' },
    { key: 'dream_travel', label: '✈️ Dream Travel' },
    { key: 'emergency_fund', label: '🛟 Emergency Fund' },
];

export const getCategoryIcon = (category: string) => {
    const found = GOAL_CATEGORIES.find(c => c.key === category);
    if (found) return found.icon;
    // legacy fallbacks
    switch (category) {
        case 'education': return '🎓';
        case 'vehicle': return '🚗';
        case 'home': return '🏠';
        case 'gadgets': return '🎮';
        case 'vacation': return '🏖️';
        default: return '⭐';
    }
};

export const getCategoryTint = (category: string) => {
    const found = GOAL_CATEGORIES.find(c => c.key === category);
    return found?.tint ?? '#F4EFE5';
};

export const getCategoryLabel = (category: string) => {
    const found = GOAL_CATEGORIES.find(c => c.key === category);
    return found?.label ?? 'Custom Goal';
};
