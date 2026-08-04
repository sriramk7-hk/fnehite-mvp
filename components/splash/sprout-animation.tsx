import React, { useEffect, useState } from 'react';
import { AccessibilityInfo, Platform, StyleSheet, Text, View } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withTiming,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';

const CONTAINER_W = 150;
const CONTAINER_H = 170;
const STEM_TARGET_H = 80;

const growEasing = Easing.bezier(0.3, 0.9, 0.3, 1);
const popEasing = Easing.bezier(0.3, 1.4, 0.4, 1);
const chipEasing = Easing.out(Easing.quad);

type ChipConfig = {
    label: string;
    delay: number;
    position: { top: number; left?: number; right?: number };
};

const CHIPS: ChipConfig[] = [
    { label: '🎓 Education 2040', delay: 2500, position: { top: 34, left: 6 } },
    { label: '📷 First steps', delay: 2900, position: { top: 70, right: -6 } },
    { label: '🎁 Gift from Dadi', delay: 3300, position: { top: 118, left: -2 } },
];

export function SproutAnimation() {
    const [reduceMotion, setReduceMotion] = useState<boolean | null>(null);

    useEffect(() => {
        let mounted = true;
        AccessibilityInfo.isReduceMotionEnabled().then((v) => {
            if (mounted) setReduceMotion(v);
        });
        return () => {
            mounted = false;
        };
    }, []);

    if (reduceMotion === null) return <View style={styles.container} />;

    return (
        <View style={styles.container}>
            <PotBase />
            <Stem reduceMotion={reduceMotion} />
            <GoldLeaf reduceMotion={reduceMotion} />
            {CHIPS.map((chip) => (
                <Chip key={chip.label} config={chip} reduceMotion={reduceMotion} />
            ))}
        </View>
    );
}

function PotBase() {
    return <View style={styles.pot} />;
}

function Stem({ reduceMotion }: { reduceMotion: boolean }) {
    const progress = useSharedValue(reduceMotion ? 1 : 0);

    useEffect(() => {
        if (reduceMotion) return;
        progress.value = withDelay(
            300,
            withTiming(1, { duration: 1600, easing: growEasing })
        );
    }, [reduceMotion]);

    const animatedStyle = useAnimatedStyle(() => ({
        height: progress.value * STEM_TARGET_H,
    }));

    return <Animated.View style={[styles.stem, animatedStyle]} />;
}

function GoldLeaf({ reduceMotion }: { reduceMotion: boolean }) {
    const progress = useSharedValue(reduceMotion ? 1 : 0);

    useEffect(() => {
        if (reduceMotion) return;
        progress.value = withDelay(
            1500,
            withTiming(1, { duration: 900, easing: popEasing })
        );
    }, [reduceMotion]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: progress.value }, { rotate: '-8deg' }],
    }));

    return <Animated.View style={[styles.goldLeaf, animatedStyle]} />;
}

function Chip({ config, reduceMotion }: { config: ChipConfig; reduceMotion: boolean }) {
    const progress = useSharedValue(reduceMotion ? 1 : 0);

    useEffect(() => {
        if (reduceMotion) return;
        progress.value = withDelay(
            config.delay,
            withTiming(1, { duration: 600, easing: chipEasing })
        );
    }, [reduceMotion, config.delay]);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: progress.value,
        transform: [{ translateY: -4 * progress.value }],
    }));

    return (
        <Animated.View
            style={[
                styles.chip,
                {
                    top: config.position.top,
                    left: config.position.left,
                    right: config.position.right,
                },
                animatedStyle,
            ]}
        >
            <BlurView
                intensity={Platform.OS === 'ios' ? 30 : 60}
                tint="light"
                style={StyleSheet.absoluteFill}
            />
            <View style={styles.chipTint} />
            <Text style={styles.chipText}>{config.label}</Text>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        width: CONTAINER_W,
        height: CONTAINER_H,
    },
    stem: {
        position: 'absolute',
        left: '50%',
        bottom: 34,
        width: 5,
        marginLeft: -2.5,
        borderRadius: 3,
        backgroundColor: '#E0B96C',
        zIndex: 1,
    },
    goldLeaf: {
        position: 'absolute',
        left: '50%',
        bottom: 96,
        width: 44,
        height: 30,
        backgroundColor: '#F2C879',
        borderTopLeftRadius: 0,
        borderTopRightRadius: 30,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 4,
        transformOrigin: 'bottom left',
        zIndex: 2,
    },
    pot: {
        position: 'absolute',
        left: '50%',
        bottom: 20,
        width: 26,
        height: 16,
        marginLeft: -13,
        borderBottomLeftRadius: 100,
        borderBottomRightRadius: 100,
        backgroundColor: 'rgba(255,255,255,0.25)',
        zIndex: 1,
    },
    chip: {
        position: 'absolute',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
        overflow: 'hidden',
        zIndex: 10,
        elevation: 4,
    },
    chipTint: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(64,48,155,0.32)',
    },
    chipText: {
        color: '#FFFFFF',
        fontSize: 10.5,
        fontWeight: '600',
    },
});
