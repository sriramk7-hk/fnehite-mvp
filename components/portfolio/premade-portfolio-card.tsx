import React from 'react';
import { ImageBackground, Pressable, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { GRADIENT_BACKGROUND_1 } from '@/constants/images';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text } from '@/components/ui/text';
import { Surface } from '../ui/surface';

export default function PremadePortfolioCard() {
  const router = useRouter();

  const handleNavigatePremadePortfolio = () => {
    router.push('/(investment)/select-portfolio');
  }

  return (
    <Surface className='p-4'>
        <View>
          <ThemedText type="subtitle" className="text-white">Premade Portfolio</ThemedText>
          <Text className="text-lg  text-gray-500 mt-1">
            Confused selecting funds, we have made a list of curated premade portfolios which can give higher valued growth
          </Text>
        </View>

        <View className="items-end">
          <Pressable onPress={() => handleNavigatePremadePortfolio()} className="bg-gray-200 rounded-full p-3">
            <MaterialCommunityIcons name="arrow-right" size={20} color="#1e1e1e" />
          </Pressable>
        </View>
    </Surface>
  );
}
