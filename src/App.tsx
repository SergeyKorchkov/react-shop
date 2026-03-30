import { Suspense, lazy, useEffect } from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import "./App.css";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { selectCartTotals } from "./store/selectors/cartSelectors";
import { selectToastMessage } from "./store/selectors/uiSelectors";
import { clearToast } from "./store/features/ui/uiSlice";
import { useGetProductsQuery } from "./store/api/storeApi";
import { featureFlags } from "./config/featureFlags";
import { useI18n } from "./hooks/useI18n";

const CatalogPage = lazy(() => import("./pages/CatalogPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));

function App() {
  const dispatch = useAppDispatch();
  const { t } = useI18n();
  const toastMessage = useAppSelector(selectToastMessage);
  const { totalItems } = useAppSelector(selectCartTotals);

  useGetProductsQuery();

  useEffect(() => {
    if (!toastMessage) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      dispatch(clearToast());
    }, 1800);

    return () => window.clearTimeout(timeoutId);
  }, [dispatch, toastMessage]);

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <h1>{t("brand")}</h1>
        <p className="shop-subtitle">{t("subtitle")}</p>
        <p className="shop-metrics">{t("cartItems")}: {totalItems}</p>
        <nav className="top-nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link nav-link-active" : "nav-link")}>
            {t("catalog")}
          </NavLink>
          <NavLink
            to="/checkout"
            className={({ isActive }) => (isActive ? "nav-link nav-link-active" : "nav-link")}
          >
            {t("checkout")}
          </NavLink>
          {featureFlags.showAdminPage && (
            <NavLink to="/admin" className={({ isActive }) => (isActive ? "nav-link nav-link-active" : "nav-link")}>
              {t("admin")}
            </NavLink>
          )}
        </nav>
      </header>

      {toastMessage && <div className="toast">{toastMessage}</div>}

      <Suspense fallback={<div className="status-box">{t("skeletonLoading")}</div>}>
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          {featureFlags.showAdminPage && <Route path="/admin" element={<AdminPage />} />}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
