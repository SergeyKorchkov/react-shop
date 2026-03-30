import { selectCartTotals } from "./cartSelectors";

describe("cart selectors", () => {
  it("calculates total items and total price", () => {
    const state = {
      cart: {
        items: [
          {
            id: 1,
            title: "A",
            price: 15,
            description: "A",
            category: "cat",
            image: "a.png",
            rating: { rate: 4, count: 10 },
            quantity: 2,
          },
          {
            id: 2,
            title: "B",
            price: 20,
            description: "B",
            category: "cat",
            image: "b.png",
            rating: { rate: 5, count: 1 },
            quantity: 1,
          },
        ],
      },
    } as any;

    const totals = selectCartTotals(state);

    expect(totals.totalItems).toBe(3);
    expect(totals.totalPrice).toBe(50);
  });
});
