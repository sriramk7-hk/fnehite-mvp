import { useAuth } from '@/context/AuthContext';
import { HStack } from '../ui/hstack';
import { VStack } from '../ui/vstack';
import { Text } from '../ui/text';
import { MemberSwitcherPill } from './member-switcher-pill';

export function GreetingsCard() {
    const { user } = useAuth();

    return (
        <HStack className='w-full justify-between items-center gap-3'>
            <VStack space="sm" className="flex-1 min-w-0">
                <Text className='text-2xl font-medium'>👋 Hello!</Text>
                <Text className='text-4xl font-semibold' numberOfLines={1}>{user?.userName}</Text>
            </VStack>
            <VStack className="shrink-0 items-end">
                <MemberSwitcherPill />
            </VStack>
        </HStack>
    )
}
