import { useAuth } from '@/context/AuthContext';
import { Heading } from '@/components/ui/heading';
import { HStack } from '../ui/hstack';
import { InitialAvatar } from '../ui/InitialsAvatar';

export function GreetingsCard() {
    const { user } = useAuth();
    return (
        <HStack className='flex justify-start items-center gap-2'>
            <InitialAvatar size={35} name={user?.userName || ""} />
            <Heading size={"2xl"}>Hello, {user?.userName}</Heading>
        </HStack>
    )
}