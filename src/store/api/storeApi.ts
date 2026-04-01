import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product } from "../../types/catalog";

interface DummyJsonProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  thumbnail: string;
  rating: number;
  stock: number;
}

interface DummyJsonProductsResponse {
  products: DummyJsonProduct[];
}

const asProduct = (item: DummyJsonProduct): Product => ({
  id: item.id,
  title: item.title,
  price: item.price,
  description: item.description,
  category: item.category,
  image: item.thumbnail,
  rating: {
    rate: item.rating,
    count: item.stock,
  },
});

export const storeApi = createApi({
  reducerPath: "storeApi",
  baseQuery: fetchBaseQuery(),
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      async queryFn(_arg, _api, _extraOptions, baseQuery) {
        const primaryResult = await baseQuery("https://fakestoreapi.com/products");

        if (primaryResult.data) {
          return { data: primaryResult.data as Product[] };
        }

        const fallbackResult = await baseQuery("https://dummyjson.com/products?limit=100");
        if (!fallbackResult.data) {
          return {
            error: (fallbackResult.error ?? primaryResult.error) as {
              status: number;
              data?: unknown;
            },
          };
        }

        const payload = fallbackResult.data as DummyJsonProductsResponse;
        return { data: payload.products.map(asProduct) };
      },
    }),
  }),
});

export const { useGetProductsQuery } = storeApi;
