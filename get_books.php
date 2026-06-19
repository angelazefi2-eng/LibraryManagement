<?php
include "db.php";

$result = $conn->query("SELECT * FROM books");

while($row = $result->fetch_assoc()){
 echo "<li>".$row['title']." - ".$row['author']." - ".$row['year_book']."</li>";
}
?>