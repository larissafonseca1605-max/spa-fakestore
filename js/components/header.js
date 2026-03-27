import { getTheme, saveTheme } from '../utils/storage.js';

export const createHeader = (onNavigate) => {
    const header = document.createElement('div');
    header.style.display = 'contents';
    header.innerHTML = `
        <h1>Fake Store</h1>
        <nav>
            <a id="nav-home">Produtos</a>
            <a id="nav-favorites">Favoritos</a>
            <a id="theme-toggle">Tema</a>
        </nav>
    `;
    
    header.querySelector('#nav-home').addEventListener('click', () => onNavigate('home'));
    header.querySelector('#nav-favorites').addEventListener('click', () => onNavigate('favorites'));
    
    const themeToggle = header.querySelector('#theme-toggle');
    themeToggle.addEventListener('click', () => {
        const currentTheme = getTheme();
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        saveTheme(newTheme);
        document.body.classList.toggle('dark-mode', newTheme === 'dark');
    });
    
    // Inicializar tema
    if (getTheme() === 'dark') document.body.classList.add('dark-mode');
    
    return header;
};
