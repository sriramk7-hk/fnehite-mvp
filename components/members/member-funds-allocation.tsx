import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Surface } from '@/components/ui/surface';
import { VStack } from '../ui/vstack';
import { HStack } from '../ui/hstack';
import { PieChart } from 'react-native-chart-kit';
import { ACCENT_COLORS, ACCENT_GRADIENT } from '@/constants/theme';
import { Table, TableBody, TableHeader, TableRow, TableHead, TableData } from '@/components/ui/table';
import constants from "@/constants/constants"

const ALLOCATION_GRAPH_COLORS = ["#7dd3fc", "#7df3fc", "#a5b4fc"]

const RISK_LEVEL = 'Moderate';
const DIVERSIFICATION_SCORE = 82;

const table_header = "min-w-[50%] border-0 border-r border-solid border-outline-200"

export default function MemberFundAllocation({ allocations = [], isLoading = false }: { allocations?: any, isLoading?: boolean }) {
  const ScreenWidth = Dimensions.get("window").width
  const pieWidth = Math.round(ScreenWidth);

  function getColorsBasedIndex(index: number) {
    return ALLOCATION_GRAPH_COLORS[index] || ACCENT_COLORS.finhite_blue;
  }
  // Prepare data for PieChart
  const pieData = allocations.map((item: any, ind: number) => ({
    name: item.isin,
    population: item.allocationPercentage,
    color: getColorsBasedIndex(ind),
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
          paddingLeft={"0"}
          center={[10, 0]}
          absolute
          
        />
        {/* Allocation Table */}

        <Table className="w-full">
          <TableHeader>
            <TableRow>
              <TableHead className={table_header} style={styles.tableHeaderText}>Fund</TableHead>
              <TableHead style={styles.tableHeaderText}>Invt.</TableHead>
              <TableHead style={styles.tableHeaderText}>%</TableHead>
            </TableRow>
            <TableBody>
              {allocations.map((item: any, idx: number) => {
                let isChangePositive = item.percentageChange >= 0

                return (
                  <TableRow key={idx}>
                    <TableData className={"text-sm " + table_header} style={[{color: getColorsBasedIndex(idx), fontWeight: 'bold' }]}>
                      {item.fund}
                    </TableData>
                    <TableData style={styles.assetCell}>{item.invested ?? '-'}</TableData>
                    <TableData style={[styles.assetCell, { color: isChangePositive ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red, fontWeight: 'bold' }]}>{item.percentageChange}%</TableData>
                  </TableRow>
                )
              })}
            </TableBody>
          </TableHeader>
        </Table>


      </VStack>

      {/* <HStack style={{ marginTop: 16, alignItems: 'center' }}>
        <Text style={styles.riskLabel}>Risk Level: <Text style={{ fontWeight: 'bold' }}>{RISK_LEVEL}</Text></Text>
        <View style={{ flex: 1 }} />
        <Text style={styles.divLabel}>Diversification Score: <Text style={{ fontWeight: 'bold' }}>{DIVERSIFICATION_SCORE}%</Text></Text>
      </HStack>
      <View style={styles.divBarBg}>
        <View style={[styles.divBarFill, { width: `${DIVERSIFICATION_SCORE}%` }]} />
      </View> */}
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