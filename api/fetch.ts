import api from "./index";

export const fetchCategories = async () => {
  console.log("fetchCategories");
  const response = await api.get("users/categories");
  // await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate a delay of 1 second
  return response.data;
};

export const fetchProducts = async ({
  pageParam,
  categoryId,
}: {
  pageParam: number | undefined;
  categoryId: number;
}) => {
  console.log(
    "fetchProducts ----- pageParam:",
    pageParam,
    "categoryId:",
    categoryId,
  );

  let url = `users/products?limit=2&category=${categoryId}`;

  if (pageParam) {
    url += `&cursor=${pageParam}`;
  }
  const response = await api.get(url);
  // await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate a delay of 1 second
  return response.data;
};

export const fetchToggleFavourite = async ({
  productId,
  favourite,
}: {
  productId: number;
  favourite: boolean;
}) => {
  console.log(
    "fetchToggleFavourite ----- productId:",
    productId,
    "favourite:",
    favourite,
  );
  const response = await api.patch("users/products/favourite-toggle", {
    productId,
    favourite,
  });
  // await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate a delay of 1 second
  return response.data;
};

export const fetchProduct = async (productId: number) => {
  console.log("fetchProduct ----- productId:", productId);
  const response = await api.get(`users/products/${productId}`);
  return response.data;
};
