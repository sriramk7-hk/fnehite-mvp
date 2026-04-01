import React from 'react';
import { View, ScrollView, StyleSheet, Pressable, Dimensions } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text } from '@/components/ui/text';
import { Surface } from '../ui/surface';
import { useQuery } from '@tanstack/react-query';
import { getBundledFunds, fundKeys } from '@/api/fund';
import { FormSkeleton } from '@/components/ui/loader-skeleton';
import { LinearGradient } from 'expo-linear-gradient';
import { PieChart } from 'react-native-chart-kit';
import { ACCENT_GRADIENT, ACCENT_COLORS, THEME_COLORS } from '@/constants/theme';
import { VStack } from '../ui/vstack';

const { width } = Dimensions.get('window');

const PIE_COLORS = [
  THEME_COLORS[500],
  ACCENT_COLORS.finhite_blue,
  ACCENT_COLORS.finhite_green,
  '#f59e0b',
  '#8b5cf6',
  '#ec4899'
];

export default function PremadePortfolioCard() {
  const router = useRouter();

  const { data, isLoading } = useQuery({
    queryKey: fundKeys.bundle,
    queryFn: getBundledFunds
  });

  const funds = data?.funds || [];

  const handleNavigatePremadePortfolio = () => {
    router.push('/(investment)/select-portfolio');
  }

  const renderPortfolioCarousel = () => {
    if (isLoading) {
      return (
        <View style={{ paddingHorizontal: 16 }}>
          <FormSkeleton />
        </View>
      );
    }

    if (funds.length === 0) {
      return null;
    }

    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.carouselContainer}
        snapToInterval={width * 0.75 + 16}
        decelerationRate="fast"
      >
        {funds.map((bundle: any, index: number) => {

          // Prepare PieChart data
          const chartData = (bundle.bundle || []).map((subCat: any, i: number) => ({
            name: subCat.subCategory,
            population: subCat.percentage,
            color: PIE_COLORS[i % PIE_COLORS.length],
            legendFontColor: '#4b5563',
            legendFontSize: 11
          }));

          return (
            <Pressable
              key={bundle.id || index}
              onPress={handleNavigatePremadePortfolio}
              style={styles.cardWrapper}
            >
              <LinearGradient
                colors={ACCENT_GRADIENT.colors.slice(0, 2) as [string, string]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradientCard}
              >
                <View style={styles.cardHeader}>
                  <View style={{ flex: 1, marginRight: 8 }}>
                    <Text style={styles.bundleName} numberOfLines={2}>
                      {bundle.name}
                    </Text>
                    <Text style={styles.bundleSubtitle} numberOfLines={1}>
                      Curated Multi-Asset Portfolio
                    </Text>
                  </View>
                  <MaterialCommunityIcons name="arrow-right-circle" size={24} color={THEME_COLORS[500]} />
                </View>

                {chartData.length > 0 && (
                  <View style={styles.chartContainer}>
                    <PieChart
                      data={chartData}
                      width={width * 0.7}
                      height={90}
                      chartConfig={{
                        color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                      }}
                      accessor={"population"}
                      backgroundColor={"transparent"}
                      paddingLeft={"0"}
                      center={[width * 0.18, 0]}
                      absolute
                      hasLegend={false}
                    />
                  </View>
                )}
              </LinearGradient>
            </Pressable>
          );
        })}
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      <VStack space="lg">
        <LinearGradient
          colors={ACCENT_GRADIENT.colors.slice(0, 2) as [string, string]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }} style={styles.header}>

          <ThemedText type="subtitle">Premade Portfolios</ThemedText>
          <Text style={styles.subtext}>
            Curated combinations for higher valued growth
          </Text>
        </LinearGradient>
        {renderPortfolioCarousel()}
      </VStack>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 16,
    borderRadius: 8,
  },
  container: {
    marginVertical: 8,
  },
  subtext: {
    fontSize: 14,
    color: '#6b7280',
  },
  carouselContainer: {
    paddingHorizontal: 0,
    paddingBottom: 0,
  },
  cardWrapper: {
    width: width * 0.75,
    marginRight: 16,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  gradientCard: {
    padding: 16,
    borderRadius: 8,
    height: 160,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  bundleName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 2,
  },
  bundleSubtitle: {
    fontSize: 13,
    color: '#4b5563',
  },
  chartContainer: {
    marginTop: 10,
    alignItems: 'center',
    marginLeft: -10,
  }
});
