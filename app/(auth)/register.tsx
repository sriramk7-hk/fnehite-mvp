import { ScreenLayout } from "@/components/ui/screen-layout";
import { ScrollView, ImageBackground } from "react-native";
import SuccessModal from "@/components/ui/success-modal";
import AuthAPI from "@/api/auth";
import { HStack } from "@/components/ui/hstack";
import { Link, LinkText } from "@/components/ui/link";
import { router } from 'expo-router';
import { Heading } from "@/components/ui/heading";
import { useMutation } from '@tanstack/react-query';
import { useMessage } from '@/context/MessageContext';
import { RegistrationFlow } from "@/components/auth/registration/registration-flow";
import { REGISTER_BACKGROUND } from '@/constants/images'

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

      console.log(error)
      showMessage({ type: 'error', message: error.message || 'Registration failed' });
    },
  });

  // You can handle form submission here
  const handleFormSubmit = (data: any) => {
    // Map form data to registerObj
    console.log("Form Data:", data);
    registerMutation.mutate(data);
  };

  return (
    <ImageBackground source={REGISTER_BACKGROUND} className="flex-1" resizeMode="cover">
      <ScreenLayout className="pb-8">
        <RegistrationFlow onSubmit={handleFormSubmit} submitting={registerMutation.isPending} />
        <SuccessModal visible={registerMutation.isPending} loading={registerMutation.isPending} message="Loading..." />
      </ScreenLayout>
    </ImageBackground>
    
  );
}