

const TransformHoldingsDataForOrders = (holdingsData: any) => {
  console.log("HOLDING DATA ######", holdingsData)
  return holdingsData.map((holding: any, idx: number) => ({
    id: idx + 1,
    fundName: holding.fund || "Unknown Fund",
    logo: holding.logo,
    isin: holding.isin || "Unknown ISIN",
    investedAmount: holding.invested || 0,
    currentValue: holding.currentValue || 0,
    gainPercent: holding.percentageChange || 0,
    isLinkedToGoal: holding.isLinkedToGoal || false,
    goalName: holding.goalName || "",
    date: holding.lastUpdated || new Date().toISOString()
  }))
}


export { TransformHoldingsDataForOrders }