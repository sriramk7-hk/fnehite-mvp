import { Stack } from 'expo-router';

export default function PortfolioLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="member-investment" />
            <Stack.Screen name="portfolio-detail" />
            <Stack.Screen name="holding-details" />
            <Stack.Screen name="redeem" />
        </Stack>
    );
}
