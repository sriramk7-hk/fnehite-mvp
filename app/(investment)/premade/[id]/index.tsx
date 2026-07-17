import { useLocalSearchParams } from 'expo-router';
import { PremadePortfolioDetail } from '@/components/portfolio/premade-portfolio-detail';

export default function PremadeDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    return <PremadePortfolioDetail bundleId={String(id)} />;
}
