import { ChangeEvent } from "react";
import { addToCart } from "../store/features/cart/cartSlice";
import { resetFilters, setCategory, setSearchTerm, setSortOption, showToast } from "../store/features/ui/uiSlice";
import { useGetProductsQuery } from "../store/api/storeApi";
import { useI18n } from "../hooks/useI18n";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { selectAvailableCategories, selectVisibleProducts } from "../store/selectors/catalogSelectors";
import { selectSearchTerm, selectSelectedCategory, selectSortOption } from "../store/selectors/uiSelectors";
import type { Product, SortOption } from "../types/catalog";

function Products() {
  const { t } = useI18n();
  const dispatch = useAppDispatch();
  const searchTerm = useAppSelector(selectSearchTerm);
  const selectedCategory = useAppSelector(selectSelectedCategory);
  const selectedSort = useAppSelector(selectSortOption);
  const categories = useAppSelector(selectAvailableCategories);
  const visibleProducts = useAppSelector(selectVisibleProducts);

  const { isLoading, isError, refetch } = useGetProductsQuery();

  const sortOptions: Array<{ label: string; value: SortOption }> = [
    { label: t("sortDefault"), value: "default" },
    { label: t("sortPriceAsc"), value: "priceAsc" },
    { label: t("sortPriceDesc"), value: "priceDesc" },
    { label: t("sortRating"), value: "ratingDesc" },
  ];

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchTerm(event.target.value));
  };

  const handleCategoryChange = (event: ChangeEvent<HTMLSelectElement>) => {
    dispatch(setCategory(event.target.value));
  };

  const handleSortChange = (event: ChangeEvent<HTMLSelectElement>) => {
    dispatch(setSortOption(event.target.value as SortOption));
  };

  const handleBuyProduct = (product: Product) => {
    dispatch(addToCart(product));
    dispatch(showToast(`${t("added")}: ${product.title.slice(0, 26)}${product.title.length > 26 ? "..." : ""}`));
  };

  return (
    <section>
      <div className="controls-panel">
        <input
          className="control-input"
          placeholder={t("searchPlaceholder")}
          value={searchTerm}
          onChange={handleSearchChange}
        />

        <select className="control-select" value={selectedCategory} onChange={handleCategoryChange}>
          <option value="all">{t("allCategories")}</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select className="control-select" value={selectedSort} onChange={handleSortChange}>
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {isError && (
        <div className="status-box">
          <p>{t("loadError")}</p>
          <button className="ghost-button" type="button" onClick={() => refetch()}>
            {t("retry")}
          </button>
        </div>
      )}

      {isLoading ? (
        <div className="grid-container">
          {Array.from({ length: 6 }).map((_, index) => (
            <section key={index} className="product-card skeleton-card" />
          ))}
        </div>
      ) : visibleProducts.length > 0 ? (
        <section className="grid-container">
          {visibleProducts.map((product) => {
            return (
              <section key={product.id} className="product-card">
                <div className="image-container">
                  <img src={product.image} alt={product.title}></img>
                </div>
                <h3 className="product-title">{product.title}</h3>
                <p className="descripton-text">
                  {product.rating.rate} <span className="material-symbols-outlined">star</span>
                </p>
                <p className="product-price">${product.price}</p>
                <button className="buy-button" type="button" onClick={() => handleBuyProduct(product)}>
                  {t("buy")}
                </button>
              </section>
            );
          })}
        </section>
      ) : (
        <section className="status-box">
          <p>{t("noResults")}</p>
          <button className="ghost-button" type="button" onClick={() => dispatch(resetFilters())}>
            {t("resetFilters")}
          </button>
        </section>
      )}
    </section>
  );
}

export default Products;
