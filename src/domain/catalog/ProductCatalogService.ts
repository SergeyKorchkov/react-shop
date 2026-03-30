import type { CatalogCriteria, Product } from "../../types/catalog";

interface ProductSortStrategy {
  sort(products: Product[]): Product[];
}

class DefaultSortStrategy implements ProductSortStrategy {
  sort(products: Product[]): Product[] {
    return products;
  }
}

class PriceAscendingSortStrategy implements ProductSortStrategy {
  sort(products: Product[]): Product[] {
    return [...products].sort((a, b) => a.price - b.price);
  }
}

class PriceDescendingSortStrategy implements ProductSortStrategy {
  sort(products: Product[]): Product[] {
    return [...products].sort((a, b) => b.price - a.price);
  }
}

class RatingDescendingSortStrategy implements ProductSortStrategy {
  sort(products: Product[]): Product[] {
    return [...products].sort((a, b) => b.rating.rate - a.rating.rate);
  }
}

export class ProductCatalogService {
  private readonly sortStrategies: Record<CatalogCriteria["sortOption"], ProductSortStrategy>;

  constructor() {
    this.sortStrategies = {
      default: new DefaultSortStrategy(),
      priceAsc: new PriceAscendingSortStrategy(),
      priceDesc: new PriceDescendingSortStrategy(),
      ratingDesc: new RatingDescendingSortStrategy(),
    };
  }

  filterAndSort(products: Product[], criteria: CatalogCriteria): Product[] {
    const normalizedSearch = criteria.searchTerm.trim().toLowerCase();

    const filteredProducts = products.filter((product) => {
      const matchesCategory =
        criteria.category === "all" || product.category.toLowerCase() === criteria.category.toLowerCase();
      const matchesSearch =
        normalizedSearch.length === 0 ||
        product.title.toLowerCase().includes(normalizedSearch) ||
        product.description.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });

    const strategy = this.sortStrategies[criteria.sortOption];
    return strategy.sort(filteredProducts);
  }

  getCategories(products: Product[]): string[] {
    return Array.from(new Set(products.map((product) => product.category)));
  }
}
