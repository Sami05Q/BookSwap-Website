const URLBook = new URLSearchParams(window.location.search);
const bookID = URLBook.get("id");


const selectBook = books.find(book => book.id === Number(bookID));

const noBook = document.getElementById("no-book-message");
const bookInfo = document.querySelector(".book-info");
if(!selectBook){
    noBook.style.display = "block";
    bookInfo.style.display = "none";
}
else{
    const bookTitle = document.getElementById("book-title");
    const bookCourse = document.getElementById("book-course");
    const bookEdition = document.getElementById("book-edition");
    const bookCondition = document.getElementById("book-condition");
    const bookAvailability = document.getElementById("book-availability");
    const bookPrice = document.getElementById("book-price");
    const bookDescription = document.getElementById("book-description");
    const bookImage = document.getElementById("book-image");
    const icon = document.querySelector(".detail-image img");

    bookTitle.textContent = selectBook.title;
    bookCourse.textContent = selectBook.course;
    bookEdition.textContent = selectBook.edition;
    bookCondition.textContent = selectBook.condition;
    bookAvailability.textContent = selectBook.availability;
    bookPrice.textContent = selectBook.price;
    bookDescription.textContent = selectBook.description || "No description provided.";

    

    if (selectBook.image) {
        bookImage.src = selectBook.image;
        bookImage.style.display = "block";
        icon.style.display = "none";
    }
    else {
        bookImage.style.display = "none";
        icon.style.display = "block";
    }

    const rentButton = document.getElementById("rent-button");
    const exchangeButton = document.getElementById("exchange-button");

    if (selectBook.availability === "Unavailable") {
    rentButton.disabled = true;
    exchangeButton.disabled = true;
    }

    rentButton.addEventListener("click", function(){
        window.location.href = `my-requests.html?id=${bookID}&action=rent`;
    });

    exchangeButton.addEventListener("click", function() {
        window.location.href = `my-requests.html?id=${bookID}&action=exchange`;
    });

  
}

