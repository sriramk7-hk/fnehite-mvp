import { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/context/AuthContext';

export default function SplashScreen() {
  const { isLoading, isLoggedIn } = useAuth();

  useEffect(() => {

    console.log("IS LOGGED N?", isLoggedIn)
    
    if (isLoading) return;
    else if (isLoggedIn) router.replace('/(tabs)');
    else router.replace('/(auth)/landing-page');

  }, [isLoading, isLoggedIn]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FINHITE MEP</Text>
      <ActivityIndicator size="large" color="#007AFF" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 20,
    color: '#007AFF',
  },
});
