import { Link } from "react-router-dom";
import CheckoutForm from "../components/stripe/CheckoutForm";
import { useI18n } from "../hooks/useI18n";
import { useAppSelector } from "../store/hooks";
import { selectCartItems, selectCartTotals } from "../store/selectors/cartSelectors";

function CheckoutPage() {
  const { t } = useI18n();
  const cartItems = useAppSelector(selectCartItems);
  const { totalItems, totalPrice } = useAppSelector(selectCartTotals);
  const isCartEmpty = cartItems.length === 0;

  return (
    <section className="checkout-layout">
      <article className="checkout-panel">
        <h2 className="cart-title">{t("checkoutTitle")}</h2>
        <p className="checkout-note">{t("checkoutHint")}</p>

        {isCartEmpty ? (
          <div className="status-box page-box">
            <p>{t("emptyCheckout")}</p>
            <Link to="/" className="ghost-button nav-link-button">
              {t("backToCatalog")}
            </Link>
          </div>
        ) : (
          <CheckoutForm />
        )}
      </article>

      <aside className="cart-sidebar">
        <h3 className="cart-title">{t("summary")}</h3>
        <div className="cart-items">
          {cartItems.map((item) => (
            <article key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} className="cart-item-image" />
              <div className="cart-item-info">
                <p className="cart-item-title">{item.title}</p>
                <p className="cart-item-price">
                  {item.quantity} x ${item.price.toFixed(2)}
                </p>
              </div>
            </article>
          ))}
        </div>
        <div className="cart-summary">
          <p>
            {t("items")}: <span>{totalItems}</span>
          </p>
          <p>
            {t("total")}: <span>${totalPrice.toFixed(2)}</span>
          </p>
        </div>
      </aside>
    </section>
  );
}

export default CheckoutPage;
