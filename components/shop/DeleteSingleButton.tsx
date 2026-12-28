import { Pressable } from "react-native";
import { Icon } from "@/components/ui/icon";
import { Trash2 } from "lucide-react-native";
import { useState } from "react";
import { Host, Alert, Button, Text } from "@expo/ui/swift-ui";
import useCartStore from "@/store/cartStore";

type DeleteSingleButtonProps = {
  productId: number;
  itemId: number;
};

const DeleteSingleButton = ({ productId, itemId }: DeleteSingleButtonProps) => {
  const { removeFromCart } = useCartStore();
  const [isPresented, setIsPresented] = useState(false);

  const handleSingleDelete = () => {
    removeFromCart(productId, itemId);
    setIsPresented(false);
  };

  return (
    <Host>
      <Alert
        title="Remove item?"
        isPresented={isPresented}
        onIsPresentedChange={setIsPresented}
      >
        <Alert.Trigger>
          <Pressable
            className="ml-2 h-9 w-9 items-center justify-center"
            onPress={() => setIsPresented(true)}
          >
            <Icon as={Trash2} size="md" className="text-gray-600" />
          </Pressable>
        </Alert.Trigger>
        <Alert.Actions>
          <Button
            label="Remove"
            role="destructive"
            onPress={handleSingleDelete}
          />
          <Button label="Cancel" role="cancel" />
        </Alert.Actions>
        <Alert.Message>
          <Text>Are you sure you want to remove this item from your cart?</Text>
        </Alert.Message>
      </Alert>
    </Host>
  );
};

export default DeleteSingleButton;
