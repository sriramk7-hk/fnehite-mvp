import TouchableOpacityLink from "@/components/ui/touchableopacitylink";
import React, { useState } from "react";
import { View } from "react-native"
import { Surface } from "../ui/surface";
import SelectableHorizontalList from "../ui/SelectableHorizontalList";
import { VStack } from "../ui/vstack";
import { Button, ButtonText } from "../ui/button";

const INVESTING_LIST = [
  {name: "10$", id: "10"}, {name: "20$", id: "20"}, {name: "30$", id: "30"}
]

const TIME_INTERVAL_LIST = [
  {name: "Year", id: "year"}, {name: "Month", id: "month"}, {name: "Week", id: "week"}
]

export default function RecurringDepositSetup() {
  const [addRecurringDeposit, setAddRecurringDeposit] = useState(false)
  const [investingAmount, setInvestingAmount] = useState("")
  const [timeInterval, setInvestingTimeInterval] = useState("")

  return (
    <View>
      <VStack space="md">
        <TouchableOpacityLink text="Setup Recurring Deposit" onPress={() => setAddRecurringDeposit(!addRecurringDeposit)} />
        {
          addRecurringDeposit ?
            <Surface className="p-5">
              <VStack space="xl">
                <SelectableHorizontalList selected={investingAmount} header="Investing" list={INVESTING_LIST} onSelect={(data: any) => setInvestingAmount(data)}  />
                <SelectableHorizontalList selected={timeInterval} header="Every" list={TIME_INTERVAL_LIST} onSelect={(data: any) => setInvestingTimeInterval(data)}  />
                <Button variant="themed">
                  <ButtonText variant="themed">Link Funding Source</ButtonText>
                </Button>
              </VStack>
            </Surface>
          : null
        }  
      </VStack> 
    </View>
  );
}