import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Image as UIImage } from '@/components/ui/image';
import { InitialAvatar } from '@/components/ui/InitialsAvatar';
import { Divider } from '@/components/ui/divider';
import { ListSkeleton } from '@/components/ui/loader-skeleton';
import {
    Actionsheet,
    ActionsheetBackdrop,
    ActionsheetContent,
    ActionsheetDragIndicator,
    ActionsheetDragIndicatorWrapper,
} from '@/components/ui/actionsheet';
import FundDetailDrawer from '@/components/portfolio/fund-detail-drawer';
import { useMessage } from '@/context/MessageContext';
import { useFundStore } from '@/stores';
import { getIndividualFunds, fundKeys } from '@/api/fund';
import { PREMADE_COPY } from '@/constants/premade';
import { ACCENT_COLORS } from '@/constants/theme';
import { getFundRiskLabel, humanizeCategory } from '@/utils/fund-category';
import type { Fund } from '@/types/fund';

type IndividualFundsResponse = { funds: Fund[] };

const CHANGE_COLORS = {
    UP: '#1DCB6C',
    DOWN: '#F75555',
} as const;

const ARROW = {
    UP: '▲',
    DOWN: '▼',
} as const;

export function FundsTabSection() {
    const router = useRouter();
    const { showMessage } = useMessage();
    const [drawerVisible, setDrawerVisible] = useState(false);

    const { data, isLoading, isError, error } = useQuery<IndividualFundsResponse>({
        queryKey: fundKeys.individual,
        queryFn: getIndividualFunds,
    });

    React.useEffect(() => {
        if (isError) {
            showMessage({
                type: 'error',
                message: (error as Error)?.message || 'Failed to load funds',
            });
        }
    }, [isError, error, showMessage]);

    const funds: Fund[] = data?.funds ?? [];

    const handleViewAll = () => {
        router.push('/(investment)/all-funds');
    };

    const handleSelectFund = (fund: Fund) => {
        useFundStore.getState().setCurrentFund(fund);
        setDrawerVisible(true);
    };

    const handleCloseDrawer = () => {
        setDrawerVisible(false);
    };

    return (
        <View style={styles.card}>
            <HStack style={styles.headerRow}>
                <VStack style={{ flex: 1 }} space="xs">
                    <Text style={styles.title}>{PREMADE_COPY.FUNDS_SECTION_TITLE}</Text>
                    <Text style={styles.subtitle}>{PREMADE_COPY.FUNDS_SECTION_SUBTITLE}</Text>
                </VStack>
                <Pressable onPress={handleViewAll} style={styles.viewAllPill} hitSlop={8}>
                    <Text style={styles.viewAllText}>{PREMADE_COPY.FUNDS_VIEW_ALL}</Text>
                </Pressable>
            </HStack>

            {isLoading ? (
                <ListSkeleton />
            ) : (
                <VStack>
                    {funds.map((fund, index) => {
                        const isLast = index === funds.length - 1;
                        const nav = fund.analytics?.nav ?? 0;
                        const changePercent = fund.analytics?.changePercent ?? 0;
                        const isUp = changePercent >= 0;
                        const meta = [humanizeCategory(fund.category), getFundRiskLabel(fund.subCategory, fund.category)]
                            .filter(Boolean)
                            .join(' · ');

                        return (
                            <React.Fragment key={fund.id || fund.isin || index}>
                                <TouchableOpacity activeOpacity={0.8} onPress={() => handleSelectFund(fund)}>
                                    <View style={styles.row}>
                                        {fund.amcLogo ? (
                                            <UIImage source={fund.amcLogo} style={styles.logo} resizeMode="contain" />
                                        ) : (
                                            <InitialAvatar name={fund.name} size={40} />
                                        )}
                                        <VStack style={styles.info} space="xs">
                                            <Text style={styles.name} numberOfLines={2}>{fund.name}</Text>
                                            <Text style={styles.meta} numberOfLines={1}>{meta}</Text>
                                        </VStack>
                                        <VStack style={styles.right}>
                                            <Text style={styles.nav}>{nav}</Text>
                                            <Text
                                                style={[
                                                    styles.change,
                                                    { color: isUp ? CHANGE_COLORS.UP : CHANGE_COLORS.DOWN },
                                                ]}
                                            >
                                                {isUp ? ARROW.UP : ARROW.DOWN}{Math.abs(changePercent)}%
                                            </Text>
                                        </VStack>
                                    </View>
                                </TouchableOpacity>
                                {!isLast && <Divider />}
                            </React.Fragment>
                        );
                    })}
                </VStack>
            )}

            <Actionsheet isOpen={drawerVisible} onClose={handleCloseDrawer}>
                <ActionsheetBackdrop />
                <ActionsheetContent>
                    <ActionsheetDragIndicatorWrapper>
                        <ActionsheetDragIndicator />
                    </ActionsheetDragIndicatorWrapper>
                    <FundDetailDrawer onFundClose={handleCloseDrawer} />
                </ActionsheetContent>
            </Actionsheet>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 16,
    },
    headerRow: {
        alignItems: 'center',
        marginBottom: 8,
    },
    title: {
        fontSize: 20,
        fontWeight: '800',
        color: '#0f172a',
    },
    subtitle: {
        fontSize: 12,
        color: '#64748b',
    },
    viewAllPill: {
        backgroundColor: '#e0f7fa',
        borderRadius: 999,
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    viewAllText: {
        color: ACCENT_COLORS.finhite_blue,
        fontSize: 12,
        fontWeight: '700',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
    },
    logo: {
        width: 40,
        height: 40,
        borderRadius: 8,
        marginRight: 12,
        backgroundColor: '#fff',
    },
    info: {
        flex: 1,
        paddingRight: 8,
    },
    name: {
        fontSize: 13,
        fontWeight: '700',
        color: '#0f172a',
        lineHeight: 17,
    },
    meta: {
        fontSize: 11,
        color: '#94a3b8',
    },
    right: {
        alignItems: 'flex-end',
        minWidth: 72,
    },
    nav: {
        fontSize: 15,
        fontWeight: '800',
        color: '#0f172a',
    },
    change: {
        fontSize: 12,
        fontWeight: '700',
        marginTop: 2,
    },
});
