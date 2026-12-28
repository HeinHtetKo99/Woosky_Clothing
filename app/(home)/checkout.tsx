import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react-native";
import { useState } from "react";
import { Host, Alert, Button as SwiftButton } from "@expo/ui/swift-ui";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogBody,
  AlertDialogBackdrop,
} from "@/components/ui/alert-dialog";

import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Icon, TrashIcon } from "@/components/ui/icon";
import { Button, ButtonText } from "@/components/ui/button";
import { Box } from "@/components/ui/box";
import { Fab, FabIcon } from "@/components/ui/fab";
import  useCartStore  from "@/store/cartStore";

const blurhash =
  "|rF?h%2V%WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

function Checkout() {
  const TotalItems = useCartStore((state) => state.getTotalItems());
  const router = useRouter();
  const [isPresented, setIsPresented] = useState(false);
  const [showAlertDialog, setShowAlertDialog] = React.useState(false);
  const handleClose = () => setShowAlertDialog(false);

  const {carts,getTotalPrice} = useCartStore()

  return (
    <>
      <SafeAreaView className="flex-1 bg-white">
        <HStack className="items-center px-4 pt-2">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            className="h-10 w-10 items-center justify-center"
          >
            <Icon as={ArrowLeft} size="lg" className="text-gray-800" />
          </Pressable>
          <Heading className="flex-1 text-center" size="xl">
            Shopping Cart - {TotalItems}
          </Heading>
          <View className="h-10 w-10" />
        </HStack>
        {carts.length == 0 ? (
          <View className="items-center justify-center pb-24">
            <Text className="text-red-500" bold>No items in the cart</Text>
          </View>
        ) : (
          <Box>
            <VStack>
              <ScrollView className="px-4" showsVerticalScrollIndicator={false}>
                {carts.map((cart) => (
                  <HStack
                    key={cart.id}
                    className="mb-4 items-start rounded-lg border border-gray-100 bg-white p-3"
                  >
                    <VStack className="w-24 items-center">
                      <Image
                        source={cart.image}
                        placeholder={{ blurhash }}
                        contentFit="cover"
                        transition={300}
                        style={{
                          width: "50%",
                          aspectRatio: 3 / 4,
                          borderRadius: 8,
                        }}
                      />

                      <Text
                        numberOfLines={1}
                        ellipsizeMode="tail"
                        isTruncated
                        className="mt-2 w-full text-center text-sm text-gray-600"
                      >
                        {cart.title}
                      </Text>
                    </VStack>

                    <VStack className="ml-3 min-w-0 flex-1 justify-center">
                      {(cart.items ?? []).map((item) => (
                        <HStack
                          key={item.id}
                          className="mb-2 items-center justify-between gap-2"
                        >
                          <VStack className="min-w-0">
                            <Text
                              numberOfLines={1}
                              ellipsizeMode="tail"
                              className="text-sm text-gray-600"
                            >
                              {item.color} - {item.size}
                            </Text>

                            <Text className="text-sm text-gray-600">
                              ${Number(cart.price ?? 0).toFixed(1)} x{" "}
                              {item.quantity}
                            </Text>
                          </VStack>

                          <HStack className="shrink-0 items-center">
                            <Pressable className="h-9 w-9 items-center justify-center rounded-md border border-gray-300">
                              <Icon
                                as={Plus}
                                size="xs"
                                className="text-gray-500"
                              />
                            </Pressable>

                            <View className="mx-1 h-9 min-w-[36px] items-center justify-center rounded-md border border-gray-300 px-1.5">
                              <Text className="text-sm">{item.quantity}</Text>
                            </View>

                            <Pressable className="h-9 w-9 items-center justify-center rounded-md border border-gray-300">
                              <Icon
                                as={Minus}
                                size="xs"
                                className="text-gray-500"
                              />
                            </Pressable>
                            <Pressable
                              className="ml-2 h-9 w-9 items-center justify-center"
                              onPress={() => setIsPresented(true)}
                            >
                              <Icon
                                as={Trash2}
                                size="md"
                                className="text-gray-600"
                              />
                            </Pressable>
                          </HStack>
                        </HStack>
                      ))}
                    </VStack>
                  </HStack>
                ))}

                <HStack className="items-center justify-between py-5">
                  <Text className="text-xl font-bold text-gray-600">
                    Total Price :
                  </Text>
                  <Text className="text-xl font-bold text-gray-600">${getTotalPrice().toFixed(2)}</Text>
                </HStack>

                <Button className="h-14 rounded-md bg-green-400">
                  <ButtonText className="text-xl">Checkout</ButtonText>
                </Button>
              </ScrollView>
            </VStack>
          </Box>
        )}
      </SafeAreaView>

      <Fab
        size="lg"
        placement="bottom right"
        className="mb-12 rounded-full bg-red-400 shadow-lg"
        onPress={() => setShowAlertDialog(true)}
      >
        <FabIcon as={Trash2} />
      </Fab>

      <Host style={{ flex: 1 }}>
        <Alert
          title="Delete all ?"
          isPresented={isPresented}
          onIsPresentedChange={setIsPresented}
        >
          <Alert.Actions>
            <SwiftButton
              label="Delete"
              onPress={() => {
                console.log("Deleted");
                setIsPresented(false);
              }}
            />
          </Alert.Actions>
          <Alert.Message>
            <Text>
              This permanently deletes your account and all data. This cannot be
              undone.
            </Text>
          </Alert.Message>
        </Alert>
      </Host>

      <AlertDialog isOpen={showAlertDialog} onClose={handleClose}>
        <AlertDialogBackdrop />
        <AlertDialogContent className="max-w-[415px] items-center gap-4">
          <Box className="bg-destructive/10 h-[52px] w-[52px] items-center justify-center rounded-full">
            <Icon as={TrashIcon} className="stroke-destructive h-6 w-6" />
          </Box>
          <AlertDialogHeader className="mb-2">
            <Heading className="text-foreground text-lg font-semibold">
              Delete account?
            </Heading>
          </AlertDialogHeader>
          <AlertDialogBody>
            <Text className="text-muted-foreground text-center text-sm">
              The invoice will be deleted from the invoices section and in the
              documents folder. This cannot be undone.
            </Text>
          </AlertDialogBody>
          <AlertDialogFooter className="mt-5">
            <Button
              variant="destructive"
              onPress={handleClose}
              className="px-[30px]"
            >
              <ButtonText>Delete</ButtonText>
            </Button>
            <Button
              variant="outline"
              onPress={handleClose}
              className="px-[30px]"
            >
              <ButtonText>Cancel</ButtonText>
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

export default Checkout;
