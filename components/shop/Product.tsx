import { Pressable } from "react-native";
import React from "react";
import { Card } from "../ui/card";
import { ProductType } from "@/types";
import { Image } from "expo-image";
import { Icon, FavouriteIcon, StarIcon } from "@/components/ui/icon";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { useRouter } from "expo-router";

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

const IMG_URL = process.env.EXPO_PUBLIC_IMG_URL;

export type ProductProps = ProductType & {
  toggleFavourite: (variables: {
    productId: number;
    favourite: boolean;
  }) => void;
};

export default function Product({
  id,
  brand,
  title,
  star,
  quantity,
  price,
  discount,
  image,
  users,
  toggleFavourite,
}: ProductProps) {
  const router = useRouter();
  return (
    <Pressable
      className="mb-4 px-2.5"
      onPress={() => router.push(`/detail?id=${id}`)}
    >
      <Card className="border-0 bg-transparent p-0 shadow-none">
        <Image
          style={{ width: "100%", aspectRatio: 3 / 4, borderRadius: 5 }}
          source={IMG_URL + image}
          placeholder={{ blurhash }}
          contentFit="cover"
          transition={400}
        />
        <Pressable
          className="absolute top-2 right-2 rounded-full bg-zinc-300/40"
          onPress={(event) => {
            event.stopPropagation();
            toggleFavourite({ productId: id, favourite: users.length === 0 });
          }}
        >
          <Icon
            as={FavouriteIcon}
            className={`m-3 h-5 w-5 ${users.length > 0 && "fill-red-400"} text-red-400`}
          />
        </Pressable>
        <VStack className="mt-2" space="xs">
          <HStack space="sm" className="items-center">
            <Text className="font-semibold text-gray-500">{brand}</Text>
            <Icon as={StarIcon} size="xs" className="text-orange-500" />
            <Text size="sm">{star}</Text>
            <Text size="xs" className="text-gray-500">
              ({quantity})
            </Text>
          </HStack>
          <Text className="line-clamp-1">{title}</Text>
          <HStack space="sm">
            <Text className="font-medium text-green-700">
              ${price.toFixed(2)}
            </Text>
            {discount > 0 && (
              <Text className="text-gray-500 line-through">
                ${discount.toFixed(2)}
              </Text>
            )}
          </HStack>
        </VStack>
      </Card>
    </Pressable>
  );
}
