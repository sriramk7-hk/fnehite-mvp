import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Surface } from '@/components/ui/surface';
import { VStack } from '../ui/vstack';
import { HStack } from '../ui/hstack';
import { PieChart } from 'react-native-chart-kit';
import { ACCENT_GRADIENT } from '@/constants/theme';
import { Table, TableBody, TableHeader, TableRow, TableHead, TableData } from '@/components/ui/table';
import constants from "@/constants/constants"

const ALLOCATIONS = [
  { label: 'Apple', color: '#7dd3fc', shares: 5, value: 900, percent: 45, change: 12 },
  { label: 'VTI ETF', color: '#38bdf8', shares: null, value: 4200, percent: 15, change: 9 },
  { label: 'Other', color: '#a5b4fc', shares: null, value: 4000, percent: 40, change: 0 },
];

const RISK_LEVEL = 'Moderate';
const DIVERSIFICATION_SCORE = 82;

const table_header = "min-w-16 border-0 border-r border-solid border-outline-200"

export default function MemberFundAllocation() {
  const ScreenWidth = Dimensions.get("window").width
  const pieWidth = Math.round(ScreenWidth);
  // Prepare data for PieChart
  const pieData = ALLOCATIONS.map((item) => ({
    name: item.label,
    population: item.percent,
    color: item.color,
    legendFontColor: '#222',
    legendFontSize: 12,
  }));


  return (
    <Surface style={styles.card}>
      <Text style={styles.header}>Allocation</Text>
      <VStack className="items-center">
        {/* Pie Chart */}
        <PieChart
          data={pieData}
          width={pieWidth}
          height={150}
          chartConfig={{
            color: () => '#222',
            backgroundColor: '#fff',
            backgroundGradientFrom: '#fff',
            backgroundGradientTo: '#fff',
          }}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft={"15"}
          center={[10, 0]}
          absolute
          
        />
        {/* Allocation Table */}

        <Table className="w-full">
          <TableHeader>
            <TableRow>
              <TableHead className={table_header} style={styles.tableHeaderText}>ETRs</TableHead>
              <TableHead style={styles.tableHeaderText}>Shares</TableHead>
              <TableHead style={styles.tableHeaderText}>Value</TableHead>
              <TableHead style={styles.tableHeaderText}>%</TableHead>
            </TableRow>
            <TableBody>
              {ALLOCATIONS.map((item, idx) => (
                  <TableRow key={item.label}>
                    <TableData className={"text-md " + table_header} style={[{color: item.color, fontWeight: 'bold' }]}>
                      {item.label}
                    </TableData>
                    <TableData style={styles.assetCell}>{item.shares ?? '-'}</TableData>
                    <TableData style={styles.assetCell}>{constants.CURRENCY_SYMBOL}{item.value.toLocaleString()}</TableData>
                    <TableData style={[styles.assetCell, { color: '#22c55e', fontWeight: 'bold' }]}>+{item.change}%</TableData>
                  </TableRow>
                ))}
            </TableBody>
          </TableHeader>
        </Table>


      </VStack>
      {/* Risk and Diversification */}
      <HStack style={{ marginTop: 16, alignItems: 'center' }}>
        <Text style={styles.riskLabel}>Risk Level: <Text style={{ fontWeight: 'bold' }}>{RISK_LEVEL}</Text></Text>
        <View style={{ flex: 1 }} />
        <Text style={styles.divLabel}>Diversification Score: <Text style={{ fontWeight: 'bold' }}>{DIVERSIFICATION_SCORE}%</Text></Text>
      </HStack>
      {/* Diversification Bar */}
      <View style={styles.divBarBg}>
        <View style={[styles.divBarFill, { width: `${DIVERSIFICATION_SCORE}%` }]} />
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    padding: 14,
  },
  header: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#222',
    marginBottom: 2,
  },
  tableHeaderText: {
    flex: 1,
    fontWeight: '600',
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  assetLabel: {
    fontWeight: '600',
    fontSize: 14,
    color: '#222',
    flex: 1,
  },
  assetCell: {
    flex: 1,
    fontSize: 13,
    color: '#222',
    textAlign: 'center',
  },
  riskLabel: {
    fontSize: 13,
    color: '#666',
  },
  divLabel: {
    fontSize: 13,
    color: '#666',
  },
  divBarBg: {
    height: 8,
    backgroundColor: '#e0f2fe',
    borderRadius: 6,
    marginTop: 8,
    overflow: 'hidden',
  },
  divBarFill: {
    height: 8,
    backgroundColor: '#4ade80',
    borderRadius: 6,
  },
});