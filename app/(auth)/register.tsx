import { ScreenLayout } from "@/components/ui/screen-layout";
import { ScrollView } from "react-native";
import SuccessMessage from "@/components/success-message";
import AuthAPI from "@/api/auth";
import { HStack } from "@/components/ui/hstack";
import { Link, LinkText } from "@/components/ui/link";
import { router } from 'expo-router';
import { SectionedForm } from "@/components/ui/form/SectionedForm";
import { Heading } from "@/components/ui/heading";
import { signupFormSections } from "@/data/signup-form-fields";
import { useMutation } from '@tanstack/react-query';
import { useMessage } from '@/context/MessageContext';

export default function Register() {
  const { showMessage } = useMessage();

  const handleLoginRedirect = () => {
    router.replace('/(auth)/login');
  };

  const registerMutation = useMutation({
    mutationFn: AuthAPI.Register,
    onSuccess: (data) => {
      showMessage({ type: 'success', message: 'Registration successful! Please login.' });
      handleLoginRedirect()
    },
    onError: (error: any) => {
      showMessage({ type: 'error', message: error.message || 'Registration failed' });
    },
  });

  // You can handle form submission here
  const handleFormSubmit = (data: any) => {
    // Map form data to registerObj
    console.log("Form Data:", data);
    const registerObj = {
      userName: data.name,
      email: data.email,
      password: data.password,
    };
    registerMutation.mutate(registerObj);
  };

  return (
    <ScreenLayout>
      <ScrollView>
        <Heading size={"3xl"}>Welcome</Heading>

        <SectionedForm className="mt-4" formSections={signupFormSections} onSubmit={handleFormSubmit} isLoading={registerMutation.isPending} />
        <HStack reversed className="mt-4">
          <Link onPress={handleLoginRedirect}>
            <LinkText>Back To Login</LinkText>
          </Link>
        </HStack>
      </ScrollView>
    </ScreenLayout>
    
  );
}