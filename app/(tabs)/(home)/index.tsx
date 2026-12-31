import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import {
  Dimensions,
  RefreshControl,
  ActivityIndicator,
  Pressable,
  Alert,
} from "react-native";
import { useEffect, useState } from "react";
import {
  useInfiniteQuery,
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { FlashList, type FlashListRef } from "@shopify/flash-list";
import { useRef } from "react";

import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import Title from "@/components/shop/Title";
import Cart from "@/components/shop/Cart";
import Category from "@/components/shop/Category";
import Product from "@/components/shop/Product";
import { Skeleton } from "@/components/ui/skeleton";
import { Button, ButtonText } from "@/components/ui/button";
import { Box } from "@/components/ui/box";
import {
  fetchCategories,
  fetchProducts,
  fetchToggleFavourite,
} from "@/api/fetch";
import { CategoryType, ProductType } from "@/types/index";
import { Text } from "@/components/ui/text";
import { Grid, GridItem } from "@/components/ui/grid";
import { useRefreshByUser } from "@/hooks/useRefreshByUser";

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

export default function Home() {
  const width = Dimensions.get("screen").width;
  const numColumns = width < 600 ? 2 : width < 768 ? 3 : 4;
  const [select, setSelect] = useState(0);
  const handleSelect = (id: number) => {
    setSelect(id);
  };
  const queryClient = useQueryClient();

  const {
    isPending: isCategoriesPending,
    data: categories,
    error: categoriesError,
    refetch: categoriesRefetch,
  } = useQuery<CategoryType[]>({
    queryKey: ["categories"],
    queryFn: fetchCategories,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (categories) {
      setSelect(categories[0].id);
    }
  }, [categories]);

  const {
    isPending: isProductsPending,
    data,
    error: productsError,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    refetch: productsRefetch,
  } = useInfiniteQuery({
    queryKey: ["products", select],
    queryFn: ({ pageParam }) =>
      fetchProducts({ pageParam, categoryId: select }),
    initialPageParam: undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    staleTime: 10 * 1000, // 10 seconds
    gcTime: 30 * 1000, // 1 minute
    enabled: !!select,
  });

  // Hooks must run before any early return
  const { refreshing, onRefresh } = useRefreshByUser(productsRefetch);

  const flatProducts = data?.pages.flatMap((page) => page.products) ?? [];
  const scrollRef = useRef<FlashListRef<ProductType>>(null);
  const productsQueryKey = ["products", select] as const;

  const { mutate: toggleFavourite } = useMutation({
    mutationFn: fetchToggleFavourite,
    onMutate: async ({ productId, favourite }) => {
      const productQueryKey = ["product", String(productId)] as const;
      await Promise.all([
        queryClient.cancelQueries({ queryKey: productsQueryKey }),
        queryClient.cancelQueries({ queryKey: productQueryKey }),
      ]);

      const previousProducts = queryClient.getQueryData(productsQueryKey);
      const previousProduct = queryClient.getQueryData(productQueryKey);

      queryClient.setQueryData(productsQueryKey, (oldData: any) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          pages: oldData.pages.map((page: any) => ({
            ...page,
            products: page.products.map((product: any) => {
              if (product.id === productId) {
                return { ...product, users: favourite ? [{ id: 1 }] : [] };
              }
              return product;
            }),
          })),
        };
      });
      queryClient.setQueryData(productQueryKey, (oldData: any) =>
        oldData?.id === productId
          ? { ...oldData, users: favourite ? [{ id: 1 }] : [] }
          : oldData,
      );

      return {
        previousProducts,
        previousProduct,
        productsQueryKey,
        productQueryKey,
      };
    },
    onError: (error, variables, onMutateResult) => {
      queryClient.setQueryData(
        onMutateResult?.productsQueryKey ?? productsQueryKey,
        onMutateResult?.previousProducts,
      );
      if (onMutateResult?.productQueryKey) {
        queryClient.setQueryData(
          onMutateResult.productQueryKey,
          onMutateResult.previousProduct,
        );
      }
      Alert.alert(
        "Could not update favourite",
        error instanceof Error ? error.message : "Please try again.",
      );
    },
    onSuccess: (data, variables, context) => {
      queryClient.setQueryData(
        context?.productsQueryKey ?? productsQueryKey,
        (oldData: any) => {
          if (!oldData) return oldData;
          return {
            ...oldData,
            pages: oldData.pages.map((page: any) => ({
              ...page,
              products: page.products.map((product: any) =>
                product.id === variables.productId
                  ? {
                      ...product,
                      users: variables.favourite ? [{ id: 1 }] : [],
                    }
                  : product,
              ),
            })),
          };
        },
      );
      queryClient.setQueryData(
        context?.productQueryKey ?? ["product", String(variables.productId)],
        (oldData: any) =>
          oldData?.id === variables.productId
            ? {
                ...oldData,
                users: variables.favourite ? [{ id: 1 }] : [],
              }
            : oldData,
      );
    },
    // onSettled: () => {
    //   queryClient.invalidateQueries({ queryKey: ["products", select] });
    // },
  });

  if (categoriesError) {
    return (
      <Box className="flex-1 items-center justify-center">
        <Text className="mb-4 text-lg font-bold text-red-500">
          Error: {categoriesError.message}
        </Text>
        <Button
          className="mx-auto rounded-lg"
          onPress={() => categoriesRefetch()}
        >
          <ButtonText>Retry</ButtonText>
        </Button>
      </Box>
    );
  }

  const header = (
    <>
      <Image
        style={{ width: "100%", aspectRatio: 20 / 9 }}
        source={require("@/data/shop/banner6.png")}
        placeholder={{ blurhash }}
        contentFit="cover"
        transition={1000}
      />
      <VStack className="mt-4 px-4">
        <Title text={"Shop By Category"} actionText={"See All"} />
        {isCategoriesPending ? (
          <HStack space="4xl" className="my-4 align-middle">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton
                key={i}
                variant="circular"
                speed={4}
                className="h-14 w-14 bg-gray-500"
              />
            ))}
          </HStack>
        ) : (
          <FlashList
            data={categories}
            extraData={select}
            renderItem={({ item }) => (
              <Category {...item} select={select} handleSelect={handleSelect} />
            )}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
          />
        )}
        <Title text={"Recommended for You"} actionText={"See All"} />
      </VStack>
    </>
  );

  // Shown only when the list has no products
  const emptyState = isProductsPending ? (
    <Grid
      className="mt-3 gap-x-4 gap-y-4"
      _extra={{ className: "grid-cols-12" }}
    >
      {Array.from({ length: 4 }).map((_, i) => (
        <GridItem
          className="h-75 bg-gray-200"
          _extra={{ className: "col-span-6" }}
          key={i}
        >
          <Skeleton variant="rounded" speed={4} className="rounded-lg" />
        </GridItem>
      ))}
    </Grid>
  ) : (
    <Box className="items-center justify-center py-6">
      <Text className="text-lg font-bold text-gray-500">
        {productsError ? productsError.message : "No products found."}
      </Text>
    </Box>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <HStack className="items-center justify-between px-4 py-2">
        <Pressable
          onPress={() =>
            scrollRef.current?.scrollToOffset({ animated: true, offset: 0 })
          }
        >
          <Image
            style={{ width: 56, height: 56 }}
            source={require("@/assets/images/w.png")}
            placeholder={{ blurhash }}
            contentFit="cover"
            transition={1000}
          />
        </Pressable>
        <Cart />
      </HStack>

      <Box style={{ flex: 1 }}>
        <FlashList
          ref={scrollRef}
          data={flatProducts}
          numColumns={numColumns}
          ListHeaderComponent={header}
          ListEmptyComponent={emptyState}
          renderItem={({ item }) => (
            <Product {...item} toggleFavourite={toggleFavourite} />
          )}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          onEndReached={() => {
            if (hasNextPage && !isFetchingNextPage) {
              fetchNextPage();
            }
          }}
          ListFooterComponent={
            <Box className="h-52 items-center">
              {isFetchingNextPage ? (
                <ActivityIndicator />
              ) : (
                !hasNextPage &&
                flatProducts.length > 0 && (
                  <Text className="text-lg font-bold text-gray-500">
                    No more products.
                  </Text>
                )
              )}
            </Box>
          }
        />
      </Box>
    </SafeAreaView>
  );
}
