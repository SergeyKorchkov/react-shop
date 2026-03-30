import type { RootState } from "../store";

export const selectSearchTerm = (state: RootState) => state.ui.searchTerm;
export const selectSelectedCategory = (state: RootState) => state.ui.category;
export const selectSortOption = (state: RootState) => state.ui.sortOption;
export const selectToastMessage = (state: RootState) => state.ui.toastMessage;
export const selectLanguage = (state: RootState) => state.ui.language;
export const selectTheme = (state: RootState) => state.ui.theme;
