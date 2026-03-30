import { useI18n } from "../hooks/useI18n";
import { useAppSelector } from "../store/hooks";
import { selectProducts } from "../store/selectors/catalogSelectors";
import { selectCartItems } from "../store/selectors/cartSelectors";

function OnboardingPanel() {
  const { t } = useI18n();
  const products = useAppSelector(selectProducts);
  const cartItems = useAppSelector(selectCartItems);

  if (products.length === 0 || cartItems.length > 0) {
    return null;
  }

  return (
    <section className="onboarding-panel">
      <h3>{t("onboardingTitle")}</h3>
      <ul>
        <li>{t("onboardingOne")}</li>
        <li>{t("onboardingTwo")}</li>
        <li>{t("onboardingThree")}</li>
      </ul>
    </section>
  );
}

export default OnboardingPanel;
