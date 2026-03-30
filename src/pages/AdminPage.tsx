import { useMemo } from "react";
import { useI18n } from "../hooks/useI18n";
import { useAppSelector } from "../store/hooks";
import { selectProducts } from "../store/selectors/catalogSelectors";

function AdminPage() {
  const { t } = useI18n();
  const products = useAppSelector(selectProducts);

  const analytics = useMemo(() => {
    const totalProducts = products.length;
    const categoryMap = products.reduce<Record<string, number>>((accumulator, product) => {
      accumulator[product.category] = (accumulator[product.category] ?? 0) + 1;
      return accumulator;
    }, {});

    const categories = Object.keys(categoryMap);
    const topCategory =
      categories.sort((categoryA, categoryB) => categoryMap[categoryB] - categoryMap[categoryA])[0] ?? "-";
    const potentialRevenue = products.reduce((sum, product) => sum + product.price, 0);

    return {
      totalProducts,
      categoriesCount: categories.length,
      topCategory,
      potentialRevenue,
      categoryMap,
    };
  }, [products]);

  return (
    <section className="admin-layout">
      <article className="checkout-panel">
        <h2 className="cart-title">{t("adminTitle")}</h2>
        <p className="checkout-note">{t("adminSubtitle")}</p>

        <div className="admin-cards">
          <article className="admin-card">
            <p>{t("productsCount")}</p>
            <strong>{analytics.totalProducts}</strong>
          </article>
          <article className="admin-card">
            <p>{t("categoriesCount")}</p>
            <strong>{analytics.categoriesCount}</strong>
          </article>
          <article className="admin-card">
            <p>{t("topCategory")}</p>
            <strong>{analytics.topCategory}</strong>
          </article>
          <article className="admin-card">
            <p>{t("potentialRevenue")}</p>
            <strong>${analytics.potentialRevenue.toFixed(2)}</strong>
          </article>
        </div>

        <div className="admin-chart">
          {Object.entries(analytics.categoryMap).map(([category, count]) => (
            <div key={category} className="admin-chart-row">
              <span>{category}</span>
              <div className="admin-bar-wrap">
                <div className="admin-bar" style={{ width: `${count * 18}px` }} />
              </div>
              <span>{count}</span>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

export default AdminPage;
