import Cart from "../components/Cart";
import OnboardingPanel from "../components/OnboardingPanel";
import Products from "../components/Products";
import TechBadges from "../components/TechBadges";

function CatalogPage() {
  return (
    <>
      <OnboardingPanel />
      <TechBadges />
      <section className="shop-layout">
        <Products />
        <Cart />
      </section>
    </>
  );
}

export default CatalogPage;
