import { VStack } from '@/components/ui/vstack';
import { ScreenLayout } from '@/components/ui/screen-layout';
import HomeCard from '@/components/home/home-card';
import { MembersListComponent } from '@/components/members/members-list';
import { ScrollView, ImageBackground } from 'react-native';
import { GreetingsCard } from '@/components/home/greetings-card';
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import { fetchStats, investorKeys } from "@/api/investors";
import { useQuery } from '@tanstack/react-query';

export default function HomeScreen() {

  const { data, isLoading, isError, error } = useQuery({
    queryKey: investorKeys.stats(),
    queryFn: fetchStats
  });

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScrollView className="h-full">
        <ScreenLayout navbarPage={true}>
          <VStack space="lg">
            <GreetingsCard />
            <HomeCard
              currentValue={data?.stats?.totalCurrentValue || 0}
              xirr={data?.stats?.totalXirr}
              totalAssets={data?.stats?.totalInvestments || 0}
              totalMembers={data?.stats?.totalInvestors || 0}
              fundChanges={data?.stats?.change || 0}
              percentage={data?.stats?.percentChange || 0}
            />
            <MembersListComponent />
          </VStack>
        </ScreenLayout>
      </ScrollView>
    </ImageBackground>
  );
}
