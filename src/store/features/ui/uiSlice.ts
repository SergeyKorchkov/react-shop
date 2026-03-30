import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SortOption } from "../../../types/catalog";
import type { Language } from "../../../i18n/translations";

type ThemeMode = "dark" | "light";

interface UiState {
  searchTerm: string;
  category: string;
  sortOption: SortOption;
  toastMessage: string | null;
  language: Language;
  theme: ThemeMode;
}

const initialState: UiState = {
  searchTerm: "",
  category: "all",
  sortOption: "default",
  toastMessage: null,
  language: "en",
  theme: "dark",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    setCategory: (state, action: PayloadAction<string>) => {
      state.category = action.payload;
    },
    setSortOption: (state, action: PayloadAction<SortOption>) => {
      state.sortOption = action.payload;
    },
    resetFilters: (state) => {
      state.searchTerm = "";
      state.category = "all";
      state.sortOption = "default";
    },
    showToast: (state, action: PayloadAction<string>) => {
      state.toastMessage = action.payload;
    },
    clearToast: (state) => {
      state.toastMessage = null;
    },
    setLanguage: (state, action: PayloadAction<Language>) => {
      state.language = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === "dark" ? "light" : "dark";
    },
  },
});

export const {
  setSearchTerm,
  setCategory,
  setSortOption,
  resetFilters,
  showToast,
  clearToast,
  setLanguage,
  toggleTheme,
} = uiSlice.actions;
export default uiSlice.reducer;
