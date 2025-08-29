import {livres} from '../data/books.js'

books();

function books(){
    let html =''
    livres.forEach(book => {
        html+= `
        <div class="book-card">
            <img src="${book.image}" alt="${book.titre}">
            <div class="book-info">
                <h2>${book.titre}</h2>
                <p>Auteur: ${book.auteur}</p>
                <p>Pages: ${book.pages}</p>
                <p class="status">${book.lu ? "Lu" : "Non lu"}</p>
            </div>
            <button class="button button-status" data-id="${book.id}">Changer statut</button>
        </div>
        `
    });
    document.querySelector('.library').innerHTML = html;

    // Add event listeners to all "Changer statut" buttons
    document.querySelectorAll('.button-status').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const bookId = btn.getAttribute('data-id');
            window.location.href = `changeStatue.html?id=${bookId}`;
        });
    });
}

function clear(){
    localStorage.clear()
}




