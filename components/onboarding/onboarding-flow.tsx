import React, { useRef, useState } from 'react';
import { View, useWindowDimensions, type NativeSyntheticEvent, type NativeScrollEvent } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedScrollHandler,
} from 'react-native-reanimated';
import { ONBOARDING_SLIDES, type OnboardingIllustrationKey } from '@/data/onboarding';
import { OnboardingHeader } from './onboarding-header';
import { OnboardingSlide } from './onboarding-slide';
import { OnboardingDots } from './onboarding-dots';
import { OnboardingFooter } from './onboarding-footer';
import { FamilyAvatarsIllustration } from './illustrations/family-avatars';
import { SharedGoalsIllustration } from './illustrations/shared-goals';
import { FamilyPortfolioIllustration } from './illustrations/family-portfolio';

const ILLUSTRATIONS: Record<OnboardingIllustrationKey, React.ComponentType> = {
    'family-avatars': FamilyAvatarsIllustration,
    'shared-goals': SharedGoalsIllustration,
    'family-portfolio': FamilyPortfolioIllustration,
};

type Props = {
    onSkip: () => void;
    onCreateAccount: () => void;
    onLogin: () => void;
};

export function OnboardingFlow({ onSkip, onCreateAccount, onLogin }: Props) {
    const { width } = useWindowDimensions();
    const listRef = useRef<Animated.FlatList<(typeof ONBOARDING_SLIDES)[number]>>(null);
    const scrollX = useSharedValue(0);
    const [page, setPage] = useState(0);

    const onScroll = useAnimatedScrollHandler((event) => {
        scrollX.value = event.contentOffset.x;
    });

    const onMomentumScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const next = Math.round(event.nativeEvent.contentOffset.x / width);
        if (next !== page) setPage(next);
    };

    const handleNext = () => {
        if (page < ONBOARDING_SLIDES.length - 1) {
            listRef.current?.scrollToIndex({ index: page + 1, animated: true });
        }
    };

    const isLast = page === ONBOARDING_SLIDES.length - 1;

    return (
        <View style={{ flex: 1, paddingHorizontal: 16 }}>
            <OnboardingHeader onSkip={onSkip} />

            <View style={{ flex: 1, marginHorizontal: -16 }}>
                <Animated.FlatList
                    ref={listRef}
                    data={ONBOARDING_SLIDES}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item) => item.illustration}
                    onScroll={onScroll}
                    scrollEventThrottle={16}
                    onMomentumScrollEnd={onMomentumScrollEnd}
                    renderItem={({ item }) => {
                        const Illustration = ILLUSTRATIONS[item.illustration];
                        return (
                            <OnboardingSlide
                                width={width}
                                illustration={<Illustration />}
                                eyebrow={item.eyebrow}
                                title={item.title}
                                subtitle={item.subtitle}
                            />
                        );
                    }}
                />
            </View>

            <View style={{ gap: 20, paddingBottom: 12 }}>
                <OnboardingDots
                    count={ONBOARDING_SLIDES.length}
                    scrollX={scrollX}
                    slideWidth={width}
                />
                <OnboardingFooter
                    isLast={isLast}
                    onNext={handleNext}
                    onCreateAccount={onCreateAccount}
                    onLogin={onLogin}
                />
            </View>
        </View>
    );
}

export default OnboardingFlow;
