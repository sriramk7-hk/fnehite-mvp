import React from 'react';
import { ImageBackground, Pressable, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { GRADIENT_BACKGROUND_2 } from '@/constants/images';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function PremadePortfolioCard() {
  const router = useRouter();

  return (
    <View className="w-full h-36 rounded-xl overflow-hidden">
      <ImageBackground
        source={GRADIENT_BACKGROUND_2}
        resizeMode="cover"
        className="flex-1 p-4 justify-between"
      >
        <View>
          <ThemedText type="title" themed className="text-white">Premade Portfolio</ThemedText>
          <ThemedText type="subtitleThin" themed className="text-white/90 mt-1">
            Confused selecting funds, we have made a list of curated premade portfolios which can give higher valued growth
          </ThemedText>
        </View>

        <View className="items-end">
          <Pressable
            onPress={() => router.push('/(investment)/select-portfolio')}
            className="bg-white/20 rounded-full p-3"
          >
            <MaterialCommunityIcons name="arrow-right" size={20} color="#ffffff" />
          </Pressable>
        </View>
      </ImageBackground>
    </View>
  );
}
