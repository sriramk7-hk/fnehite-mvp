import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { PremadePortfolioSelectCard } from '@/components/portfolio/premade-portfolio-select-card';
import { FormSkeleton } from '@/components/ui/loader-skeleton';
import { fundKeys, getBundledFunds } from '@/api/fund';
import { useMessage } from '@/context/MessageContext';
import { PREMADE_COPY } from '@/constants/premade';
import { ACCENT_COLORS } from '@/constants/theme';
import type { PremadeBundle } from '@/types/premade';

export function PremadePortfoliosSection() {
    const router = useRouter();
    const { showMessage } = useMessage();

    const { data, isLoading, isError, error } = useQuery({
        queryKey: fundKeys.bundle,
        queryFn: getBundledFunds,
    });

    React.useEffect(() => {
        if (isError) {
            showMessage({
                type: 'error',
                message: (error as Error)?.message || 'Failed to load portfolios',
            });
        }
    }, [isError, error, showMessage]);

    const bundles: PremadeBundle[] = data?.funds ?? [];

    const handleSelectBundle = (bundle: PremadeBundle) => {
        router.push(`/(investment)/premade/${bundle.id}`);
    };

    return (
        <VStack space="md">
            <VStack space="xs">
                <HStack space="sm" style={styles.headerRow}>
                    <View style={styles.tag}>
                        <Text style={styles.tagText}>{PREMADE_COPY.RECOMMENDED_TAG}</Text>
                    </View>
                    <Text style={styles.title}>{PREMADE_COPY.PREMADE_SECTION_TITLE}</Text>
                </HStack>
                <Text style={styles.subtitle}>{PREMADE_COPY.PREMADE_SECTION_SUBTITLE}</Text>
            </VStack>

            {isLoading ? (
                <FormSkeleton />
            ) : (
                <VStack space="md">
                    {bundles.map((bundle) => (
                        <PremadePortfolioSelectCard
                            key={bundle.id}
                            bundle={bundle}
                            onPress={() => handleSelectBundle(bundle)}
                        />
                    ))}
                </VStack>
            )}
        </VStack>
    );
}

const styles = StyleSheet.create({
    headerRow: {
        alignItems: 'center',
    },
    tag: {
        backgroundColor: ACCENT_COLORS.finhite_blue,
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    tagText: {
        color: '#ffffff',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    title: {
        fontSize: 18,
        fontWeight: '800',
        color: '#0f172a',
    },
    subtitle: {
        fontSize: 12,
        color: '#64748b',
        lineHeight: 18,
    },
});
