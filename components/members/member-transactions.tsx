import TouchableOpacityLink from "@/components/ui/touchableopacitylink";
import React, { useState } from "react";
import { View } from "react-native"
import { VStack } from "@/components/ui/vstack";
import { router } from "expo-router"

export function MemberTransactions() {

	const handleNavigateTransactions = () => {
		router.push("/(transaction)/list")
	}


	return (
		<View>
	      <VStack space="md">
	        <TouchableOpacityLink text="Transactions" onPress={() => handleNavigateTransactions()} />
	      </VStack>
	    </View>
	)
}

export default MemberTransactions;