import { fetchProducts, fetchCategories } from './api.js';
import { createHeader } from './components/header.js';
import { createProductCard } from './components/productCard.js';
import { getFavorites } from './utils/storage.js';

const headerContainer = document.getElementById('header-container');
const productsContainer = document.getElementById('products-container');
const loadingIndicator = document.getElementById('loading');
const filtersContainer = document.getElementById('filters');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');

let allProducts = [];
let currentView = 'home';

const renderProducts = (products) => {
    productsContainer.innerHTML = '';
    products.forEach(product => {
        const card = createProductCard(product, () => {
            if (currentView === 'favorites') {
                renderProducts(getFavorites());
            }
        });
        productsContainer.appendChild(card);
    });
};

const filterProducts = () => {
    const searchTerm = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    
    const productsToFilter = currentView === 'home' ? allProducts : getFavorites();
    
    const filtered = productsToFilter.filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(searchTerm);
        const matchesCategory = category === 'all' || p.category === category;
        return matchesSearch && matchesCategory;
    });
    
    renderProducts(filtered);
};

const navigate = async (view) => {
    currentView = view;
    loadingIndicator.classList.remove('hidden');
    productsContainer.innerHTML = '';
    filtersContainer.classList.add('hidden');
    
    if (view === 'home') {
        if (allProducts.length === 0) {
            allProducts = await fetchProducts();
            const categories = await fetchCategories();
            categories.forEach(cat => {
                const option = document.createElement('option');
                option.value = cat;
                option.textContent = cat;
                categoryFilter.appendChild(option);
            });
        }
        renderProducts(allProducts);
        filtersContainer.classList.remove('hidden');
    } else if (view === 'favorites') {
        renderProducts(getFavorites());
        filtersContainer.classList.remove('hidden');
    }
    
    loadingIndicator.classList.add('hidden');
};

headerContainer.appendChild(createHeader(navigate));
searchInput.addEventListener('input', filterProducts);
categoryFilter.addEventListener('change', filterProducts);

navigate('home');
