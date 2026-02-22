import { VStack } from '@/components/ui/vstack';
import { ScreenLayout } from '@/components/ui/screen-layout';
import HomeCard from '@/components/home/home-card';
import { FundWatchlist } from '@/components/home/watchlist';
import { MembersListComponent } from '@/components/members/members-list';
import { ScrollView, ImageBackground } from 'react-native';
import { GreetingsCard } from '@/components/home/greetings-card';
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";

export default function HomeScreen() {
  

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScrollView className="h-full">
        <ScreenLayout navbarPage={true}>
            <VStack space="lg">
              <GreetingsCard />
              <HomeCard />
              <MembersListComponent />
            </VStack>
        </ScreenLayout>
      </ScrollView>
    </ImageBackground>
  );
}
