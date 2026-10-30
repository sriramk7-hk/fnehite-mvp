import React from 'react';
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ImageBackground, View } from 'react-native';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { Box } from '@/components/ui/box';
import { router } from 'expo-router';
import { LANDING_BACKGROUND } from '@/constants/images';
import { VStack } from "@/components/ui/vstack";
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';
import { WHITE } from '@/constants/theme';
import { AppLogo } from '@/components/ui/app-logo';

export default function LandingPage() {
  const theme = useFinhiteTheme();

  return (
    <ImageBackground source={LANDING_BACKGROUND} className="flex-1" resizeMode="cover">
      <ScreenLayout sideAlone={true} scrollable={false} className="flex-1">
        <View className="flex-1 justify-end">
          <Box className="p-6 pb-16">
            <VStack space="2xl">
              <VStack space="lg">
                <AppLogo size={80} />
                <Heading className="text-4xl text-left" style={{ color: WHITE }}>Welcome to Finhite</Heading>
                <Text className="text-lg text-left mt-3 max-w-prose" style={{ color: 'rgba(255,255,255,0.9)' }}>
                  Smart, simple investing for everyone. Manage portfolios, track performance, and
                  stay on top of goals — all in one place.
                </Text>
              </VStack>
              <VStack space="lg">
                <Button
                  size="lg"
                  action="primary"
                  onPress={() => router.push('/(auth)/register')}
                  style={[{ backgroundColor: theme.primary }, styles.buttonStyle]}
                >
                  <ButtonText style={{ color: theme.onPrimary }}>New? Sign Up</ButtonText>
                </Button>

                <Button
                  size="lg"
                  action="primary"
                  onPress={() => router.push('/(auth)/login')}
                  style={[{ backgroundColor: theme.coral }, styles.buttonStyle]}
                >
                  <ButtonText style={{ color: WHITE }}>Already a User? Login</ButtonText>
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
};
