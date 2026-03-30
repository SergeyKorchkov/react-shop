import { addToCart, clearCart, decreaseQuantity, removeFromCart } from "../store/features/cart/cartSlice";
import { Link } from "react-router-dom";
import { useI18n } from "../hooks/useI18n";
import { showToast } from "../store/features/ui/uiSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { selectCartItems, selectCartTotals } from "../store/selectors/cartSelectors";

function Cart() {
  const { t } = useI18n();
  const dispatch = useAppDispatch();
  const cart = useAppSelector(selectCartItems);
  const { totalItems, totalPrice } = useAppSelector(selectCartTotals);

  return (
    <aside className="cart-sidebar">
      <div className="cart-header-row">
        <h2 className="cart-title">{t("cart")}</h2>
        <button
          className="ghost-button"
          type="button"
          onClick={() => {
            dispatch(clearCart());
            dispatch(showToast(t("cartCleared")));
          }}
          disabled={cart.length === 0}
        >
          {t("clear")}
        </button>
      </div>

      {cart.length === 0 ? (
        <p className="cart-empty">{t("emptyCart")}</p>
      ) : (
        <div className="cart-items">
          {cart.map((item) => (
            <article key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} className="cart-item-image" />
              <div className="cart-item-info">
                <p className="cart-item-title">{item.title}</p>
                <p className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</p>
                <div className="cart-quantity-controls">
                  <button className="qty-button" type="button" onClick={() => dispatch(decreaseQuantity(item.id))}>
                    -
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button className="qty-button" type="button" onClick={() => dispatch(addToCart(item))}>
                    +
                  </button>
                  <button
                    className="remove-button"
                    type="button"
                    onClick={() => {
                      dispatch(removeFromCart(item.id));
                      dispatch(showToast(t("itemRemoved")));
                    }}
                  >
                    {t("remove")}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="cart-summary">
        <p>
          {t("items")}: <span>{totalItems}</span>
        </p>
        <p>
          {t("total")}: <span>${totalPrice.toFixed(2)}</span>
        </p>
        {cart.length > 0 ? (
          <Link to="/checkout" className="buy-button checkout-cart-button nav-link-button">
            {t("checkoutFromCart")}
          </Link>
        ) : (
          <button className="buy-button checkout-cart-button" type="button" disabled>
            {t("checkoutFromCart")}
          </button>
        )}
      </div>
    </aside>
  );
}

export default Cart;
