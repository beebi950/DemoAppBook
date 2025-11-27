let books = [];

const imageUrl =
  "https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg";

const form = document.getElementById("bookForm");
const booksContainer = document.getElementById("booksContainer");
const filterCategory = document.getElementById("filterCategory");

form.addEventListener("submit", addBook);

function addBook(e) {
  e.preventDefault();

  let title = document.getElementById("title").value;
  let author = document.getElementById("author").value;
  let category = document.getElementById("category").value;

  let book = { title, author, category, imageUrl };

  books.push(book);
  renderBooks(books);

  form.reset();
}

function renderBooks(list) {
  booksContainer.innerHTML = "";

  list.forEach((book, index) => {
    let card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${book.imageUrl}" alt="book">
      <h3>${book.title}</h3>
      <p><b>Author:</b> ${book.author}</p>
      <p><b>Category:</b> ${book.category}</p>
      <button class="delete-btn" onclick="deleteBook(${index})">Delete</button>
    `;

    booksContainer.appendChild(card);
  });
}

function deleteBook(index) {
  books.splice(index, 1);
  applyFilter();
}

// Sorting
document.getElementById("sortAZ").onclick = () => {
  books.sort((a, b) => a.title.localeCompare(b.title));
  applyFilter();
};

document.getElementById("sortZA").onclick = () => {
  books.sort((a, b) => b.title.localeCompare(a.title));
  applyFilter();
};

// Filtering
filterCategory.addEventListener("change", applyFilter);

function applyFilter() {
  let value = filterCategory.value;

  if (value === "All") {
    renderBooks(books);
  } else {
    let filtered = books.filter((b) => b.category === value);
    renderBooks(filtered);
  }
}
