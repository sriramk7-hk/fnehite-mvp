import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ChevronRight, Check } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import {
    Actionsheet,
    ActionsheetBackdrop,
    ActionsheetContent,
    ActionsheetDragIndicator,
    ActionsheetDragIndicatorWrapper,
    ActionsheetItem,
    ActionsheetItemText,
    ActionsheetScrollView,
} from '@/components/ui/actionsheet';
import { THEME_COLORS } from '@/constants/theme';

type Option = { name: string; value: string };

type Props = {
    label: string;
    placeholder?: string;
    options: Option[];
    value: string;
    onChange: (value: string) => void;
};

export function SelectRow({ label, placeholder = 'Select…', options, value, onChange }: Props) {
    const [open, setOpen] = useState(false);
    const selected = options.find((o) => o.value === value);
    const filled = Boolean(selected);

    return (
        <>
            <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => setOpen(true)}
                style={{
                    borderWidth: 1,
                    borderColor: filled ? THEME_COLORS[500] : '#e5e7eb',
                    borderRadius: 12,
                    paddingHorizontal: 14,
                    paddingVertical: 10,
                    backgroundColor: '#ffffff',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                }}
            >
                <View style={{ flex: 1 }}>
                    <Text
                        className="text-[10px] font-semibold text-gray-400"
                        style={{ letterSpacing: 1, textTransform: 'uppercase' }}
                    >
                        {label}
                    </Text>
                    <Text
                        className={filled ? 'text-base text-gray-900 font-medium' : 'text-base text-gray-400'}
                        style={{ marginTop: 2 }}
                    >
                        {selected?.name ?? placeholder}
                    </Text>
                </View>
                {filled ? (
                    <View
                        style={{
                            width: 22,
                            height: 22,
                            borderRadius: 11,
                            backgroundColor: THEME_COLORS[500],
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <Check size={14} color="#ffffff" />
                    </View>
                ) : (
                    <ChevronRight size={18} color="#9ca3af" />
                )}
            </TouchableOpacity>

            <Actionsheet isOpen={open} onClose={() => setOpen(false)}>
                <ActionsheetBackdrop />
                <ActionsheetContent scrollable={false}>
                    <ActionsheetDragIndicatorWrapper>
                        <ActionsheetDragIndicator />
                    </ActionsheetDragIndicatorWrapper>
                    <ActionsheetScrollView>
                        {options.map((opt) => (
                            <ActionsheetItem
                                key={opt.value}
                                onPress={() => {
                                    onChange(opt.value);
                                    setOpen(false);
                                }}
                            >
                                <ActionsheetItemText>{opt.name}</ActionsheetItemText>
                            </ActionsheetItem>
                        ))}
                    </ActionsheetScrollView>
                </ActionsheetContent>
            </Actionsheet>
        </>
    );
}

export default SelectRow;
