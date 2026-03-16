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
  onClose: () => void;
  onSell?: (order: any, amount: number) => void;
};

const drawerHeight = Dimensions.get('window').height - 300;

const SellFundDrawer: React.FC<Props> = ({ order, onClose, onSell }) => {
  const [amount, setAmount] = useState<string>('');

  const handleSell = () => {
    const value = parseFloat(amount as any) || 0;
    if (value <= 0) return;

    // Delegate actual API/mutation to parent via onSell
    onSell?.(order, value);
    // parent will handle closing/navigating; keep this drawer simple
  };

  return (
    <View style={[styles.container, { height: drawerHeight }]}>
      <VStack space="md">
        <Text style={styles.title}>{order?.fundName || 'Sell Fund'}</Text>
        <Divider />

        <VStack>
          <Text style={styles.label}>Amount to sell</Text>
          <Input>
            <InputField
              keyboardType="numeric"
              placeholder={`Enter amount (${constants.CURRENCY_SYMBOL})`}
              value={amount}
              onChangeText={(v) => setAmount(v.replace(/[₹,\s]/g, ''))}
            />
          </Input>
        </VStack>

        <Button onPress={handleSell}>
          <ButtonText>Sell</ButtonText>
        </Button>
      </VStack>
    </View>
  );
};

export { SellFundDrawer };

const styles = StyleSheet.create({
  container: {
    paddingTop: 18,
    paddingBottom: 40,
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
