import { Text} from "react-native";

import { AuthStore } from "@/store/authStore";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
  const { logOut } = AuthStore();
  return (
    <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text
        style={{ fontSize: 24, fontWeight: "bold" }}
        onPress={() => {
          logOut();
        }}
      >
        Sign Out
      </Text>
    </SafeAreaView>
  );
}
