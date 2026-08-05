import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { getCategoryIcon, getCategoryTint } from '@/data/goals';
import { usePreselectedGoal } from '@/hooks/use-preselected-goal';

interface Props {
    /** Hide the "Change" affordance (e.g., on the confirm-transaction summary where switching goals mid-swipe is undesirable). */
    hideChange?: boolean;
}

/**
 * Small banner that appears on investment entry / summary screens when the
 * user is funding a specific goal. Reads the preselection from the goals
 * store and resolves the goal via React Query — no data duplication.
 *
 * Renders nothing when no goal is preselected, so it's safe to drop into any
 * screen unconditionally: `<PreselectedGoalBanner />`.
 */
export function PreselectedGoalBanner({ hideChange = false }: Props) {
    const { preselectedGoalId, goal, clearPreselection } = usePreselectedGoal();
    if (!preselectedGoalId) return null;

    const category = goal?.goalCategory;
    const name = goal?.goalName || 'Selected goal';

    return (
        <View style={styles.card}>
            <HStack space="md" className="items-center">
                <View style={[styles.iconTile, { backgroundColor: getCategoryTint(category) }]}>
                    <Text style={styles.icon}>{getCategoryIcon(category)}</Text>
                </View>
                <VStack style={{ flex: 1 }}>
                    <Text style={styles.eyebrow}>ADDING TO</Text>
                    <Text style={styles.name} numberOfLines={1}>{name}</Text>
                </VStack>
                {!hideChange && (
                    <Pressable onPress={clearPreselection} hitSlop={8}>
                        <Text style={styles.change}>Change</Text>
                    </Pressable>
                )}
            </HStack>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#EDE9FB',
        borderRadius: 16,
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#DED4F7',
    },
    iconTile: {
        width: 42,
        height: 42,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    icon: { fontSize: 20 },
    eyebrow: {
        fontSize: 10,
        letterSpacing: 1.1,
        fontWeight: '700',
        color: '#7A7591',
    },
    name: {
        fontSize: 15,
        fontWeight: '800',
        color: '#231F3D',
        marginTop: 2,
    },
    change: {
        fontSize: 12,
        fontWeight: '700',
        color: '#40309B',
        paddingHorizontal: 6,
    },
});
