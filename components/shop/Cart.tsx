
import { ShoppingCart } from "lucide-react-native";
import { Icon } from "@/components/ui/icon";
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import { VStack } from "../ui/vstack";
import { Pressable } from "@/components/ui/pressable";
import { useRouter } from 'expo-router';
import useCartStore from '@/store/cartStore';

export default function Cart() {
    const TotalItems = useCartStore((state) => state.getTotalItems());
    const router = useRouter();
  return (
    <Box className="items-center mr-2">
      <Pressable onPress={() => router.push("/checkout")}>
      <VStack>
        {TotalItems > 0 && (
        <Badge
          className="z-10 self-end h-6 w-6 px-0 py-0 bg-red-600 rounded-full -mb-3.5 -mr-3.5 items-center justify-center"
          variant="default"
        >
          <Text className="text-white" size="xs" bold>
            {TotalItems}
          </Text>
        </Badge>
        )}
        <Icon as={ShoppingCart} size="xl" />
      </VStack>
      </Pressable>
    </Box>
  );
}