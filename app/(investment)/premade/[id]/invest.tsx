import { useLocalSearchParams } from 'expo-router';
import { PremadePaymentEntry } from '@/components/portfolio/premade-payment-entry';

export default function PremadeInvestScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    return <PremadePaymentEntry bundleId={String(id)} />;
}
