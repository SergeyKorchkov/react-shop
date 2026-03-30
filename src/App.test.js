import cartReducer, { addToCart, decreaseQuantity } from "./store/features/cart/cartSlice";
import uiReducer, { setLanguage, toggleTheme } from "./store/features/ui/uiSlice";

const sampleProduct = {
  id: 1,
  title: "Test product",
  price: 10,
  description: "Sample",
  category: "tech",
  image: "image.png",
  rating: { rate: 4.8, count: 1 },
};

test("cart reducer adds and decreases item quantity", () => {
  const stateAfterAdd = cartReducer(undefined, addToCart(sampleProduct));
  const stateAfterSecondAdd = cartReducer(stateAfterAdd, addToCart(sampleProduct));
  const stateAfterDecrease = cartReducer(stateAfterSecondAdd, decreaseQuantity(sampleProduct.id));

  expect(stateAfterAdd.items[0].quantity).toBe(1);
  expect(stateAfterSecondAdd.items[0].quantity).toBe(2);
  expect(stateAfterDecrease.items[0].quantity).toBe(1);
});

test("ui reducer toggles theme and sets language", () => {
  const stateAfterLanguage = uiReducer(undefined, setLanguage("en"));
  const stateAfterTheme = uiReducer(stateAfterLanguage, toggleTheme());

  expect(stateAfterLanguage.language).toBe("en");
  expect(stateAfterTheme.theme).toBe("light");
});
