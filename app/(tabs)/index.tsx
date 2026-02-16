import { VStack } from '@/components/ui/vstack';
import { ScreenLayout } from '@/components/ui/screen-layout';
import HomeCard from '@/components/home/home-card';
import { FundWatchlist } from '@/components/home/watchlist';
import { MembersListComponent } from '@/components/members/members-list';
import { ScrollView, ImageBackground } from 'react-native';
import { GreetingsCard } from '@/components/home/greetings-card';
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";

const mockFunds = [
  { id: '1', name: 'Global Equity Fund', symbol: 'GEF', change: '+2.5%', graphData: [10, 30, 20, 40, 0] },
  { id: '2', name: 'Tech Growth Fund', symbol: 'TGF', change: '-1.2%', graphData: [20, 10, 30, 25, 15] },
  { id: '3', name: 'Balanced Income Fund', symbol: 'BIF', change: '+0.8%', graphData: [5, 15, 10, 20, 25] }
];

export default function HomeScreen() {
  

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScreenLayout>
        <ScrollView className="h-full">
          <VStack space="lg">
            <GreetingsCard />
            <HomeCard />
            <MembersListComponent />
            <FundWatchlist funds={mockFunds} />
          </VStack>
        </ScrollView>
      </ScreenLayout>
    </ImageBackground>
  );
}
