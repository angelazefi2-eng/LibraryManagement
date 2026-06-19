<?php
include "db.php";

$title = $_POST['title'];
$author = $_POST['author'];
$year = $_POST['year'];

$sql = "INSERT INTO books(title,author,year_book)
VALUES('$title','$author','$year')";

$conn->query($sql);
?>