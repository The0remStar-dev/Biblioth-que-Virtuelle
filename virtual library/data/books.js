
export let livres = JSON.parse(localStorage.getItem('books')) || [
     {id: 1, titre: "1984", auteur: "George Orwell", pages: 328, lu: true, image: 'images/books/1984.jpg'  },
     {id:2, titre: "Le Petit Prince", auteur: "Antoine de Saint-Exupéry", pages: 96, lu: false,image:'images/books/petitPrince.jpg' },
     {id:3, titre: "Harry Potter à l'école des sorciers", auteur: "J.K. Rowling", pages: 309, lu: true,image:'images/books/harryPotter.jpg' },
     {id:4, titre: "L'Étranger", auteur: "Albert Camus", pages: 123, lu: false,image:'images/books/letranger albert camus.jpg' },
 {id:5, titre: "Les Misérables", auteur: "Victor Hugo", pages: 1456, lu: true,image:'images/books/miserables.jpg' }
];


console.log(livres);
