import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text } from '@/components/ui/text';
import { Slider, SliderTrack, SliderFilledTrack, SliderThumb } from '@/components/ui/slider';
import { Input, InputField } from '@/components/ui/input';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import MenuSwitch from '@/components/ui/menu-switch';
import { Divider } from '@/components/ui/divider';
import { useFundStore } from '@/stores';
import { INVESTMENT_MENU } from '@/data/funds';
import { INVESTMENT_OPTIONS } from '@/constants/menu';

interface InvestmentCalculatorProps {
  onInvestmentTypeChange: (id: string) => void;
  initialMode?: string;
}

const InvestmentCalculator = ({ onInvestmentTypeChange, initialMode }: InvestmentCalculatorProps) => {
  const [mode, setMode] = useState(initialMode ?? INVESTMENT_OPTIONS.SIP);
  const [monthlyInvestment, setMonthlyInvestment] = useState(8000);
  const [lumpSumInvestment, setLumpSumInvestment] = useState(80000);
  const [annualReturn, setAnnualReturn] = useState(15);
  const [timePeriod, setTimePeriod] = useState(10);

  const fund = useFundStore((state) => state.currentFund)
  const nav = fund?.analytics?.nav || 1;

  const sip = fund?.sip || []
  const lumpsum = fund?.lumpsum || {}

  // SIP Calculation (units purchased each month)
  const sipTotalInvestment = monthlyInvestment * 12 * timePeriod;
  const sipUnits = monthlyInvestment / nav * 12 * timePeriod;
  // SIP maturity calculation (approximate, using compound interest on total investment)
  const sipMaturityAmount =
    monthlyInvestment *
    (((Math.pow(1 + annualReturn / 100 / 12, 12 * timePeriod) - 1) / (annualReturn / 100 / 12)) * (1 + annualReturn / 100 / 12));
  const sipTotalReturn = sipMaturityAmount - sipTotalInvestment;
  const sipWealthMultiplier = sipMaturityAmount / sipTotalInvestment;

  // LumpSum Calculation (units purchased at once)
  const lumpSumTotalInvestment = lumpSumInvestment;
  const lumpSumUnits = lumpSumInvestment / nav;
  const lumpSumMaturityAmount = lumpSumInvestment * Math.pow(1 + annualReturn / 100, timePeriod);
  const lumpSumTotalReturn = lumpSumMaturityAmount - lumpSumTotalInvestment;
  const lumpSumWealthMultiplier = lumpSumMaturityAmount / lumpSumTotalInvestment;

  useEffect(() => {
    handleInvestmentTypeChange(mode)
  }, [mode])

  const filtered_menu = () => {
    if (fund?.sip && fund?.lumpsum) {
      return INVESTMENT_MENU
    } else if (fund?.sip || !fund?.lumpsum) {
      return INVESTMENT_MENU.filter((val) => val.value === INVESTMENT_OPTIONS.SIP)
    } else if (!fund?.sip || fund?.lumpsum) {
      return INVESTMENT_MENU.filter((val) => val.value !== INVESTMENT_OPTIONS.SIP)
    }
  }

  const handleInvestmentTypeChange = (id: string) => {
    setMode(id)
    onInvestmentTypeChange(id)
  }

  return (
    <View style={styles.calculatorContainer}>
      <VStack space="xl">
        <MenuSwitch
          options={filtered_menu() || []}
          selectedValue={mode}
          onSelect={(id) => handleInvestmentTypeChange(id)}
        />
        {mode === INVESTMENT_OPTIONS.SIP ? (
          <VStack space="lg">
            {/* Monthly Investment */}
            <VStack space="md">
              <HStack space="md" style={styles.inputRow}>
                <Text style={styles.label}>Monthly Investment</Text>
                <Input style={styles.inputBox} size="md" variant="outline">
                  <InputField
                    keyboardType="numeric"
                    value={monthlyInvestment.toString()}
                    onChangeText={v => setMonthlyInvestment(Number(v.replace(/[^0-9]/g, '')))}
                    style={styles.inputField}
                  />
                </Input>
              </HStack>
              <Slider
                defaultValue={monthlyInvestment}
                value={monthlyInvestment}
                size="md"
                orientation="horizontal"
                isDisabled={false}
                isReversed={false}
                minValue={sip[0]?.amountMin ?? 100}
                maxValue={sip[0]?.amountMax ?? 10000}
                step={1000}
                onChange={setMonthlyInvestment}
                style={styles.slider}
              >
                <SliderTrack>
                  <SliderFilledTrack />
                </SliderTrack>
                <SliderThumb />
              </Slider>
            </VStack>
            {/* Expected Annual Return */}
            <VStack space="md">
              <HStack space="md" style={styles.inputRow}>
                <Text style={styles.label}>Expected Annual Return (%)</Text>
                <Input style={styles.inputBox} size="md" variant="outline">
                  <InputField
                    keyboardType="numeric"
                    value={annualReturn.toString() + "%"}
                    onChangeText={v => setAnnualReturn(Number(v.replace(/[^0-9]/g, '')))}
                    style={styles.inputField}
                  />
                </Input>
              </HStack>
              <Slider
                defaultValue={annualReturn}
                value={annualReturn}
                size="md"
                orientation="horizontal"
                isDisabled={false}
                isReversed={false}
                minValue={1}
                maxValue={25}
                step={1}
                onChange={setAnnualReturn}
                style={styles.slider}
              >
                <SliderTrack>
                  <SliderFilledTrack />
                </SliderTrack>
                <SliderThumb />
              </Slider>
            </VStack>
            {/* Time Period */}
            <VStack space="md">
              <HStack space="md" style={styles.inputRow}>
                <Text style={styles.label}>Time Period</Text>
                <Input style={styles.inputBox} size="md" variant="outline">
                  <InputField
                    keyboardType="numeric"
                    value={timePeriod.toString() + "Yr"}
                    onChangeText={v => setTimePeriod(Number(v.replace(/[^0-9]/g, '')))}
                    style={styles.inputField}
                  />
                </Input>
              </HStack>
              <Slider
                defaultValue={timePeriod}
                value={timePeriod}
                size="md"
                orientation="horizontal"
                isDisabled={false}
                isReversed={false}
                minValue={1}
                maxValue={30}
                step={1}
                onChange={setTimePeriod}
                style={styles.slider}
              >
                <SliderTrack>
                  <SliderFilledTrack />
                </SliderTrack>
                <SliderThumb />
              </Slider>
            </VStack>
            <Divider />
            <HStack space="md" style={styles.resultRow}>
              <Text style={styles.resultLabel}>Total Investment:</Text>
              <Text style={styles.resultValue}>₹ {sipTotalInvestment.toLocaleString()}</Text>
            </HStack>
            <HStack space="md" style={styles.resultRow}>
              <Text style={styles.resultLabel}>Total Return:</Text>
              <Text style={styles.resultValueGreen}>₹ {sipTotalReturn.toLocaleString()}</Text>
            </HStack>
            <HStack space="md" style={styles.resultRow}>
              <Text style={styles.resultLabel}>Maturity Amount:</Text>
              <Text style={styles.resultValueBlue}>₹ {sipMaturityAmount.toLocaleString()}</Text>
            </HStack>
            <HStack space="md" style={styles.resultRow}>
              <Text style={styles.resultLabel}>Wealth Multiplier:</Text>
              <Text style={styles.resultValue}>{sipWealthMultiplier.toFixed(2)}x</Text>
            </HStack>
            <View style={styles.powerBoxLight}>
              <Text style={styles.powerText}>
                <Text className="font-bold">Power of SIP:</Text> Your monthly investment of ₹{monthlyInvestment.toLocaleString()} over {timePeriod} years at {annualReturn}% expected returns will grow to ₹{sipMaturityAmount.toLocaleString()}.
              </Text>
            </View>
          </VStack>
        ) : (
          <VStack space="lg">
            {/* Lump Sum Investment */}
            <VStack space="md">
              <HStack space="md" style={styles.inputRow}>
                <Text style={styles.label}>Lump Sum Investment</Text>
                <Input style={styles.inputBox} size="md" variant="outline">
                  <InputField
                    keyboardType="numeric"
                    value={lumpSumInvestment.toString()}
                    onChangeText={v => setLumpSumInvestment(Number(v.replace(/[^0-9]/g, '')))}
                    style={styles.inputField}
                  />
                </Input>
              </HStack>
              <Slider
                defaultValue={lumpSumInvestment}
                value={lumpSumInvestment}
                size="md"
                orientation="horizontal"
                isDisabled={false}
                isReversed={false}
                minValue={lumpsum.amountMin || 100}
                maxValue={lumpsum.amountMax || 10000}
                step={1000}
                onChange={setLumpSumInvestment}
                style={styles.slider}
              >
                <SliderTrack>
                  <SliderFilledTrack />
                </SliderTrack>
                <SliderThumb />
              </Slider>
            </VStack>
            {/* Expected Annual Return */}
            <VStack space="md">
              <HStack space="md" style={styles.inputRow}>
                <Text style={styles.label}>Expected Annual Return (%)</Text>
                <Input style={styles.inputBox} size="md" variant="outline">
                  <InputField
                    keyboardType="numeric"
                    value={annualReturn.toString() + "%"}
                    onChangeText={v => setAnnualReturn(Number(v.replace(/[^0-9]/g, '')))}
                    style={styles.inputField}
                  />
                </Input>
              </HStack>
              <Slider
                defaultValue={annualReturn}
                value={annualReturn}
                size="md"
                orientation="horizontal"
                isDisabled={false}
                isReversed={false}
                minValue={1}
                maxValue={25}
                step={1}
                onChange={setAnnualReturn}
                style={styles.slider}
              >
                <SliderTrack>
                  <SliderFilledTrack />
                </SliderTrack>
                <SliderThumb />
              </Slider>
            </VStack>
            {/* Time Period */}
            <VStack space="md">
              <HStack space="md" style={styles.inputRow}>
                <Text style={styles.label}>Time Period</Text>
                <Input style={styles.inputBox} size="md" variant="outline">
                  <InputField
                    keyboardType="numeric"
                    value={timePeriod.toString() + "Yr"}
                    onChangeText={v => setTimePeriod(Number(v.replace(/[^0-9]/g, '')))}
                    style={styles.inputField}
                  />
                </Input>
              </HStack>
              <Slider
                defaultValue={timePeriod}
                value={timePeriod}
                size="md"
                orientation="horizontal"
                isDisabled={false}
                isReversed={false}
                minValue={1}
                maxValue={30}
                step={1}
                onChange={setTimePeriod}
                style={styles.slider}
              >
                <SliderTrack>
                  <SliderFilledTrack />
                </SliderTrack>
                <SliderThumb />
              </Slider>
            </VStack>
            <Divider />
            <HStack space="md" style={styles.resultRow}>
              <Text style={styles.resultLabel}>Total Investment:</Text>
              <Text style={styles.resultValue}>₹ {lumpSumTotalInvestment.toLocaleString()}</Text>
            </HStack>
            <HStack space="md" style={styles.resultRow}>
              <Text style={styles.resultLabel}>Total Return:</Text>
              <Text style={styles.resultValueGreen}>₹ {lumpSumTotalReturn.toLocaleString()}</Text>
            </HStack>
            <HStack space="md" style={styles.resultRow}>
              <Text style={styles.resultLabel}>Maturity Amount:</Text>
              <Text style={styles.resultValueBlue}>₹ {lumpSumMaturityAmount.toLocaleString()}</Text>
            </HStack>
            <HStack space="md" style={styles.resultRow}>
              <Text style={styles.resultLabel}>Wealth Multiplier:</Text>
              <Text style={styles.resultValue}>{lumpSumWealthMultiplier.toFixed(2)}x</Text>
            </HStack>
            <View style={styles.powerBoxLight}>
              <Text style={styles.powerText}>
                <Text className="font-bold">Power of Investment:</Text> Your lump sum of ₹{lumpSumInvestment.toLocaleString()} will grow to ₹{lumpSumMaturityAmount.toLocaleString()} in {timePeriod} years at {annualReturn}% annual returns.
              </Text>
            </View>
          </VStack>
        )}
      </VStack>
    </View>
  );
};

export default InvestmentCalculator;

const styles = StyleSheet.create({
  calculatorContainer: {
    padding: 4,
  },
  // ...existing code...
  inputRow: {
    alignItems: 'center',
    justifyContent: "space-between",
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 4,
  },
  label: {
    fontWeight: '600',
    fontSize: 13,
    color: '#222',
    minWidth: 120,
  },
  slider: {
    flex: 1,
  },
  inputBox: {
    width: 100,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
    marginLeft: 8,
  },
  inputField: {
    fontSize: 14,
    fontWeight: 900,
    color: '#222',
    paddingVertical: 4,
    paddingHorizontal: 8,
    backgroundColor: '#f5f5f5',
    textAlign: "right"
  },
  resultRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  resultLabel: {
    fontWeight: '600',
    color: '#222',
    fontSize: 13,
  },
  resultValue: {
    fontWeight: '700',
    color: '#222',
    fontSize: 15,
  },
  resultValueGreen: {
    fontWeight: '700',
    color: '#1DCB6C',
    fontSize: 15,
  },
  resultValueBlue: {
    fontWeight: '700',
    color: '#0099FF',
    fontSize: 15,
  },
  powerBoxLight: {
    padding: 8,
    backgroundColor: '#F8F9FB',
    borderRadius: 8,
  },
  powerText: {
    color: '#222',
    fontSize: 12,
  }
});
