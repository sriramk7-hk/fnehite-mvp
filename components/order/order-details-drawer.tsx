import React from 'react';
import { View, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { Divider } from '@/components/ui/divider';
import { Button, ButtonText } from '@/components/ui/button';
import { THEME_COLORS, borderColor, backgroundActiveColorTouchableOpacity } from '@/constants/theme';
import { HStack } from '@/components/ui/hstack';

type Props = {
  order: any;
  loading?: boolean;
  onClose: () => void;
  onCompleteOrder?: (order: any) => void;
  onCompletePayment?: (order: any) => void;
};

const drawerHeight = Dimensions.get('window').height - 300;

const OrderCardDetails: React.FC<Props> = ({ order, onClose, onCompleteOrder, loading, onCompletePayment }) => {

  const isBundleOrder = order?.isBundleOrder;

  const handleCompleteOrder = () => {
    onCompleteOrder?.(order);
  };

  const handleCompletePayment = () => {
    onCompletePayment?.(order)
  }

  return (
    <View style={[styles.container, { height: drawerHeight }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <VStack space="lg" style={styles.contentWrapper}>
          <VStack space="xs">
            <Text style={styles.title}>{order?.fundName || 'Order Details'}</Text>
            {/* <Text style={styles.subtitle}>{ }</Text> */}
          </VStack>

          <Divider />

          <VStack space="sm">
            <HStack style={styles.amountContainer}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalAmount}>₹{order?.amount?.toLocaleString()}</Text>
            </HStack>

            {isBundleOrder && (
              <VStack space="xs" style={{ marginTop: 10 }}>
                <Text style={styles.sectionTitle}>Bundle Composition</Text>
                {order?.orders?.map((fund: any, index: number) => (
                  <View key={index} style={styles.fundItem}>
                    <VStack style={{ flex: 1 }}>
                      <Text numberOfLines={1} style={styles.fundName}>{fund.fundName}</Text>
                      <Text style={styles.fundStatus}>{fund.status}</Text>
                    </VStack>
                    <Text style={styles.fundAmount}>₹{fund.amount?.toLocaleString()}</Text>
                  </View>
                ))}
              </VStack>
            )}
          </VStack>
          {
            order.isPaymentPending && (
              <Button onPress={handleCompletePayment} disabled={loading} style={styles.completeButton}>
                <ButtonText style={styles.buttonText}>
                  {loading ? 'Processing...' : 'Complete Payment'}
                </ButtonText>
              </Button>
            )
          }
          {
            !order?.isSIPPlanOrder && (
              <Button onPress={handleCompleteOrder} disabled={loading} style={styles.completeButton}>
                <ButtonText style={styles.buttonText}>
                  {loading ? 'Processing...' : 'Complete Order'}
                </ButtonText>
              </Button>
            )
          }
        </VStack>
      </ScrollView>
    </View>
  );
};

export { OrderCardDetails };

const styles = StyleSheet.create({
  container: {
    paddingTop: 18,
    width: '100%',
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  contentWrapper: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: 12,
    color: '#888',
    fontFamily: 'monospace',
  },
  amountContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  totalLabel: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '600',
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: '800',
    color: THEME_COLORS[500],
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#9ca3af',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
    marginLeft: 4,
  },
  fundItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    backgroundColor: backgroundActiveColorTouchableOpacity,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: borderColor,
    marginBottom: 10,
  },
  fundName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 2,
  },
  fundStatus: {
    fontSize: 11,
    color: '#6b7280',
    fontWeight: '600',
  },
  fundAmount: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
  },
  completeButton: {
    backgroundColor: THEME_COLORS[500],
    height: 56,
    borderRadius: 18,
    shadowColor: THEME_COLORS[500],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    marginTop: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#fff',
  }
});
