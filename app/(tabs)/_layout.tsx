import { Platform } from "react-native";
import { Tabs } from "expo-router";
import { House, ShoppingCart, User } from "lucide-react-native";
import { Icon } from "@/components/ui/icon";

const Tablayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: Platform.select({
          ios: {
            // Use a transparent background on iOS to show the blur effect
            position: "absolute",
          },
          default: {},
        }),
      }}
    >
      <Tabs.Screen
        name="(home)"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Icon as={House} size="xl" color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="checkout"
        options={{
          title: "Cart",
          tabBarIcon: ({ color }) => (
            <Icon as={ShoppingCart} size="xl" color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <Icon as={User} size="xl" color={color as string} />
          ),
        }}
      />
    </Tabs>
  );
};

export default Tablayout;
