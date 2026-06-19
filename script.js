function addBook() {

    let title = document.getElementById("title").value;
    let author = document.getElementById("author").value;
    let year = document.getElementById("year").value;

    fetch("add_book.php", {
        method: "POST",
        body: new URLSearchParams({
            title: title,
            author: author,
            year: year
        })
    });

    loadBooks();
}

function loadBooks() {

    fetch("get_books.php")
    .then(r => r.text())
    .then(data => {
        document.getElementById("bookList").innerHTML = data;
    });
}

window.onload = loadBooks;