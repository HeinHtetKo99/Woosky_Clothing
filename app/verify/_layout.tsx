import { Stack } from "expo-router";

import { AuthStore } from "@/store/authStore";

export default function VerifyLayout() {
  const { PasswordScreen } = AuthStore();
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Protected guard={PasswordScreen}>
        <Stack.Screen name="password" />
      </Stack.Protected>
    </Stack>
  );
}
