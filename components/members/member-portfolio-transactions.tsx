import { useState } from "react";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Pressable } from "@/components/ui/pressable";
import { Surface } from "@/components/ui/surface";
import { VStack } from "../ui/vstack";
import PortfolioFundsList from "./portfolio-funds-list";

const MOCK_FUNDS = [
    { id: "1", name: "Alpha Fund", symbol: "ALP", change: "+2.5%" },
    { id: "2", name: "Beta Fund", symbol: "BET", change: "-1.2%" },
    { id: "3", name: "Gamma Fund", symbol: "GAM", change: "+0.8%" },
    { id: "4", name: "Delta Fund", symbol: "DEL", change: "+3.1%" },
    { id: "5", name: "Epsilon Fund", symbol: "EPS", change: "-0.5%" },
    { id: "6", name: "Zeta Fund", symbol: "ZET", change: "+1.7%" },
    { id: "7", name: "Eta Fund", symbol: "ETA", change: "-2.3%" },
    { id: "8", name: "Theta Fund", symbol: "THA", change: "+0.4%" },
    { id: "9", name: "Iota Fund", symbol: "IOT", change: "+2.0%" },
    { id: "10", name: "Kappa Fund", symbol: "KAP", change: "-1.0%" },
];
const TABS = ["Portfolio", "Transactions"]

export default function MemberPortfolioTransactions() {
    const [activeTab, setActiveTab] = useState(TABS[0]);


    const handleTabPress = (tab: string) => {
        setActiveTab(tab);
    };

    return (
        
        <Surface className="p-1 w-full">
            <VStack space="lg">
                <HStack className="p-2">
                    {TABS.map((tab) => (
                    <Pressable
                        key={tab}
                        onPress={() => handleTabPress(tab as "Portfolio" | "Transactions")}
                        className={`flex-1 py-2 rounded-lg items-center ${
                        activeTab === tab
                            ? "bg-primary-500 dark:bg-primary-700"
                            : "bg-transparent"
                        }`}
                    >
                        <Text className={`font-semibold ${ activeTab === tab ? "text-white  dark:text-gray-600"
                        : "text-gray-600 dark:text-gray-300"}`}>{tab}</Text>
                    </Pressable>
                    ))}
                </HStack>

                {
                    activeTab === "Portfolio" ? (
                        <PortfolioFundsList funds={MOCK_FUNDS} />
                    ) : (
                        <Text className="text-center p-4 text-gray-500 dark:text-gray-400">No transactions available.</Text>
                    )
                }
            </VStack>
        </Surface>
    )
}