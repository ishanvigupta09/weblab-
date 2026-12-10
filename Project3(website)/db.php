<?php

$host = "localhost";
$username = "root";
$password = "";
$database = "college_db";

// Establish database connection
$conn = new mysqli($host, $username, $password, $database);

// Check connection
if ($conn->connect_error) {
    die("Connection failed");
}
?>