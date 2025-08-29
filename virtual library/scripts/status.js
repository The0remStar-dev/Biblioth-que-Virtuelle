import { livres } from "../data/books.js";

// Get book ID from URL
const params = new URLSearchParams(window.location.search);
const bookId = parseInt(params.get('id'), 10);

// Set checkbox to current status
const book = livres.find(livre => livre.id === bookId);
if (book) {
    document.getElementById('lu-status').checked = book.lu;
}

document.getElementById('button-submit-status').addEventListener('click', () => {
    changeStatus(livres, bookId);
    window.location.href = 'library.html';
});

function changeStatus(livres, bookId) {
    const lu = document.getElementById('lu-status').checked;
    const book = livres.find((livre) => livre.id === bookId);

    if (book) {
        book.lu = lu;
        localStorage.setItem('books', JSON.stringify(livres));
    }
}


