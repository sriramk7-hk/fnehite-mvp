import { VStack } from '@/components/ui/vstack';
import { ScreenLayout } from '@/components/ui/screen-layout';
import { useAuth } from '@/context/AuthContext';
import { Heading } from '@/components/ui/heading';
import HomeCard from '@/components/home/home-card';
import { FundWatchlist } from '@/components/home/watchlist';

const mockFunds = [
  { id: '1', name: 'Global Equity Fund', symbol: 'GEF', change: '+2.5%', graphData: [10, 30, 20, 40, 0] },
  { id: '2', name: 'Tech Growth Fund', symbol: 'TGF', change: '-1.2%', graphData: [20, 10, 30, 25, 15] },
  { id: '3', name: 'Balanced Income Fund', symbol: 'BIF', change: '+0.8%', graphData: [5, 15, 10, 20, 25] }
];

export default function HomeScreen() {
  const { user } = useAuth();

  return (
    <ScreenLayout>
      <VStack space="lg">
        <Heading size={"3xl"}>{user?.userName}</Heading>
        <HomeCard />
        <FundWatchlist funds={mockFunds} />
      </VStack>
    </ScreenLayout>
  );
}
