import { useAuth } from '@/context/AuthContext';
import { ThemedText } from '../themed-text';
import { HStack } from '../ui/hstack';
import { InitialAvatar } from '../ui/InitialsAvatar';
import { VStack } from '../ui/vstack';
import { Text } from '../ui/text';
import { useRouter } from 'expo-router';
import { Pressable } from '../ui/pressable';

export function GreetingsCard() {
    const { user } = useAuth();
    const router = useRouter();

    console.log("User info in GreetingsCard:", user);
    return (
        <HStack className='flex justify-between items-center gap-2'>
            <VStack space="sm">
                <Text className='text-2xl font-medium'>👋 Hello!</Text>
                <Text className='text-4xl font-semibold'>{user?.userName}</Text>
            </VStack>
            <Pressable onPress={() => router.push('/(tabs)/(profile)')}>
                <InitialAvatar size={65} name={user?.userName || ""} />
            </Pressable>
        </HStack>
    )
}