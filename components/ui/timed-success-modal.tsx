import React, { useEffect } from 'react';
import SuccessModal from '@/components/ui/success-modal';

interface TimedSuccessModalProps {
  visible: boolean;
  message?: string;
  onDismiss: () => void;
  duration?: number;
}

const TimedSuccessModal: React.FC<TimedSuccessModalProps> = ({ visible, message = 'Success!', onDismiss, duration = 2 }) => {

  return (
    <SuccessModal visible={visible} message={message} durationSeconds={duration} onDismiss={onDismiss} />
  );
};

export default TimedSuccessModal;
