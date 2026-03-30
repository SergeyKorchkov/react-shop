import uiReducer, { setLanguage, toggleTheme, setSearchTerm } from "./uiSlice";

describe("ui slice", () => {
  it("updates language and theme", () => {
    const state1 = uiReducer(undefined, setLanguage("en"));
    const state2 = uiReducer(state1, toggleTheme());

    expect(state1.language).toBe("en");
    expect(state2.theme).toBe("light");
  });

  it("updates search term", () => {
    const state = uiReducer(undefined, setSearchTerm("shirt"));
    expect(state.searchTerm).toBe("shirt");
  });
});
