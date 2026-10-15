import { StyleSheet } from 'react-native';
import { useAuth } from '@/context/AuthContext';
import { HStack } from '../ui/hstack';
import { VStack } from '../ui/vstack';
import { Text } from '../ui/text';
import { MemberSwitcherPill } from './member-switcher-pill';

export function GreetingsCard() {
    const { user } = useAuth();
    const firstName = user?.userName?.trim().split(/\s+/)[0] ?? '';

    return (
        <HStack style={styles.header}>
            <VStack space="sm" style={styles.greeting}>
                <Text className='text-2xl font-medium'>👋 Hello!</Text>
                <Text className='text-4xl font-semibold' numberOfLines={1} ellipsizeMode="tail">{firstName}</Text>
            </VStack>
            <MemberSwitcherPill />
        </HStack>
    )
}

const styles = StyleSheet.create({
    header: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
    },
    greeting: {
        flex: 1,
        minWidth: 0,
    },
});
