import { createSelector } from "@reduxjs/toolkit";
import { ProductCatalogService } from "../../domain/catalog/ProductCatalogService";
import { storeApi } from "../api/storeApi";
import { selectSearchTerm, selectSelectedCategory, selectSortOption } from "./uiSelectors";

const catalogService = new ProductCatalogService();

const selectProductsQueryResult = storeApi.endpoints.getProducts.select();

export const selectProducts = createSelector([selectProductsQueryResult], (queryResult) => queryResult.data ?? []);

export const selectAvailableCategories = createSelector([selectProducts], (products) => {
  return catalogService.getCategories(products);
});

export const selectVisibleProducts = createSelector(
  [selectProducts, selectSearchTerm, selectSelectedCategory, selectSortOption],
  (products, searchTerm, category, sortOption) => {
    return catalogService.filterAndSort(products, {
      searchTerm,
      category,
      sortOption,
    });
  }
);
