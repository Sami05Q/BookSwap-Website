const URLBook = new URLSearchParams(window.location.search);
const bookID = URLBook.get("id");
const action = URLBook.get("action");

const selectedBook = books.find(book => book.id === Number(bookID));
const requestsContainer = document.getElementById("requests-container");

//reading
let requests = localStorage.getItem("RequestKey"); //read as string

if (requests === null) {
    requests = [];
}
else {
    requests = JSON.parse(requests); //from string to array
}


if (selectedBook && (action=="rent" || action=="exchange")){
    const newRequest= {id:Date.now() , bookID:selectedBook.id , title:selectedBook.title , course:selectedBook.course , 
        action:action , status:"Pending" , date:new Date().toLocaleDateString("en-GB")};
    //adding request
    requests.push(newRequest);

    //saving
    localStorage.setItem("RequestKey", JSON.stringify(requests)); //from array to string
    history.replaceState(null, "", window.location.pathname);
}


requestsContainer.innerHTML = "";
//Table
requests.forEach(request => {
    requestsContainer.innerHTML +=
    `<tr>
        <td>${request.title}</td>
        <td>${request.action}</td>
        <td>${request.date}</td>
        <td>${request.status}</td>
    </tr>`
});