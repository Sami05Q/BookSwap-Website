// BookSwap project - script.js
// This file works for all the pages of the website.
// I save the data in localStorage so it stays after refreshing the page.

// ---------- Default data ----------

/*let defaultBooks = [
    {
        id: "book-1",
        title: "Introduction to Programming",
        course: "CS101",
        edition: "2nd",
        condition: "Good",
        price: 2,
        description: "A textbook for introductory programming students.",
        image: "Images/Book-icon.png"
    },
    {
        id: "book-2",
        title: "Data Structures",
        course: "CS202",
        edition: "3rd",
        condition: "New",
        price: 3,
        description: "A textbook covering fundamental data structures.",
        image: "Images/Book-icon.png"
    },
    {
        id: "book-3",
        title: "Computer Networks",
        course: "CS303",
        edition: "1st",
        condition: "Used",
        price: 4,
        description: "An introduction to computer networking.",
        image: "Images/Book-icon.png"
    }
];

let defaultRequests = [
    {
        id: "request-1",
        bookId: "book-1",
        bookTitle: "Introduction to Programming",
        type: "Rent",
        date: "25/11/2026",
        status: "Pending"
    },
    {
        id: "request-2",
        bookId: "book-2",
        bookTitle: "Data Structures",
        type: "Exchange",
        date: "25/11/2026",
        status: "Approved"
    }
];

// ---------- localStorage functions ----------

function getBooks() {
    let data = localStorage.getItem("books");
    if (data === null) {
        return defaultBooks;
    }
    return JSON.parse(data);
}

function saveBooks(books) {
    localStorage.setItem("books", JSON.stringify(books));
}

function getRequests() {
    let data = localStorage.getItem("requests");
    if (data === null) {
        return defaultRequests;
    }
    return JSON.parse(data);
}

function saveRequests(requests) {
    localStorage.setItem("requests", JSON.stringify(requests));
}

// find one book by its id
function findBook(id) {
    let books = getBooks();
    for (let i = 0; i < books.length; i++) {
        if (books[i].id === id) {
            return books[i];
        }
    }
    return null;
}

// ---------- Browse Books page ----------

function showBooks() {
    let container = document.querySelector(".books-container");
    let searchText = document.getElementById("search").value.toLowerCase();
    let course = document.getElementById("course").value;
    let edition = document.getElementById("edition").value;
    let condition = document.getElementById("condition").value;

    let books = getBooks();
    let html = "";

    for (let i = 0; i < books.length; i++) {
        let book = books[i];

        // check the search and the filters
        let ok = true;
        if (book.title.toLowerCase().indexOf(searchText) === -1) {
            ok = false;
        }
        if (course !== "" && book.course !== course) {
            ok = false;
        }
        if (edition !== "" && book.edition !== edition) {
            ok = false;
        }
        if (condition !== "" && book.condition !== condition) {
            ok = false;
        }

        if (ok === true) {
            html += '<div class="book-card">';
            html += '<img src="' + book.image + '" alt="' + book.title + '">';
            html += "<h3>" + book.title + "</h3>";
            html += "<p>Course: " + book.course + "</p>";
            html += "<p>Edition: " + book.edition + " Edition</p>";
            html += "<p>Condition: " + book.condition + "</p>";
            html += "<p>Price: " + book.price + " JOD / day</p>";
            html += '<div class="buttons">';
            html += '<a href="book-details.html?id=' + book.id + '">View Details</a>';
            html += "</div>";
            html += "</div>";
        }
    }

    if (html === "") {
        html = "<p>No books match your search.</p>";
    }

    container.innerHTML = html;
}

function setupBrowsePage() {
    let container = document.querySelector(".books-container");
    if (container === null) {
        return; // this is not the browse page
    }

    document.getElementById("search").oninput = showBooks;
    document.getElementById("course").onchange = showBooks;
    document.getElementById("edition").onchange = showBooks;
    document.getElementById("condition").onchange = showBooks;
    document.querySelector(".search-input button").onclick = showBooks;

    showBooks();
}

// ---------- Add Book page ----------

function saveNewBook(title, course, edition, condition, price, description, image) {
    let books = getBooks();

    let newBook = {
        id: "book-" + Date.now(),
        title: title,
        course: course,
        edition: edition,
        condition: condition,
        price: price,
        description: description,
        image: image
    };

    books.push(newBook);
    saveBooks(books);
    alert("Your book has been added successfully.");
    document.querySelector("main form").reset();
}

function setupAddBookPage() {
    let form = document.querySelector("main form");
    if (form === null || document.getElementById("bookTitle") === null) {
        return; // this is not the add book page
    }

    form.onsubmit = function (event) {
        event.preventDefault();

        let title = document.getElementById("bookTitle").value;
        let course = document.getElementById("course").value;
        let edition = document.getElementById("edition").value;
        let condition = document.getElementById("condition").value;
        let priceText = document.getElementById("price").value;
        let description = document.getElementById("description").value;
        let imageFile = document.getElementById("bookImage").files[0];

        // validation
        if (title === "" || course === "" || edition === "" || condition === "" || priceText === "") {
            alert("Please fill in all the required fields.");
            return;
        }

        let price = Number(priceText);
        if (isNaN(price) || price < 0 || price > 10) {
            alert("Price must be between 0 and 10 JOD per day.");
            return;
        }

        course = course.toUpperCase();

        // if the user chose an image, read it first
        if (imageFile) {
            if (imageFile.size > 2000000) {
                alert("The image must be smaller than 2 MB.");
                return;
            }

            let reader = new FileReader();
            reader.onload = function () {
                saveNewBook(title, course, edition, condition, price, description, reader.result);
            };
            reader.readAsDataURL(imageFile);
        } else {
            saveNewBook(title, course, edition, condition, price, description, "Images/Book-icon.png");
        }
    };
}

// ---------- Book Details page ----------

function setupDetailsPage() {
    let details = document.querySelector(".details-contains");
    if (details === null) {
        return; // this is not the details page
    }

    // get the id from the link, example: book-details.html?id=book-1
    let params = new URLSearchParams(window.location.search);
    let id = params.get("id");

    let book = findBook(id);
    if (book === null) {
        book = getBooks()[0]; // if there is no id, show the first book
    }
    if (book === undefined) {
        details.innerHTML = "<p>No books available.</p>";
        return;
    }

    let info = details.querySelector(".book-info");
    let image = details.querySelector(".detail-image img");
    image.src = book.image;
    image.alt = book.title;

    let html = "<h2>" + book.title + "</h2>";
    html += "<p><b>Course:</b> " + book.course + "</p>";
    html += "<p><b>Edition:</b> " + book.edition + " Edition</p>";
    html += "<p><b>Condition:</b> " + book.condition + "</p>";
    html += "<p><b>Availability:</b> Available</p>";
    html += "<p><b>Rental Price:</b> " + book.price + " JOD per day</p>";
    html += "<p>" + book.description + "</p>";
    html += '<div class="buttons">';
    html += '<button id="rentBtn">Rent Book</button>';
    html += '<button id="exchangeBtn">Exchange Book</button>';
    html += "</div>";
    info.innerHTML = html;

    document.getElementById("rentBtn").onclick = function () {
        makeRequest(book, "Rent");
    };
    document.getElementById("exchangeBtn").onclick = function () {
        makeRequest(book, "Exchange");
    };
}

function makeRequest(book, type) {
    // I used prompt to get the information from the student
    let name = prompt("Enter your name:");
    if (name === null || name.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    let email = prompt("Enter your email:");
    if (email === null || email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        alert("Please enter a valid email.");
        return;
    }

    let duration = "";
    let exchangeBook = "";

    if (type === "Rent") {
        duration = Number(prompt("How many days do you want to rent the book?", "1"));
        if (isNaN(duration) || duration < 1 || duration > 365) {
            alert("The number of days must be between 1 and 365.");
            return;
        }
        let total = duration * book.price;
        alert("Estimated total: " + total + " JOD");
    } else {
        exchangeBook = prompt("What is the title of the book you want to offer?");
        if (exchangeBook === null || exchangeBook.trim() === "") {
            alert("Please enter the book title.");
            return;
        }
    }

    let newRequest = {
        id: "request-" + Date.now(),
        bookId: book.id,
        bookTitle: book.title,
        type: type,
        date: new Date().toLocaleDateString("en-GB"),
        status: "Pending",
        studentName: name,
        studentEmail: email,
        duration: duration,
        exchangeBook: exchangeBook
    };

    let requests = getRequests();
    requests.push(newRequest);
    saveRequests(requests);

    alert("Your request has been submitted successfully.");
}

// ---------- My Requests page ----------

function setupRequestsPage() {
    let table = document.getElementById("requestsTable");
    if (table === null) {
        return; // this is not the requests page
    }

    let requests = getRequests();

    // start with the header row, then add the requests
    let html = "<tr><th>Book Title</th><th>Request Type</th><th>Date</th><th>Status</th></tr>";

    for (let i = 0; i < requests.length; i++) {
        html += "<tr>";
        html += "<td>" + requests[i].bookTitle + "</td>";
        html += "<td>" + requests[i].type + "</td>";
        html += "<td>" + requests[i].date + "</td>";
        html += "<td>" + requests[i].status + "</td>";
        html += "</tr>";
    }

    table.innerHTML = html;
}

// ---------- Admin page ----------

function showAdminTable() {
    let table = document.getElementById("adminTable");
    let books = getBooks();
    let requests = getRequests();

    let html = "<tr><th>Title</th><th>Course</th><th>Condition</th><th>Price</th><th>Action</th></tr>";

    for (let i = 0; i < books.length; i++) {
        html += "<tr>";
        html += "<td>" + books[i].title + "</td>";
        html += "<td>" + books[i].course + "</td>";
        html += "<td>" + books[i].condition + "</td>";
        html += "<td>" + books[i].price + " JOD</td>";
        html += '<td><button onclick="removeBook(\'' + books[i].id + '\')">Remove</button></td>';
        html += "</tr>";
    }

    table.innerHTML = html;

    // count the pending requests
    let pending = 0;
    for (let i = 0; i < requests.length; i++) {
        if (requests[i].status === "Pending") {
            pending++;
        }
    }

    let stats = document.querySelectorAll(".stat-card p");
    if (stats.length >= 3) {
        stats[0].innerHTML = books.length;
        stats[1].innerHTML = requests.length;
        stats[2].innerHTML = pending;
    }
}

function removeBook(id) {
    let sure = confirm("Are you sure you want to remove this book?");
    if (sure === false) {
        return;
    }

    let books = getBooks();
    let newBooks = [];

    // keep all the books except the one we want to remove
    for (let i = 0; i < books.length; i++) {
        if (books[i].id !== id) {
            newBooks.push(books[i]);
        }
    }

    saveBooks(newBooks);
    showAdminTable();
}

function setupAdminPage() {
    let table = document.getElementById("adminTable");
    if (table === null) {
        return; // this is not the admin page
    }
    showAdminTable();
}

// ---------- Start ----------

window.onload = function () {
    // save the default data the first time the site is opened
    if (localStorage.getItem("books") === null) {
        saveBooks(defaultBooks);
    }
    if (localStorage.getItem("requests") === null) {
        saveRequests(defaultRequests);
    }

    setupBrowsePage();
    setupAddBookPage();
    setupDetailsPage();
    setupRequestsPage();
    setupAdminPage();
};*/
