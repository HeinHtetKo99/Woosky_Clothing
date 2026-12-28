import Cart from "@/components/shop/Cart";
import { Stack } from "expo-router";

export default function HomeScreen() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen
        name="detail"
        options={{
          title: "Product Detail",
          headerBackTitle: "Back",
          headerRight: () => <Cart />,
        }}
      />
    </Stack>
  );
}
