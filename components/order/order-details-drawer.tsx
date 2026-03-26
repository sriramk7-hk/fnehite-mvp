import React, { useState } from 'react';
import { View, StyleSheet, Pressable, Dimensions } from 'react-native';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { Divider } from '@/components/ui/divider';
import constants from '@/constants/constants';
import { Input, InputField } from '@/components/ui/input';
import { Button, ButtonText } from '@/components/ui/button';

type Props = {
  order: any;
  loading?: boolean;
  onClose: () => void;
  onCompleteOrder?: (order: any) => void;
};

const drawerHeight = Dimensions.get('window').height - 300;

const OrderCardDetails: React.FC<Props> = ({ order, onClose, onCompleteOrder, loading }) => {

  const handleCompleteOrder = () => {

    // Delegate actual API/mutation to parent via onCompleteOrder
    onCompleteOrder?.(order);
    // parent will handle closing/navigating; keep this drawer simple
  };

  return (
    <View style={[styles.container, { height: drawerHeight }]}>
      <VStack space="md">
        <Text style={styles.title}>{order?.fundName || 'Sell Fund'}</Text>
        <Divider />

        <Button onPress={handleCompleteOrder} disabled={loading}>
          <ButtonText>{loading ? 'Processing...' : 'Complete Order'}</ButtonText>
        </Button>
      </VStack>
    </View>
  );
};

export { OrderCardDetails };

const styles = StyleSheet.create({
  container: {
    paddingTop: 18,
    paddingBottom: 40,
    width: '100%',
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },
  label: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
  },
  sellButton: {
    marginTop: 16,
    backgroundColor: '#1DCB6C',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  sellButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
