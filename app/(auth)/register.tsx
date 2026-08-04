import { ScreenLayout } from "@/components/ui/screen-layout";
import SuccessModal from "@/components/ui/success-modal";
import AuthAPI from "@/api/auth";
import { router } from 'expo-router';
import { useMutation } from '@tanstack/react-query';
import { useMessage } from '@/context/MessageContext';
import { RegistrationFlow } from "@/components/auth/registration/registration-flow";

export default function Register() {
  const { showMessage } = useMessage();

  const handleLoginRedirect = () => {
    router.replace('/(auth)/login');
  };

  const registerMutation = useMutation({
    mutationFn: AuthAPI.Register,
    onSuccess: () => {
      showMessage({ type: 'success', message: 'Registration successful! Please login.' });
      handleLoginRedirect();
    },
    onError: (error: any) => {
      console.log(error);
      showMessage({ type: 'error', message: error.message || 'Registration failed' });
    },
  });

  const handleFormSubmit = (data: any) => {
    console.log("Form Data:", data);
    registerMutation.mutate(data);
  };

  return (
    <ScreenLayout className="pb-8">
      <RegistrationFlow onSubmit={handleFormSubmit} submitting={registerMutation.isPending} />
      <SuccessModal visible={registerMutation.isPending} loading={registerMutation.isPending} message="Loading..." />
    </ScreenLayout>
  );
}
