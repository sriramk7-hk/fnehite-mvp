import React, { useMemo } from 'react';
import { View, StyleSheet, Pressable, Dimensions, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { PieChart } from 'react-native-chart-kit';
import { ChevronLeft, Info } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Button, ButtonText } from '@/components/ui/button';
import { Image as UIImage } from '@/components/ui/image';
import { FormSkeleton } from '@/components/ui/loader-skeleton';
import { getBundledFunds, fundKeys } from '@/api/fund';
import { useMessage } from '@/context/MessageContext';
import { PREMADE_COPY, PREMADE_PIE_COLORS } from '@/constants/premade';
import { ACCENT_COLORS } from '@/constants/theme';
import type { PremadeBundle } from '@/types/premade';

type Props = { bundleId: string };

const CHART_HEIGHT = 220;
const SCREEN_WIDTH = Dimensions.get('window').width;

export function PremadePortfolioDetail({ bundleId }: Props) {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { showMessage } = useMessage();

    const { data, isLoading, isError, error } = useQuery({
        queryKey: fundKeys.bundle,
        queryFn: getBundledFunds,
    });

    React.useEffect(() => {
        if (isError) {
            showMessage({
                type: 'error',
                message: (error as Error)?.message || 'Failed to load portfolio',
            });
        }
    }, [isError, error, showMessage]);

    const bundle: PremadeBundle | undefined = data?.funds?.find((b) => String(b.id) === String(bundleId));

    const chartData = useMemo(() => {
        if (!bundle) return [];
        return (bundle.bundle || []).map((cat, i) => ({
            name: cat.subCategory,
            population: cat.percentage,
            color: PREMADE_PIE_COLORS[i % PREMADE_PIE_COLORS.length],
            legendFontColor: '#4b5563',
            legendFontSize: 12,
        }));
    }, [bundle]);

    const handleBack = () => {
        if (router.canGoBack()) router.back();
    };

    const handleSelect = () => {
        if (!bundle) return;
        router.push(`/(investment)/premade/${bundle.id}/invest`);
    };

    return (
        <View style={styles.screen}>
            <HStack space="md" style={[styles.header, { paddingTop: insets.top + 8 }]}>
                <Pressable onPress={handleBack} style={styles.backBtn} hitSlop={8}>
                    <ChevronLeft size={20} color="#0f172a" />
                </Pressable>
                <Text style={styles.headerTitle}>{PREMADE_COPY.DETAIL_HEADER_TITLE}</Text>
            </HStack>

            {isLoading || !bundle ? (
                <View style={styles.body}>
                    <FormSkeleton />
                </View>
            ) : (
                <ScrollView
                    style={{ flex: 1 }}
                    contentContainerStyle={styles.body}
                    showsVerticalScrollIndicator={false}
                >
                    <VStack space="md">
                    <View style={styles.card}>
                        <HStack style={styles.titleRow}>
                            <VStack space="xs" style={{ flex: 1 }}>
                                <Text style={styles.title}>{bundle.name}</Text>
                                <Text style={styles.subtitle}>{PREMADE_COPY.DETAIL_SUBTITLE}</Text>
                            </VStack>
                            <View style={styles.infoBtn}>
                                <Info size={16} color={ACCENT_COLORS.finhite_blue} />
                            </View>
                        </HStack>

                        <View style={styles.tag}>
                            <Text style={styles.tagText}>{PREMADE_COPY.DETAIL_RECOMMENDED_TAG}</Text>
                        </View>

                        <View style={styles.chartWrap}>
                            <PieChart
                                data={chartData}
                                width={SCREEN_WIDTH}
                                height={CHART_HEIGHT}
                                chartConfig={{ color: () => '#333' }}
                                accessor="population"
                                backgroundColor="transparent"
                                paddingLeft={`${SCREEN_WIDTH / 4}`}
                                hasLegend={false}
                                absolute
                            />
                        </View>

                        <VStack style={styles.legend} space="sm">
                            {(bundle.bundle || []).map((cat, i) => (
                                <HStack key={i} style={styles.legendRow}>
                                    <View
                                        style={[
                                            styles.legendDot,
                                            { backgroundColor: PREMADE_PIE_COLORS[i % PREMADE_PIE_COLORS.length] },
                                        ]}
                                    />
                                    <Text style={styles.legendLabel}>{cat.subCategory}</Text>
                                    <Text style={styles.legendPct}>{cat.percentage}%</Text>
                                </HStack>
                            ))}
                        </VStack>
                    </View>

                    <Text style={styles.sectionHeading}>{PREMADE_COPY.DETAIL_FUNDS_HEADING}</Text>

                    <VStack space="sm">
                        {(bundle.bundle || []).map((cat, gi) => (
                            <View key={gi} style={styles.groupCard}>
                                <HStack style={styles.groupHeader}>
                                    <View
                                        style={[
                                            styles.groupDot,
                                            { backgroundColor: PREMADE_PIE_COLORS[gi % PREMADE_PIE_COLORS.length] },
                                        ]}
                                    />
                                    <Text style={styles.groupTitle}>{cat.subCategory}</Text>
                                    <Text style={styles.groupAllocation}>
                                        · {cat.percentage}% allocation
                                    </Text>
                                </HStack>
                                <VStack>
                                    {(cat.items || []).map((item, ii) => (
                                        <HStack key={item.isin || ii} style={styles.fundRow}>
                                            {item.amcLogo ? (
                                                <UIImage
                                                    source={item.amcLogo}
                                                    style={styles.fundLogo}
                                                    resizeMode="cover"
                                                />
                                            ) : (
                                                <View style={[styles.fundLogo, styles.fundLogoFallback]} />
                                            )}
                                            <VStack style={{ flex: 1 }} space="xs">
                                                <Text style={styles.fundName}>{item.name}</Text>
                                                <Text style={styles.fundIsin}>{item.isin}</Text>
                                            </VStack>
                                        </HStack>
                                    ))}
                                </VStack>
                            </View>
                        ))}
                    </VStack>
                    </VStack>
                </ScrollView>
            )}

            <View style={[styles.footer, { bottom: Math.max(insets.bottom, 12) }]}>
                <Button
                    size="lg"
                    onPress={handleSelect}
                    isDisabled={!bundle}
                    style={styles.cta}
                >
                    <ButtonText style={styles.ctaText}>{PREMADE_COPY.DETAIL_CTA}</ButtonText>
                </Button>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#f1f5f9',
    },
    header: {
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingBottom: 8,
    },
    backBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#e2e8f0',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: '#0f172a',
    },
    body: {
        paddingHorizontal: 16,
        paddingBottom: 120,
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 16,
    },
    titleRow: {
        alignItems: 'flex-start',
    },
    title: {
        fontSize: 22,
        fontWeight: '800',
        color: '#0f172a',
    },
    subtitle: {
        fontSize: 12,
        color: '#64748b',
    },
    infoBtn: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#e0f7fa',
        alignItems: 'center',
        justifyContent: 'center',
    },
    tag: {
        alignSelf: 'flex-start',
        backgroundColor: '#e0f7fa',
        borderRadius: 999,
        paddingHorizontal: 12,
        paddingVertical: 4,
        marginTop: 8,
    },
    tagText: {
        color: ACCENT_COLORS.finhite_blue,
        fontSize: 12,
        fontWeight: '600',
    },
    chartWrap: {
        marginTop: 8,
        alignItems: 'center',
        height: CHART_HEIGHT,
        justifyContent: 'center',
    },
    legend: {
        marginTop: 8,
    },
    legendRow: {
        alignItems: 'center',
    },
    legendDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: 10,
    },
    legendLabel: {
        flex: 1,
        fontSize: 14,
        color: '#0f172a',
    },
    legendPct: {
        fontSize: 14,
        color: '#64748b',
    },
    sectionHeading: {
        fontSize: 11,
        fontWeight: '700',
        color: '#94a3b8',
        letterSpacing: 1,
        marginTop: 8,
    },
    groupCard: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 12,
    },
    groupHeader: {
        alignItems: 'center',
        marginBottom: 8,
    },
    groupDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 8,
    },
    groupTitle: {
        fontSize: 13,
        fontWeight: '700',
        color: '#0f172a',
    },
    groupAllocation: {
        fontSize: 12,
        color: '#64748b',
        marginLeft: 4,
    },
    fundRow: {
        alignItems: 'center',
        paddingVertical: 8,
    },
    fundLogo: {
        width: 36,
        height: 36,
        borderRadius: 8,
        marginRight: 12,
        backgroundColor: '#fff',
    },
    fundLogoFallback: {
        backgroundColor: '#E6EEF9',
    },
    fundName: {
        fontSize: 12,
        fontWeight: '700',
        color: '#0f172a',
    },
    fundIsin: {
        fontSize: 11,
        color: '#94a3b8',
    },
    footer: {
        position: 'absolute',
        left: 16,
        right: 16,
    },
    cta: {
        backgroundColor: ACCENT_COLORS.finhite_blue,
        borderRadius: 14,
        height: 56,
    },
    ctaText: {
        color: '#ffffff',
        fontWeight: '700',
        fontSize: 15,
    },
});
