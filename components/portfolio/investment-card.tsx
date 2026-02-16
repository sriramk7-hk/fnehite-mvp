import { View, StyleSheet, Dimensions } from "react-native";
import { Text } from "../ui/text";
import { MaterialIcons } from "@expo/vector-icons";
import { PieChart } from "react-native-chart-kit";
import { Surface } from "../ui/surface";
import { THEME_COLORS_2 } from "@/constants/theme";
import { ThemedText } from "../themed-text";
import { VStack } from "../ui/vstack";
import { HStack } from "../ui/hstack";

const chartColors = [
    "#17C3B2", // Municipal bonds
    "#4A6572", // Large company stocks
    "#FFD6A5", // International stocks
    "#E2C2FF", // Emerging markets stocks
    "#F0F4EF", // Small company stocks
];

export function InvestmentCard({ item, cardWidth, cardHeight }: { item: any, cardWidth?: number, cardHeight?: number }) {
    const ScreenWidth = Dimensions.get("window").width
    const containerWidth = cardWidth ?? ScreenWidth - 32;
    const containerHeight = cardHeight ?? Math.round(Dimensions.get("window").height * 0.8);
    const pieWidth = Math.round(ScreenWidth);

    const chartData = [
        {
            name: "Municipal bonds",
            population: item.municipalBonds || 10,
            color: chartColors[0],
            legendFontColor: "#333",
            legendFontSize: 12,
        },
        {
            name: "Large company stocks",
            population: item.largeCompanyStocks || 25,
            color: chartColors[1],
            legendFontColor: "#333",
            legendFontSize: 12,
        },
        {
            name: "International stocks",
            population: item.internationalStocks || 15,
            color: chartColors[2],
            legendFontColor: "#333",
            legendFontSize: 12,
        },
        {
            name: "Emerging markets stocks",
            population: item.emergingMarketsStocks || 5,
            color: chartColors[3],
            legendFontColor: "#333",
            legendFontSize: 12,
        },
        {
            name: "Small company stocks",
            population: item.smallCompanyStocks || 5,
            color: chartColors[4],
            legendFontColor: "#333",
            legendFontSize: 12,
        },
    ];

    return (
        <Surface style={{ padding: 16, width: containerWidth, height: containerHeight, borderRadius: 16, overflow: 'hidden' }}>
            <VStack space={"sm"}>
                <HStack className="justify-between">
                    <ThemedText type="subtitle">{item.header || 'Balanced'}</ThemedText>
                    <MaterialIcons name="info-outline" size={20} color={THEME_COLORS_2.a} />
                </HStack>
                <VStack style={styles.subtitleContainer}>
                    <Text style={styles.subtitle}>{item.description || 'Recommended for your child'}</Text>
                </VStack>
            </VStack>
            <View style={{ alignItems: 'center', marginVertical: 8 }}>
                <PieChart
                    data={chartData}
                    width={pieWidth}
                    height={Math.round(containerHeight * 0.46)}
                    chartConfig={{
                        color: () => "#333",
                    }}
                    accessor={"population"}
                    backgroundColor={"transparent"}
                    paddingLeft={"100"}
                    hasLegend={false}
                />
            </View>
            <View style={styles.legendContainer}>
                {chartData.map((d, idx) => (
                    <View key={d.name} style={styles.legendRow}>
                        <View style={[styles.dot, { backgroundColor: d.color }]} />
                        <Text style={styles.legendText}>{d.name}</Text>
                        <Text style={styles.percentText}>{d.population}%</Text>
                    </View>
                ))}
            </View>
        </Surface>
    );
}

const styles = StyleSheet.create({
    subtitleContainer: {
        alignSelf: "flex-start",
        backgroundColor: THEME_COLORS_2.b,
        borderRadius: 12,
        paddingHorizontal: 10,
        paddingVertical: 4,
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 13,
        color: "#17C3B2",
    },
    legendContainer: {
        marginTop: 8,
        paddingHorizontal: 6,
    },
    legendRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
    },
    dot: {
        width: 14,
        height: 14,
        borderRadius: 7,
        marginRight: 10,
    },
    legendText: {
        flex: 1,
        fontSize: 15,
        color: "#333",
    },
    percentText: {
        fontSize: 15,
        color: "#888",
        marginRight: 6,
    },
});