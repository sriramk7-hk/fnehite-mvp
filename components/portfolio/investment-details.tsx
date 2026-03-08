import React, { useState, useEffect } from 'react';
import { INVESTMENT_OPTIONS } from '@/constants/menu';
import SIPInvestment from "@/components/portfolio/sip-investment"
import LumpsumInvestment from "@/components/portfolio/lumpsum-investment"
import { useRouter } from "expo-router"

interface InvestmentDetailsProps {
  type: string;
}

const InvestmentDetails: React.FC<InvestmentDetailsProps> = ({ type }) => {

	const router = useRouter()

	const handleNavigateOrderConfirmation = () => {
		router.push("/(transaction)/confirm-transaction")
	}

	if (type === INVESTMENT_OPTIONS.SIP) {
		return (
			<SIPInvestment onProceed={() => handleNavigateOrderConfirmation()} />
		)
	} else if (type === INVESTMENT_OPTIONS.LUMPSUM) {
		return (
			<LumpsumInvestment onProceed={() => handleNavigateOrderConfirmation()} />
		)
	}
}

export { InvestmentDetails }