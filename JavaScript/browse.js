const searchInput = document.getElementById("search");
const searchButton = document.querySelector(".search-input button");

const courseFilter = document.getElementById("course");
const editionFilter = document.getElementById("edition");
const conditionFilter = document.getElementById("condition");
const priceFilter = document.getElementById("sort");

const booksContainer = document.querySelector(".books-container");


/////////


function displayBooks(booksToDisplay) {
    if (booksToDisplay.length === 0) {
    booksContainer.innerHTML = "<p>No books found matching your search.</p>";
    return;
}

    booksContainer.innerHTML = booksToDisplay.map(book => {

        return `
            <div class="book-card">

                <img src="Images/Book-icon.png" alt="${book.title}">

                <h3>${book.title}</h3>

                <p>Course: ${book.course}</p>

                <p>Edition: ${book.edition} Edition</p>

                <p>Condition: ${book.condition}</p>

                <p>Price: ${book.price} JOD</p>

                <div class="buttons">
                    <a href="book-details.html?id=${book.id}">View Details</a>
                </div>

            </div>`;

    }).join("");
}
displayBooks(books);

function applyFilter(){
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedCourse = courseFilter.value;
    const selectedEdition = editionFilter.value;
    const selectedCondition = conditionFilter.value;
    const selectedPrice = priceFilter.value;

    const result = books.filter(book => {return book.title.toLowerCase().includes(searchText) &&
        (selectedCourse === "" || book.category === selectedCourse) &&
        (selectedEdition === "" || book.edition === selectedEdition) &&
        (selectedCondition === "" || book.condition === selectedCondition);
    });

    if(selectedPrice === "Low")
            {result.sort((a,b)=> a.price - b.price);}
        else if(selectedPrice === "High")
            {result.sort((a,b)=> b.price - a.price);}

    displayBooks(result);
};


//searchButton.addEventListener("click", applyFilter);
searchInput.addEventListener("input", applyFilter);
courseFilter.addEventListener("change", applyFilter);
editionFilter.addEventListener("change", applyFilter);
conditionFilter.addEventListener("change", applyFilter);
priceFilter.addEventListener("change", applyFilter);