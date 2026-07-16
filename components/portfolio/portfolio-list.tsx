import React, { useRef, useState } from 'react';
import { View, FlatList, Dimensions, StyleSheet, NativeSyntheticEvent, NativeScrollEvent, Pressable } from "react-native"
import { InvestmentCard } from './investment-card';
import { ACCENT_COLORS } from '@/constants/theme'
import { Button, ButtonText } from '@/components/ui/button'
import { Center } from '@/components/ui/center'
import { router } from "expo-router";
import { getBundledFunds } from '@/api/fund';
import { useQuery } from '@tanstack/react-query';
import { fundKeys } from '@/api/fund';
import { useMessage } from '@/context/MessageContext';
import { useOrdersStore } from '@/stores';
import { ORDER_TYPE } from '@/constants/fund';
import { Actionsheet, ActionsheetBackdrop, ActionsheetContent, ActionsheetDragIndicatorWrapper, ActionsheetDragIndicator } from "@/components/ui/actionsheet"
import BundleDetailDrawer from '@/components/portfolio/bundle-detail-drawer'
import { VStack } from '@/components/ui/vstack';
import { FormSkeleton } from '@/components/ui/loader-skeleton';
import { CART_COPY } from '@/constants/cart';

const WINDOW_WIDTH = Dimensions.get('window').width;
const WINDOW_HEIGHT = Dimensions.get('window').height;
const ITEM_WIDTH = Math.round(WINDOW_WIDTH - 28);
const ITEM_HEIGHT = Math.round(WINDOW_HEIGHT * 0.8);
const SPACING = 16;

export default function PortfolioList({ }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [selectedBundle, setSelectedBundle] = useState<any | null>(null)
    const [drawerVisible, setDrawerVisible] = useState(false);
    const listRef = useRef<FlatList<any> | null>(null);

    const { showMessage } = useMessage();


    const { data, isLoading, isError, error } = useQuery({
        queryKey: fundKeys.bundle,
        queryFn: getBundledFunds
    });

    const funds = data?.funds || [];

    React.useEffect(() => {
        if (isError) {
            showMessage({ type: 'error', message: (error as any)?.message || 'Failed to load funds' });
        }
    }, [isError, error]);

    const onMomentumScrollEnd = (ev: NativeSyntheticEvent<NativeScrollEvent>) => {
        const offsetX = ev.nativeEvent.contentOffset.x;
        const index = Math.round(offsetX / (ITEM_WIDTH + SPACING));
        setActiveIndex(index);
    }

    const renderPagination = () => (
        <View style={styles.pagination}>
            {funds.map((_: any, i: number) => (
                <Pressable
                    key={i}
                    onPress={() => listRef.current?.scrollToOffset({ offset: i * (ITEM_WIDTH + SPACING), animated: true })}
                    style={[
                        styles.dot,
                        i === activeIndex ? styles.dotActive : undefined,
                        { backgroundColor: i === activeIndex ? ACCENT_COLORS.finhite_blue : '#E6EEF9' }
                    ]}
                />
            ))}
        </View>
    )

    function handleNavigateConfirmNavigation() {
        // open drawer for the currently active premade portfolio
        const bundle = funds[activeIndex];
        if (!bundle) return;
        setSelectedBundle(bundle);
        setDrawerVisible(true);
    }

    function handleCloseBundleModal() {
        setDrawerVisible(false); setTimeout(() => setSelectedBundle(null), 300);
    }

    return (
        <VStack>
            {
                isLoading && <FormSkeleton />
            }
            <FlatList
                ref={listRef}
                data={funds}
                keyExtractor={(item) => String(item.id)}
                horizontal
                showsHorizontalScrollIndicator={false}
                snapToInterval={ITEM_WIDTH + SPACING}
                decelerationRate='fast'
                snapToAlignment='start'
                onMomentumScrollEnd={onMomentumScrollEnd}
                renderItem={({ item, index }) => (
                    <View key={index} style={{ width: ITEM_WIDTH, marginRight: SPACING }}>
                        <InvestmentCard item={item} cardWidth={ITEM_WIDTH} cardHeight={ITEM_HEIGHT} />
                    </View>
                )}
            />
            {renderPagination()}
            <Center>
                <Button
                    size="lg"
                    action="primary"
                    style={{ width: ITEM_WIDTH, marginTop: 16, borderRadius: 14, backgroundColor: ACCENT_COLORS.finhite_blue }}
                    onPress={handleNavigateConfirmNavigation}
                >
                    <ButtonText className="text-white">Select this portfolio</ButtonText>
                </Button>
            </Center>

            <Actionsheet isOpen={drawerVisible} onClose={handleCloseBundleModal}>
                <ActionsheetBackdrop />
                <ActionsheetContent>
                    <ActionsheetDragIndicatorWrapper>
                        <ActionsheetDragIndicator />
                    </ActionsheetDragIndicatorWrapper>

                    {selectedBundle && (
                        <BundleDetailDrawer
                            bundle={selectedBundle}
                            onClose={handleCloseBundleModal}
                            onAddedToCart={() => showMessage({ message: CART_COPY.ADDED_TOAST, type: 'success' })}
                        />
                    )}
                </ActionsheetContent>
            </Actionsheet>
        </VStack>
    )
}

const styles = StyleSheet.create({
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 12,
        gap: 8,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 12,
        marginHorizontal: 6,
        backgroundColor: '#E6EEF9',
    },
    dotActive: {
        width: 22,
        height: 10,
        borderRadius: 12,
    }
})