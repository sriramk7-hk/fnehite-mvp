import { Text } from "@/components/ui/text"
import { Heading } from "@/components/ui/heading"
import { VStack } from "@/components/ui/vstack"
import { Input, InputField } from "@/components/ui/input"
import { Button, ButtonSpinner, ButtonText } from "@/components/ui/button"
import { useState } from "react"
import * as AuthType from "@/types/auth"
import { useMutation } from '@tanstack/react-query';
import AuthApi from "@/api/auth"
import { Center } from "@/components/ui/center"
import { Box } from "@/components/ui/box"
import SystemMessage from "@/components/system-message"
import { HStack } from "@/components/ui/hstack"
import { Link, LinkText } from "@/components/ui/link"
import { useAuth } from "@/context/AuthContext"
import { router } from "expo-router"
import { useMessage } from "@/context/MessageContext"

export default function Login() {
    const { login, isLoggedIn } = useAuth();
    const { showMessage } = useMessage();
    const [credentials, setCredentials] = useState<AuthType.LoginCredentials>({ userId: "", password: "" })

    const handleInputChange = (value: string, field: string) => {
        setCredentials((prev) => ({ ...prev, [field]: value }))
    }


    const loginMutation = useMutation({
        mutationFn: () => AuthApi.login(credentials),
        onSuccess: async (data) => {

            await login();
            router.replace('/(tabs)');
            console.log('Login successful:', data);
            showMessage({ type: 'success', message: 'Login successful!' });
        },
        onError: (error) => {
            console.log('Login error:', JSON.stringify(error.message));
            showMessage({ type: 'error', message: error.message });
        }
    });

    const handleRegisterRedirect = () => {
        router.replace('/(auth)/register');
    }

    return (
        <Center className="flex-1">
            <Box className="p-5 max-w-96 border border-background-300 rounded-lg w-3/4">
                <VStack className="pb-4" space="xs">
                    <Heading className="leading-[30px]">Login</Heading>
                    <Text className="text-sm">
                        Welcome back. Please enter the email and password.
                    </Text>
                </VStack>
                <VStack className="py-2" space="xl">
                    <Input>
                        <InputField placeholder="Email" value={credentials.userId || ""} onChangeText={(data) => handleInputChange(data, "userId")} />
                    </Input>
                    <Input>
                        <InputField placeholder="Password" type="password" onChangeText={(data) => handleInputChange(data, "password")} />
                    </Input>
                    <Button onPress={() => loginMutation.mutate()} disabled={loginMutation.isPending}>
                        {
                            loginMutation.isPending ? <ButtonSpinner animating={true} /> : null
                        }
                        <ButtonText>Login</ButtonText>
                    </Button>
                    <HStack reversed>
                        <Link onPress={() => handleRegisterRedirect()}>
                            <LinkText>Don't have an account? Register</LinkText>
                        </Link>
                    </HStack>
                </VStack>
            </Box>
        </Center>
    )
}