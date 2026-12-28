import { DefaultTheme, ThemeProvider } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import FontAwesome from '@expo/vector-icons/FontAwesome';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';
import { AuthStore } from "@/store/authStore";


export {
  ErrorBoundary,
} from 'expo-router';

SplashScreen.preventAutoHideAsync();
const queryClient = new QueryClient();  
export default function RootLayout() {
  const { isLoggedIn, _hasHydrated, otpScreen } = AuthStore();
  const [loaded, error] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    ...FontAwesome.font,
  });

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);
  
  useEffect(() => {
    if (loaded && _hasHydrated) {
      SplashScreen.hideAsync();
    }
  }, [loaded, _hasHydrated]);
  if (!_hasHydrated) return null;
  
  return (
    <QueryClientProvider client={queryClient}>  
    <GestureHandlerRootView style={{ flex: 1 }}>
      <GluestackUIProvider mode="light">
    <ThemeProvider value={DefaultTheme}>
      <Stack>
        <Stack.Protected guard={isLoggedIn}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
        </Stack.Protected>

        <Stack.Protected guard={!isLoggedIn}>
          <Stack.Screen name="login"  options={{ headerShown: false }} />
          <Stack.Screen name="register"  options={{ headerShown: false }} />
          <Stack.Protected guard={otpScreen}>
          <Stack.Screen name="verify"  options={{ headerShown: false }} />
          </Stack.Protected>
        </Stack.Protected>
      </Stack>
    </ThemeProvider>
      </GluestackUIProvider>
    </GestureHandlerRootView>
    </QueryClientProvider>
  );
}