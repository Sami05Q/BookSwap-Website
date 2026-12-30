const adminRequestsContainer = document.getElementById("admin-requests-container");
const adminBooksContainer = document.getElementById("admin-books-container");
books.forEach(book => {
    adminBooksContainer.innerHTML += `
        <tr>
            <td>${book.title}</td>
            <td>${book.course}</td>
            <td>${book.condition}</td>
            <td>${book.price} JOD</td>
            <td>
                <button class="remove-btn" onclick="removeBook(${book.id})">Remove</button>
            </td>
        </tr>
    `;
});

let requests = localStorage.getItem("RequestKey");

if (requests === null) {
    requests = [];
}
else {
    requests = JSON.parse(requests);
}

const totalBooks = document.getElementById("total-books");
const totalRequests = document.getElementById("total-requests");
const pendingRequests = document.getElementById("pending-requests");

totalBooks.textContent = books.length;
totalRequests.textContent = requests.length;

pendingRequests.textContent = requests.filter(request => request.status === "Pending").length;

requests.forEach(request => {
    adminRequestsContainer.innerHTML += `
        <tr>
            <td>${request.title}</td>
            <td>${request.action}</td>
            <td>${request.date}</td>
            <td>${request.status}</td>
            <td>
                <button class="approve-btn" onclick="updateStatus(${request.id}, 'Approved')">Approve</button>
                <button class="reject-btn" onclick="updateStatus(${request.id}, 'Rejected')">Reject</button>
            </td>
        </tr>`;
});


function updateStatus(requestID, newStatus) {

    const selectedRequest = requests.find(request => request.id === requestID);

    if (selectedRequest.status !== "Pending") {return;}

    selectedRequest.status = newStatus;

    if (newStatus === "Approved") {

        const selectedBook = books.find(book => book.id === selectedRequest.bookID);

        selectedBook.availability = "Unavailable";

        localStorage.setItem("BooksKey", JSON.stringify(books));
    }

    localStorage.setItem("RequestKey", JSON.stringify(requests));

    location.reload();
}

function removeBook(bookID) {

    books = books.filter(book => book.id !== bookID);

    localStorage.setItem("BooksKey", JSON.stringify(books));

    location.reload();
}