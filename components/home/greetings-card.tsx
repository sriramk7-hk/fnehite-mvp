import { useAuth } from '@/context/AuthContext';
import { Heading } from '@/components/ui/heading';

export function GreetingsCard() {
    const { user } = useAuth();
    return (
        <Heading size={"3xl"}>Hello, {user?.userName}</Heading>
    )
}