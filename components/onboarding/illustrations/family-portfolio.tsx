import React from 'react';
import { View } from 'react-native';
import { Text } from '@/components/ui/text';

const BAR_HEIGHTS = [22, 26, 24, 34, 46, 42, 58, 74];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];

export function FamilyPortfolioIllustration() {
    return (
        <View style={{ gap: 12, width: '100%' }}>
            <Text
                style={{
                    fontSize: 11,
                    fontWeight: '700',
                    color: '#6b7280',
                    letterSpacing: 1.2,
                    textTransform: 'uppercase',
                }}
            >
                Family Portfolio
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Text style={{ fontSize: 22, fontWeight: '700', color: '#111827' }}>
                    ₹12,40,860
                </Text>
                <View
                    style={{
                        paddingHorizontal: 8,
                        paddingVertical: 2,
                        borderRadius: 999,
                        backgroundColor: '#dcfce7',
                    }}
                >
                    <Text style={{ fontSize: 11, fontWeight: '600', color: '#166534' }}>
                        +14.2%
                    </Text>
                </View>
            </View>
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    height: 80,
                    marginTop: 6,
                }}
            >
                {BAR_HEIGHTS.map((h, i) => (
                    <View
                        key={MONTHS[i]}
                        style={{
                            width: 16,
                            height: h,
                            borderRadius: 4,
                            backgroundColor: i >= BAR_HEIGHTS.length - 2 ? '#06b6d4' : '#67e8f9',
                        }}
                    />
                ))}
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 11, color: '#9ca3af' }}>Jan</Text>
                <Text style={{ fontSize: 11, color: '#9ca3af' }}>Aug</Text>
            </View>
        </View>
    );
}

export default FamilyPortfolioIllustration;
