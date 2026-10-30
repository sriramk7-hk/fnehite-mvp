import { Text } from "@/components/ui/text"
import { Heading } from "@/components/ui/heading"
import { VStack } from "@/components/ui/vstack"
import { Button, ButtonSpinner, ButtonText } from "@/components/ui/button"
import { useState } from "react"
import * as AuthType from "@/types/auth"
import { useMutation } from '@tanstack/react-query';
import AuthApi from "@/api/auth"
import { Center } from "@/components/ui/center"
import { Box } from "@/components/ui/box"
import { HStack } from "@/components/ui/hstack"
import { Link, LinkText } from "@/components/ui/link"
import { useAuth } from "@/context/AuthContext"
import { router } from "expo-router"
import { useMessage } from "@/context/MessageContext"
import { useFinhiteTheme } from '@/hooks/use-finhite-theme'
import { ScreenLayout } from "@/components/ui/screen-layout"
import { FloatingLabelInput } from "@/components/auth/registration/floating-label-input"
import { PasswordInput } from "@/components/auth/registration/password-input"
import { View } from 'react-native'
import { AppLogo } from '@/components/ui/app-logo'

export default function Login() {
    const theme = useFinhiteTheme();
    const { login } = useAuth();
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
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            <ScreenLayout sideAlone={true} className="flex-1">
                <Center className="flex-1 px-2">
                    <Box
                        className="p-6 max-w-96 rounded-2xl w-11/12 shadow-md"
                        style={{ backgroundColor: theme.surface }}
                    >
                        <AppLogo size={72} style={{ alignSelf: 'center', marginBottom: 20 }} />
                        <VStack className="pb-2" space="xs">
                            <Heading size="xl" className="leading-[30px]" style={{ color: theme.ink }}>Welcome Back</Heading>
                            <Text className="text-sm" style={{ color: theme.muted }}>
                                Enter your credentials to continue.
                            </Text>
                        </VStack>

                        <VStack className="py-4" space="xl">
                            <FloatingLabelInput
                                label="Email"
                                placeholder="you@example.com"
                                autoCapitalize="none"
                                autoCorrect={false}
                                keyboardType="email-address"
                                value={credentials.userId || ""}
                                onChangeText={(data) => handleInputChange(data, "userId")}
                            />

                            <PasswordInput
                                label="Password"
                                value={credentials.password || ""}
                                onChange={(data) => handleInputChange(data, "password")}
                            />

                            <Button
                                onPress={() => loginMutation.mutate()}
                                disabled={loginMutation.isPending}
                                style={[{ backgroundColor: theme.primary }, styles.buttonStyle]}
                            >
                                {loginMutation.isPending ? <ButtonSpinner animating={true} /> : null}
                                <ButtonText style={{ color: theme.onPrimary }}>Login</ButtonText>
                            </Button>

                            <HStack reversed>
                                <Link onPress={() => handleRegisterRedirect()}>
                                    <LinkText style={{ color: theme.primary }}>Don't have an account? Register</LinkText>
                                </Link>
                            </HStack>
                        </VStack>
                    </Box>
                </Center>
            </ScreenLayout>
        </View>
    )
}

const styles = {
    buttonStyle: {
        borderRadius: 14,
    }
}
