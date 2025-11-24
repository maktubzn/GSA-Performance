// This file contains the functionality for the GSA Performance website, including event listeners for user interactions.

document.addEventListener('DOMContentLoaded', () => {
    const searchButton = document.querySelector('[data-open]');
    const closeButton = document.querySelector('[data-close]');
    const modalBackground = document.querySelector('.modal-bg');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const resultsDiv = document.getElementById('results');

    // Open the search modal
    searchButton.addEventListener('click', () => {
        modalBackground.style.display = 'flex';
        searchInput.focus();
    });

    // Close the search modal
    closeButton.addEventListener('click', () => {
        modalBackground.style.display = 'none';
        searchInput.value = '';
        resultsDiv.innerHTML = '';
    });

    // Handle search functionality
    searchBtn.addEventListener('click', () => {
        const query = searchInput.value.trim();
        if (query) {
            // Simulate search results (replace with actual search logic)
            resultsDiv.innerHTML = `<p>Resultados para "${query}":</p><ul><li>Produto 1</li><li>Produto 2</li><li>Produto 3</li></ul>`;
        } else {
            resultsDiv.innerHTML = '<p>Por favor, insira um termo de busca.</p>';
        }
    });

    // Close modal when clicking outside of it
    modalBackground.addEventListener('click', (event) => {
        if (event.target === modalBackground) {
            modalBackground.style.display = 'none';
            searchInput.value = '';
            resultsDiv.innerHTML = '';
        }
    });
});