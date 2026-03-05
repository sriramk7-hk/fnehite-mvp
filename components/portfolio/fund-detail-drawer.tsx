import React from 'react';
import { View, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { Text } from '@/components/ui/text';
import { Image as UIImage } from '@/components/ui/image';
import { LineChart } from 'react-native-chart-kit';
import { VStack } from '@/components/ui/vstack';

interface FundDetailDrawerProps {
  fund: {
    code: string;
    name: string;
    price: string;
    change: string;
    changeValue: number;
    trendData: number[];
    // Add more fields as needed for details
  };
  onClose: () => void;
}

const chartWidth = Dimensions.get('window').width - 48;
const drawerHeight = Dimensions.get('window').height - 32;
const chartHeight = 180;

const FundDetailDrawer: React.FC<FundDetailDrawerProps> = ({ fund }) => {
  return (
    <View style={[styles.container, { maxHeight: drawerHeight }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <VStack>
          <View style={styles.header}>
            <UIImage source={require('../../assets/images/react-logo.png')} style={styles.logo} resizeMode="contain" />
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.title}>{fund.name}</Text>
              <Text style={styles.code}>{fund.code}</Text>
            </View>
          </View>
          <Text style={styles.price}>{fund.price}</Text>
          <Text style={[styles.change, { color: fund.changeValue >= 0 ? '#1DCB6C' : '#F75555' }]}> 
            {fund.changeValue >= 0 ? '▲' : '▼'}{fund.change}
          </Text>
          <LineChart
            data={{
              labels: [],
              datasets: [{ data: fund.trendData }],
            }}
            width={chartWidth}
            height={chartHeight}
            withDots={false}
            withShadow={false}
            withInnerLines={false}
            withOuterLines={false}
            withVerticalLabels={false}
            withHorizontalLabels={false}
            chartConfig={{
              backgroundGradientFrom: '#fff',
              backgroundGradientTo: '#fff',
              color: () => (fund.changeValue >= 0 ? '#1DCB6C' : '#F75555'),
              strokeWidth: 2,
            }}
            style={{ marginVertical: 16, borderRadius: 12 }}
            bezier
          />
          
        </VStack>
      </ScrollView>
      {/* Add more details here as needed, e.g. holdings, management, etc. */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 18,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F8F9FB',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  code: {
    fontSize: 14,
    color: '#888',
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 8,
  },
  change: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 2,
    marginBottom: 8,
  },
});

export default FundDetailDrawer;
