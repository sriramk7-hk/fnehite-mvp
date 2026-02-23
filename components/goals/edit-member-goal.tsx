import { Surface } from "@/components/ui/surface";
import { View, Text, StyleSheet, Dimensions, Pressable } from "react-native";
import { LineChart } from "react-native-chart-kit";
import constants from "@/constants/constants"

const chartData = {
    labels: ["2020", "2021", "2022", "2023", "2024"],
    datasets: [
        {
            data: [200, 400, 300, 600, 900],
            color: () => "#2563eb", // Invested Amount (blue)
            strokeWidth: 2,
        },
        {
            data: [100, 300, 200, 700, 800],
            color: () => "#f43f5e", // Market Value (red)
            strokeWidth: 2,
        },
    ],
    legend: ["Invested Amount", "Market Value"],
};

const chartConfig = {
    backgroundGradientFrom: "#fff",
    backgroundGradientTo: "#fff",
    color: (opacity = 1) => `rgba(34, 34, 34, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(34, 34, 34, ${opacity})`,
    propsForDots: {
        r: "4",
        strokeWidth: "2",
        stroke: "#fff",
    },
    propsForBackgroundLines: {
        stroke: "#e5e7eb",
    },
};

const goal = {
    name: "College Fund",
    metric: 500,
    target: 100000,
    value: 400,
    completion: "Sept 2028",
    min: 100,
    max: 5000,
};

export function EditMemberGoal() {
    return (
        <Surface style={styles.card}>
            <Text style={styles.title}>{goal.name}</Text>
            <Text style={styles.subtitle}>What are you saving for</Text>
            <LineChart
                data={chartData}
                width={Dimensions.get("window").width - 48}
                height={180}
                chartConfig={chartConfig}
                bezier
                style={styles.chart}
                withShadow={false}
                withInnerLines={true}
                withOuterLines={false}
                fromZero
                segments={4}
            />
            <View style={styles.metricRow}>
                <Text style={styles.metricLabel}>Metric 1/3</Text>
                <Text style={styles.metricValue}>{constants.CURRENCY_SYMBOL}{goal.metric}</Text>
            </View>
            <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Target Amount</Text>
                <Text style={styles.infoValue}>{constants.CURRENCY_SYMBOL}{goal.target.toLocaleString()}</Text>
            </View>
            <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Current Value</Text>
                <Text style={styles.infoValue}>{constants.CURRENCY_SYMBOL}{goal.value.toLocaleString()}</Text>
            </View>
            <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Est. Completion</Text>
                <Text style={styles.infoValue}>{goal.completion}</Text>
            </View>
            <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Min</Text>
                <Text style={styles.infoValue}>{constants.CURRENCY_SYMBOL}{goal.min}</Text>
                <Text style={[styles.infoLabel, { marginLeft: 16 }]}>Max</Text>
                <Text style={styles.infoValue}>{constants.CURRENCY_SYMBOL}{goal.max.toLocaleString()}</Text>
            </View>
            <Pressable style={styles.button}>
                <Text style={styles.buttonText}>Top-Up Now</Text>
            </Pressable>
        </Surface>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 18,
        padding: 18,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#222',
        marginBottom: 2,
    },
    subtitle: {
        fontSize: 13,
        color: '#666',
        marginBottom: 8,
    },
    chart: {
        marginVertical: 8,
        borderRadius: 12,
    },
    metricRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 2,
    },
    metricLabel: {
        fontSize: 14,
        color: '#666',
        marginRight: 8,
    },
    metricValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#222',
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 4,
    },
    infoLabel: {
        fontSize: 14,
        color: '#666',
    },
    infoValue: {
        fontSize: 15,
        fontWeight: '600',
        color: '#222',
    },
    button: {
        marginTop: 18,
        backgroundColor: '#2563eb',
        borderRadius: 24,
        paddingVertical: 12,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: 'bold',
    },
});