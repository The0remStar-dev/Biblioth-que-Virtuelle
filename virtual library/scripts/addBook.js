import { livres } from "../data/books.js";

class NewBook {
  constructor(titre, auteur, pages, image, lu, id) {
    this.titre = titre;
    this.auteur = auteur;
    this.pages = pages;
    this.image = image;
    this.lu = lu;
    this.id = id;
  }
}

const colorBooksImage = [
  { id: 'livres.red', imagess: 'images/books/livre.png' },
  { id: 'livres.purple', imagess: 'images/books/purpleBook.png' },
  { id: 'livres.green', imagess: 'images/books/greenBook.png' }
];

document.getElementById('button-submit-bb').addEventListener('click', (event) => {
  event.preventDefault();
  addBook(livres);
  window.location.href = 'library.html';
});

export function addBook(livres) {
  const titre = document.getElementById('titre').value;
  const auteur = document.getElementById('auteur').value;
  const pages = parseInt(document.getElementById('pages').value, 10);
  let image = document.getElementById('image').value;
  const lu = document.getElementById('lu').checked;
  const newId = livres.length ? Math.max(...livres.map(l => l.id)) + 1 : 1;

  // If no image provided, pick a random one from colorBooksImage
  if (!image) {
    const randomIndex = Math.floor(Math.random() * colorBooksImage.length);
    image = colorBooksImage[randomIndex].imagess;
  }

  const newBook = new NewBook(titre, auteur, pages, image, lu, newId);

  livres.push(newBook);
  localStorage.setItem('books', JSON.stringify(livres));
  console.log(livres);
  return livres;
}




