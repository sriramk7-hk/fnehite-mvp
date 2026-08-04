import { useAuth } from '@/context/AuthContext';
import { HStack } from '../ui/hstack';
import { VStack } from '../ui/vstack';
import { Text } from '../ui/text';
import { MemberSwitcherPill } from './member-switcher-pill';

export function GreetingsCard() {
    const { user } = useAuth();

    return (
        <HStack className='flex justify-between items-center gap-2'>
            <VStack space="sm">
                <Text className='text-2xl font-medium'>👋 Hello!</Text>
                <Text className='text-4xl font-semibold' numberOfLines={1}>{user?.userName}</Text>
            </VStack>
            <MemberSwitcherPill />
        </HStack>
    )
}
