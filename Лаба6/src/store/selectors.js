// Селектори: компоненти підписуються лише на потрібну частину стану.

// фільтри
export const selectFilters = (state) => state.filters;
export const selectSetFilters = (state) => state.setFilters;
export const selectResetFilters = (state) => state.resetFilters;

// обране
export const selectFavorites = (state) => state.favorites;
export const selectFavoritesCount = (state) => state.favorites.length;
export const selectIsFavorite = (eventId) => (state) => state.favorites.some((item) => item.id === eventId);
export const selectToggleFavorite = (state) => state.toggleFavorite;
export const selectRemoveFavorite = (state) => state.removeFavorite;
export const selectClearFavorites = (state) => state.clearFavorites;

// тема
export const selectTheme = (state) => state.theme;
export const selectToggleTheme = (state) => state.toggleTheme;

// графік
export const selectChartType = (state) => state.chartType;
export const selectSetChartType = (state) => state.setChartType;
