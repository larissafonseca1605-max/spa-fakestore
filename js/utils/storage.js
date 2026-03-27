const FAVORITES_KEY = 'fake_store_favorites';
const THEME_KEY = 'fake_store_theme';

export const getFavorites = () => {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
};

export const saveFavorites = (favorites) => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
};

export const toggleFavorite = (product) => {
    const favorites = getFavorites();
    const index = favorites.findIndex(f => f.id === product.id);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(product);
    }
    saveFavorites(favorites);
    return index === -1;
};

export const getTheme = () => {
    return localStorage.getItem(THEME_KEY) || 'light';
};

export const saveTheme = (theme) => {
    localStorage.setItem(THEME_KEY, theme);
};
