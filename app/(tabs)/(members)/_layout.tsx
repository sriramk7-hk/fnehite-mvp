import { Stack } from 'expo-router';

export default function MembersLayout() {
  return (
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="addmember/index" />
        <Stack.Screen name="editmember/[id]"/>
      </Stack>
  
  );
}
