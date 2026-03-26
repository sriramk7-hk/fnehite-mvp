

import TimedSuccessModal from "@/components/ui/timed-success-modal";
import { useRouter } from "expo-router";

export default function PurchaseSuccess() {
  const router = useRouter();
  
  const handleDismiss = () => {
    router.dismissAll();
  }

  return (
    <TimedSuccessModal visible={true} duration={3} message="Purchase completed successfully!" onDismiss={handleDismiss} />
  );
}