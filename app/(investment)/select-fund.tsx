import { useState } from 'react';
import { ImageBackground } from 'react-native';
import { GRADIENT_BACKGROUND_2 } from '@/constants/images';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { ScreenLayout } from '@/components/ui/screen-layout';
import { ThemedText } from '@/components/themed-text';
import TabBar from '@/components/ui/tab-bar';
import { PremadePortfoliosSection } from '@/components/portfolio/premade-portfolios-section';
import { FundsTabSection } from '@/components/portfolio/funds-tab-section';
import CartBadge from '@/components/cart/cart-badge';
import {
    SELECT_INVESTMENT_TAB,
    SELECT_INVESTMENT_TAB_ITEMS,
    type SelectInvestmentTabValue,
} from '@/constants/premade';

export default function SelectFund() {
    const [tab, setTab] = useState<SelectInvestmentTabValue>(SELECT_INVESTMENT_TAB.PREMADE);

    return (
        <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
            <ScreenLayout className="pb-24">
                <VStack space="lg">
                    <HStack className="justify-between items-center">
                        <ThemedText type="title" themed>Select Investment</ThemedText>
                        <CartBadge hideWhenEmpty />
                    </HStack>

                    <TabBar
                        tabs={SELECT_INVESTMENT_TAB_ITEMS}
                        selectedValue={tab}
                        onSelect={(v) => setTab(v as SelectInvestmentTabValue)}
                    />

                    {tab === SELECT_INVESTMENT_TAB.PREMADE && <PremadePortfoliosSection />}
                    {tab === SELECT_INVESTMENT_TAB.FUNDS && <FundsTabSection />}
                </VStack>
            </ScreenLayout>
        </ImageBackground>
    );
}
