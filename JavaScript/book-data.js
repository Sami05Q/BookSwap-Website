const defaultBooks = [
    {id: 1, title: "Introduction to Programming", course: "CIS 120", category: "CS", edition: "2nd", condition: "Good", availability: "Available", price: 2},
    {id: 2, title: "Data Structures", course: "CS 253", category: "CS", edition: "3rd", condition: "New", availability: "Available", price: 3},
    {id: 3, title: "Computer Networks", course: "CS 332", category: "CS", edition: "1st", condition: "Used", availability: "Available", price: 4},
    {id: 4, title: "FrontEnd Programming", course: "BIT 381", category: "BIT", edition: "1st", condition: "Good", availability: "Available", price: 2},
    {id: 5, title: "Multi Media", course: "CS 281", category: "CS", edition: "3rd", condition: "Used", availability: "Available", price: 2},
    {id: 6, title: "Machine Learning", course: "DA 350", category: "DA", edition: "2nd", condition: "Used", availability: "Available", price: 4},
    {id: 7, title: "Mathematics", course: "Math 101", category: "MATH", edition: "3rd", condition: "Used", availability: "Available", price: 3},
    {id: 8, title: "BackEnd Programming", course: "BIT 481", category: "BIT", edition: "2nd", condition: "Good", availability: "Available", price: 2},
    {id: 9, title: "Computation", course: "CS 342", category: "CS", edition: "1st", condition: "Used", availability: "Available", price: 5},
    {id: 10, title: "Data Base", course: "CIS 260", category: "CIS", edition: "3rd", condition: "New", availability: "Available", price: 1}
];

let books = JSON.parse(localStorage.getItem("BooksKey")) || defaultBooks;