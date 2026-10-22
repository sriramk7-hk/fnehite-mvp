import React, { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text } from '@/components/ui/text';
import { LineChart } from 'react-native-chart-kit';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Divider } from '@/components/ui/divider';
import { Center } from '@/components/ui/center';
import constants from '@/constants/constants'
import { MUTUAL_FUNDS_ANALYTICS_TIMELINE, type MutualFundsAnalyticsTimelineValue } from '@/enums/funds';
import { useFundStore } from '@/stores';
import InvestmentCalculator from './investment-calculator';
import { useRouter } from "expo-router"
import { IndividualFundHeader } from "@/components/portfolio/individual-fund-header"
import { formatWithCommas } from '@/utils/util';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

const chartHeight = 180;

const GRAPH_TIME_LINE = [
  { name: "5Y", id: MUTUAL_FUNDS_ANALYTICS_TIMELINE.FIVE_YEAR },
  { name: "1Y", id: MUTUAL_FUNDS_ANALYTICS_TIMELINE.ONE_YEAR },
  { name: "6M", id: MUTUAL_FUNDS_ANALYTICS_TIMELINE.SIX_MONTH },
  { name: "1M", id: MUTUAL_FUNDS_ANALYTICS_TIMELINE.ONE_MONTH },
  { name: "1W", id: MUTUAL_FUNDS_ANALYTICS_TIMELINE.ONE_WEEK },
]

const FundDetailDrawer = ({ onFundClose }: { onFundClose: () => void }) => {
  const router = useRouter()
  const [chartWidth, setChartWidth] = useState(0);
  const [selectedInvestmentType, setSelectedInvestmentType] = useState<string>()
  const [selectedGraphTimeLine, setSelectedGraphTimeLine] = useState<MutualFundsAnalyticsTimelineValue>(MUTUAL_FUNDS_ANALYTICS_TIMELINE.ONE_WEEK)
  const theme = useFinhiteTheme();

  const handlePressTimeTime = (timeline: MutualFundsAnalyticsTimelineValue) => {
    setSelectedGraphTimeLine(timeline)
  }

  const handleNavigateInvestmentDetails = () => {
    onFundClose()
    router.push({ pathname: "/(investment)/investment-details", params: { investmentType: selectedInvestmentType } })
  }

  const fund = useFundStore((state) => state.currentFund)
  if (!fund) return null;
  const changeValue = fund.analytics?.changeValue ?? 0;

  const chartLabel = fund.analytics?.charts?.[selectedGraphTimeLine]?.map((val) => val.label) || []
  const chartData = fund.analytics?.charts?.[selectedGraphTimeLine]?.map((val) => val.value) || []

  return (
    <View style={styles.container} onLayout={(event) => setChartWidth(event.nativeEvent.layout.width)}>
      <View style={styles.scrollContent}>
        <VStack space="xl">
          <IndividualFundHeader fund={{ ...fund, amcLogo: fund.amcLogo || '' }} />
          <HStack space="xl">
            <VStack>
              <Text style={styles.statInfo1}>{fund.analytics?.nav}</Text>
              <Text style={[styles.statInfo2, { color: changeValue >= 0 ? '#1DCB6C' : '#F75555' }]}>
                {changeValue >= 0 ? '▲' : '▼'}{fund.analytics?.changePercent}%
              </Text>
            </VStack>
            {
              fund.sip ?
                <>
                  <Divider orientation="vertical" />
                  <VStack>
                    <Text style={styles.statInfo1}>{constants.CURRENCY_SYMBOL}{formatWithCommas(fund.sip[0]?.amountMin ?? 0)}</Text>
                    <Text style={[styles.statInfo2]}>Min. SIP</Text>
                  </VStack>
                </>
                : null
            }
            <Divider orientation="vertical" />
            <VStack>
              <Text style={styles.statInfo1}>{constants.CURRENCY_SYMBOL}{formatWithCommas(fund.aum ?? 0)}</Text>
              <Text style={[styles.statInfo2]}>Fund Size</Text>
            </VStack>
          </HStack>
          <VStack space="sm">
            {chartWidth > 0 && <LineChart
              data={{
                labels: chartLabel,
                datasets: [{ data: chartData, color: () => (changeValue >= 0 ? '#1DCB6C' : '#F75555'), strokeWidth: 2, }],
                legend: ["Net Asset Value"],
              }}
              width={chartWidth}
              height={chartHeight}
              withDots={false}
              withShadow={false}
              withInnerLines={false}
              withOuterLines={false}
              withVerticalLabels={false}
              withHorizontalLabels={true}
              chartConfig={{
                backgroundGradientFrom: '#fff',
                backgroundGradientTo: '#fff',
                color: () => (changeValue >= 0 ? '#1DCB6C' : '#F75555'),
                labelColor: (opacity = 1) => `rgba(34, 34, 34, ${opacity})`,
              }}
              style={{ marginVertical: 16, borderRadius: 12 }}
              bezier
            />}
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
          {/* Investment Calculator for SIP & LumpSum */}
          {
            fund.sip || fund.lumpsum ?
              <VStack>
                <InvestmentCalculator onInvestmentTypeChange={setSelectedInvestmentType} />
                <Pressable style={[styles.investButton, { backgroundColor: theme.primary }]} onPress={handleNavigateInvestmentDetails}>
                  <Text style={styles.investButtonText}>Invest Now</Text>
                </Pressable>
              </VStack>
              : null
          }
        </VStack>
      </View>
      {/* Add more details here as needed, e.g. holdings, management, etc. */}
    </View>
  );
};

export default FundDetailDrawer;

const styles = StyleSheet.create({
  container: {
    width: '100%',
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
  statInfo1: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#222',
    textAlign: "center",
  },
  statInfo2: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999da0',
    textAlign: "center"
  },
  investButton: {
    marginTop: 16,
    backgroundColor: '#222',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  investButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
