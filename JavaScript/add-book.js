const addBookForm = document.getElementById("add-book-form");

const bookTitle = document.getElementById("bookTitle");
const course = document.getElementById("course");
const edition = document.getElementById("edition");
const condition = document.getElementById("condition");
const price = document.getElementById("price");
const bookImage = document.getElementById("bookImage");
const description = document.getElementById("description");

addBookForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const titleValue = bookTitle.value;
    const courseValue = course.value.trim().toUpperCase().replace(/^([A-Z]+)\s*(\d+)$/, "$1 $2");
    const editionValue = edition.value;
    const conditionValue = condition.value;
    const priceValue = Number(price.value);
    const descriptionValue = description.value;
    const categoryValue = courseValue.trim().split(" ")[0].toUpperCase();
    const imageFile = bookImage.files[0];

    function saveBook(imageValue) {
    const newBook = {
        id: Date.now(),
        title: titleValue,
        course: courseValue,
        category: categoryValue,
        edition: editionValue,
        condition: conditionValue,
        availability: "Available",
        price: priceValue,
        description: descriptionValue,
        image: imageValue
    };

    books.push(newBook);
    localStorage.setItem("BooksKey", JSON.stringify(books));
    addBookForm.reset();
}

if (imageFile) {
    const reader = new FileReader();

    reader.onload = function() {
        saveBook(reader.result);
    };

    reader.readAsDataURL(imageFile);
}
else {
    saveBook("");
}

});