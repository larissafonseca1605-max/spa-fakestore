import { getFavorites, toggleFavorite } from '../utils/storage.js';

export const createProductCard = (product, onToggle) => {
    const favorites = getFavorites();
    const isFavorited = favorites.some(f => f.id === product.id);
    
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <h3>${product.title}</h3>
        <p class="price">$${product.price.toFixed(2)}</p>
        <button class="${isFavorited ? 'favorited' : ''}">
            ${isFavorited ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
        </button>
    `;
    
    const button = card.querySelector('button');
    button.addEventListener('click', () => {
        const nowFavorited = toggleFavorite(product);
        button.classList.toggle('favorited', nowFavorited);
        button.textContent = nowFavorited ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos';
        if (onToggle) onToggle();
    });
    
    return card;
};
