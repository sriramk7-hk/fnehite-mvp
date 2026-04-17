import { Text } from "@/components/ui/text"
import { Heading } from "@/components/ui/heading"
import { VStack } from "@/components/ui/vstack"
import { Input, InputField, InputSlot, InputIcon } from "@/components/ui/input"
import { EyeIcon, EyeOffIcon } from "@/components/ui/icon"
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
import BackgroundGradient from '@/components/ui/background-gradient'
import { ACCENT_COLORS } from '@/constants/theme'
import { LOGIN_BACKGROUND } from '@/constants/images'
import { ScreenLayout } from "@/components/ui/screen-layout"
import { View, ImageBackground } from 'react-native'

export default function Login() {
    const { login, isLoggedIn } = useAuth();
    const { showMessage } = useMessage();
    const [credentials, setCredentials] = useState<AuthType.LoginCredentials>({ userId: "", password: "" })
    const [showPassword, setShowPassword] = useState(false)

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

        <ImageBackground source={LOGIN_BACKGROUND} className="flex-1" resizeMode="cover">
            <ScreenLayout sideAlone={true} className="flex-1">
                <Center className="flex-1 px-2">
                    <Box className="p-6 max-w-96 rounded-2xl w-11/12 bg-white/90 shadow-md">
                        <VStack className="pb-2" space="xs">
                            <Heading size="xl" className="leading-[30px]">Welcome Back</Heading>
                            <Text className="text-sm text-foreground/70">
                                Enter your credentials to continue.
                            </Text>
                        </VStack>

                        <VStack className="py-4" space="xl">
                            <Input>
                                <InputField placeholder="Email" value={credentials.userId || ""} onChangeText={(data) => handleInputChange(data, "userId")} />
                            </Input>
                            <Input>
                                <InputField placeholder="Password" type={showPassword ? "text" : "password"} onChangeText={(data) => handleInputChange(data, "password")} />
                                <InputSlot className="pr-3" onPress={() => setShowPassword((showState) => !showState)}>
                                    <InputIcon as={showPassword ? EyeIcon : EyeOffIcon} />
                                </InputSlot>
                            </Input>

                            <Button onPress={() => loginMutation.mutate()} disabled={loginMutation.isPending} style={[{ backgroundColor: ACCENT_COLORS.finhite_green }, styles.buttonStyle]}>
                                {loginMutation.isPending ? <ButtonSpinner animating={true} /> : null}
                                <ButtonText className="text-white">Login</ButtonText>
                            </Button>

                            <HStack reversed>
                                <Link onPress={() => handleRegisterRedirect()}>
                                    <LinkText>Don't have an account? Register</LinkText>
                                </Link>
                            </HStack>
                        </VStack>
                    </Box>
                </Center>
            </ScreenLayout>
        </ImageBackground>
    )
}

const styles = {
    buttonStyle: {
        borderRadius: 14,
    }
}