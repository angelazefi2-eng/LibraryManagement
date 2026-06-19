# Library Management System

## Project Description

Library Management System is a simple web application developed for managing books in a library.

The application allows users to:

* Add new books
* Store book information in a MySQL database
* Display all books stored in the database

## Technologies Used

* HTML
* CSS
* JavaScript
* PHP
* MySQL (phpMyAdmin)
* XAMPP

## Database

Database Name:

```sql
librarydb
```

Table Name:

```sql
books
```

Table Structure:

| Field     | Type                           |
| --------- | ------------------------------ |
| id        | INT AUTO_INCREMENT PRIMARY KEY |
| title     | VARCHAR(100)                   |
| author    | VARCHAR(100)                   |
| year_book | INT                            |

## Features

* Add books to the database
* Retrieve books from the database
* Display books on the webpage
* Simple and user-friendly interface

## How to Run

1. Install XAMPP
2. Start Apache and MySQL
3. Create the database `librarydb`
4. Import or create the table `books`
5. Place the project folder inside:

```text
C:\xampp\htdocs\LibraryManagement
```

6. Open the browser and visit:

```text
http://localhost/LibraryManagement
```

## Author

Angela Zefi
