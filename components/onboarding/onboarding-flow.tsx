import React, { useRef, useState } from 'react';
import {
    FlatList,
    View,
    useWindowDimensions,
    type NativeSyntheticEvent,
    type NativeScrollEvent,
} from 'react-native';
import {
    ONBOARDING_SLIDES,
    type OnboardingAccent,
    type OnboardingIllustrationKey,
    type OnboardingSlide as OnboardingSlideData,
} from '@/data/onboarding';
import { OnboardingHeader } from './onboarding-header';
import { OnboardingSlide } from './onboarding-slide';
import { OnboardingDots } from './onboarding-dots';
import { OnboardingFooter } from './onboarding-footer';
import { FuturePathIllustration } from './illustrations/future-path';
import { FamilyGiftIllustration } from './illustrations/family-gift';
import { MemoryTimelineIllustration } from './illustrations/memory-timeline';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

const ILLUSTRATIONS: Record<OnboardingIllustrationKey, React.ComponentType> = {
    'future-path': FuturePathIllustration,
    'family-gift': FamilyGiftIllustration,
    'memory-timeline': MemoryTimelineIllustration,
};

type Props = {
    onSkip: () => void;
    onCreateAccount: () => void;
    onLogin: () => void;
};

export function OnboardingFlow({ onSkip, onCreateAccount, onLogin }: Props) {
    const { width } = useWindowDimensions();
    const listRef = useRef<FlatList<OnboardingSlideData>>(null);
    const [page, setPage] = useState(0);
    const theme = useFinhiteTheme();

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
    const currentAccent: OnboardingAccent = ONBOARDING_SLIDES[page].accent;
    const accentColor = theme[currentAccent];

    return (
        <View style={{ flex: 1 }}>
            <OnboardingHeader onSkip={onSkip} />

            <View style={{ flex: 1 }}>
                <FlatList
                    ref={listRef}
                    data={ONBOARDING_SLIDES}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item) => item.illustration}
                    onMomentumScrollEnd={onMomentumScrollEnd}
                    renderItem={({ item }) => {
                        const Illustration = ILLUSTRATIONS[item.illustration];
                        return (
                            <OnboardingSlide
                                width={width}
                                illustration={<Illustration />}
                                title={item.title}
                                subtitle={item.subtitle}
                                accent={item.accent}
                            />
                        );
                    }}
                />
            </View>

            <View style={{ gap: 22, paddingBottom: 40 }}>
                <OnboardingDots
                    count={ONBOARDING_SLIDES.length}
                    activeIndex={page}
                    accentColor={accentColor}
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
