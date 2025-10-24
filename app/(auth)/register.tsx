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
import AuthConstant from "@/constants/auth"
import { router } from 'expo-router';
import SuccessMessage from "@/components/success-message"
import { HStack } from "@/components/ui/hstack"
import { Link, LinkText } from "@/components/ui/link"
import { useMessage } from "@/context/MessageContext"

export default function Register() {
    const [registerObj, setRegisterObj] = useState<AuthType.RegisterObj>({ userName: "", email: "", password: "" })
    const { showMessage } = useMessage();

    const handleInputChange = (value: string, field: string) => {
        setRegisterObj((prev) => ({ ...prev, [field]: value }))
    }


    const registerMutation = useMutation({
        mutationFn: () => AuthApi.Register(registerObj),
        onSuccess: (data) => {
            setTimeout(() => {
                router.replace('/(auth)/login')
            }, AuthConstant.TIME_OUT_MESSAGE);
        },
        onError: (error) => {
            showMessage({ type: 'error', message: error.message });
        }
    });

    const handleLoginRedirect = () => {
        router.replace('/(auth)/login');
    }


    if (registerMutation.isSuccess) {
        return (
            <Center className="flex-1">
                <SuccessMessage message="Registration Successful! Redirecting to login..." />
            </Center>
        )
    } else {
        return (
            <Center className="flex-1">
                <Box className="p-5 max-w-96 border border-background-300 rounded-lg w-3/4">
                    <VStack className="pb-4" space="xs">
                        <Heading className="leading-[30px]">Sign Up</Heading>
                        <Text className="text-sm">
                            Welcome, Please email and password to register.
                        </Text>
                    </VStack>
                    <VStack className="py-2" space="xl">
                        <Input>
                            <InputField placeholder="Name" value={registerObj.userName || ""} onChangeText={(data) => handleInputChange(data, "userName")} />
                        </Input>
                        <Input>
                            <InputField placeholder="Email" value={registerObj.email || ""} onChangeText={(data) => handleInputChange(data, "email")} />
                        </Input>
                        <Input>
                            <InputField placeholder="Password" type="password" onChangeText={(data) => handleInputChange(data, "password")} />
                        </Input>
                        <Button onPress={() => registerMutation.mutate()} disabled={registerMutation.isPending}>
                            {
                                registerMutation.isPending ? <ButtonSpinner animating={true} /> : null
                            }
                            <ButtonText>Submit</ButtonText>
                        </Button>
                        <HStack reversed>
                            <Link onPress={() => handleLoginRedirect()}>
                                <LinkText>Back To Login</LinkText>
                            </Link>
                        </HStack>
                    </VStack>
                </Box>
            </Center>
        )
    }
}