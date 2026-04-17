import React from 'react';
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ImageBackground, View } from 'react-native';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { Center } from '@/components/ui/center';
import { Box } from '@/components/ui/box';
import { router } from 'expo-router';
import { ACCENT_COLORS } from '@/constants/theme';
import { LANDING_BACKGROUND } from '@/constants/images'
import { VStack } from "@/components/ui/vstack"
import BackgroundGradient from '@/components/ui/background-gradient';

export default function LandingPage() {

  return (
    <ImageBackground source={LANDING_BACKGROUND} className="flex-1" resizeMode="cover">
      <ScreenLayout sideAlone={true} scrollable={false} className="flex-1">
        <BackgroundGradient style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, opacity: 0.12 }} />
        <View className="flex-1 justify-end">
          <Box className="p-6 pb-16">
            <VStack space="2xl">
              <VStack space="lg">
                <Heading className="text-4xl text-white text-left">Welcome to Finhite</Heading>
                <Text className="text-white/90 text-lg text-left mt-3 max-w-prose">
                  Smart, simple investing for everyone. Manage portfolios, track performance, and
                  stay on top of goals — all in one place.
                </Text>
              </VStack>
              <VStack space="lg">
                <Button
                  size="lg"
                  action="primary"
                  onPress={() => router.push('/(auth)/register')}
                  style={[{ backgroundColor: ACCENT_COLORS.finhite_blue }, styles.buttonStyle]}
                >
                  <ButtonText className="text-white">New? Sign Up</ButtonText>
                </Button>

                <Button
                  size="lg"
                  action="primary"
                  onPress={() => router.push('/(auth)/login')}
                  style={[{ backgroundColor: ACCENT_COLORS.finhite_green }, styles.buttonStyle]}
                >
                  <ButtonText className="text-white">Already a User? Login</ButtonText>
                </Button>
              </VStack>
            </VStack>
          </Box>
        </View>
      </ScreenLayout>
    </ImageBackground>
  );
}

const styles = {
  buttonStyle: {
    borderRadius: 20,
  }
}