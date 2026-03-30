import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useI18n } from "../../hooks/useI18n";
import { clearCart } from "../../store/features/cart/cartSlice";
import { showToast } from "../../store/features/ui/uiSlice";
import { useAppDispatch } from "../../store/hooks";

function CheckoutForm() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setIsSubmitting(true);
    setInfoMessage(null);

    await new Promise((resolve) => {
      window.setTimeout(resolve, 800);
    });

    dispatch(clearCart());
    dispatch(showToast(t("fakeStoreMsg")));
    setInfoMessage(t("fakeStoreMsg"));
    setIsSubmitting(false);

    window.setTimeout(() => {
      navigate("/");
    }, 1400);
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <label className="checkout-label" htmlFor="fullName">{t("fullName")}</label>
      <input id="fullName" className="control-input" placeholder="John Doe" required />

      <div className="checkout-fields">
        <div>
          <label className="checkout-label" htmlFor="cardNumber">{t("cardNumber")}</label>
          <input id="cardNumber" className="control-input" placeholder="4242 4242 4242 4242" required />
        </div>
        <div>
          <label className="checkout-label" htmlFor="cardDate">{t("cardDate")}</label>
          <input id="cardDate" className="control-input" placeholder="12/34" required />
        </div>
        <div>
          <label className="checkout-label" htmlFor="cardCvc">{t("cardCvc")}</label>
          <input id="cardCvc" className="control-input" placeholder="123" required />
        </div>
      </div>

      {infoMessage && <p className="fake-success">{infoMessage}</p>}

      <button className="buy-button checkout-button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? t("processing") : t("fakePayment")}
      </button>

      <p className="checkout-note">{t("fakeCheckoutNote")}</p>
    </form>
  );
}

export default CheckoutForm;
