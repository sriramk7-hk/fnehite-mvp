import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, ScrollView, Pressable } from 'react-native';
import { Text } from '@/components/ui/text';
import { Image as UIImage } from '@/components/ui/image';
import { LineChart } from 'react-native-chart-kit';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Divider } from '@/components/ui/divider';
import { Center } from '@/components/ui/center';
import { Badge, BadgeText } from '@/components/ui/badge';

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

const GRAPH_TIME_LINE = [
  { name: "5Y", id: "5_year" },
  { name: "1Y", id: "1_year" }, 
  { name: "6M", id: "6_month" },
  { name: "1M", id: "1_month" },
  { name: "1W", id: "1_week" },
  { name: "Today", id: "today" }
]

const FundDetailDrawer: React.FC<FundDetailDrawerProps> = ({ fund }) => {
  const [selectedGraphTimeLine, setSelectedGraphTimeLine] = useState<any | null>("today")

  const handlePressTimeTime = (timeline) => {
    setSelectedGraphTimeLine(timeline)
  }

  return (
    <View style={[styles.container, { maxHeight: drawerHeight }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <VStack space="xl">
          <HStack space="md">
            <UIImage source={require('../../assets/images/react-logo.png')} style={styles.logo} resizeMode="contain" />
            <VStack space="sm">
              <Text style={styles.title}>{fund.name}</Text>
              <HStack space="md">
                <Badge size="md" variant="solid" className="rounded border">
                  <BadgeText>Equity</BadgeText>
                </Badge>
                <Badge size="md" variant="solid" className="rounded border">
                  <BadgeText>Very High Rish</BadgeText>
                </Badge>
              </HStack>
            </VStack>
          </HStack>
          <HStack space="xl">
            <VStack>
              <Text style={styles.statInfo1}>{fund.price}</Text>
              <Text style={[styles.statInfo2, { color: fund.changeValue >= 0 ? '#1DCB6C' : '#F75555' }]}> 
                {fund.changeValue >= 0 ? '▲' : '▼'}{fund.change}
              </Text>
            </VStack>
            <Divider orientation="vertical" />
            <VStack>
              <Text style={styles.statInfo1}>4046</Text>
              <Text style={[styles.statInfo2]}>Fund Size</Text>
            </VStack>
            <Divider orientation="vertical" />
            <VStack>
              <Text style={styles.statInfo1}>1000</Text>
              <Text style={[styles.statInfo2]}>Min. SIP</Text>
            </VStack>
          </HStack>
          <VStack space="lg">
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
            <HStack space="xl" className="items-center justify-center">
              {
                GRAPH_TIME_LINE.map((val, ind) => {
                  return (
                    <Pressable key={ind} onPress={() => handlePressTimeTime(val.id)}>
                      <Center style={[styles.graphTimeLineStyle, { borderColor: selectedGraphTimeLine === val.id ? "#1DCB6C" : "#999da0" }]}>
                        <Text>{val.name}</Text>
                      </Center>
                    </Pressable>
                  )
                })
              }
            </HStack>
          </VStack>
          <Divider />

          <VStack>
          </VStack>
        </VStack>
      </ScrollView>
      {/* Add more details here as needed, e.g. holdings, management, etc. */}
    </View>
  );
};

export default FundDetailDrawer;

const styles = StyleSheet.create({
  container: {
    paddingTop: 18,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  graphTimeLineStyle: {
    padding: 7,
    borderRadius: 6,
    borderWidth: 2
  },
  logo: {
    width: 52,
    height: 52,
    borderRadius: 24,
    backgroundColor: '#F8F9FB',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  statInfo1: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  statInfo2: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999da0'
  },
});
