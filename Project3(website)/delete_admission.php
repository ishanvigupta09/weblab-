<?php

// Accept only POST requests
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    die("Invalid request method.");
}

// Receive and validate student ID
$id = filter_input(INPUT_POST, "id", FILTER_VALIDATE_INT);

if (!$id || $id < 1) {
    die("Invalid admission ID.");
}

require_once "db.php";

try {

    // Delete the selected record using a prepared statement
    $stmt = $conn->prepare(
        "DELETE FROM admissions WHERE id = ?"
    );

    $stmt->bind_param("i", $id);
    $stmt->execute();

    $stmt->close();
    $conn->close();

    // Return to the admin page
    header("Location: admin_admissions.php");
    exit();

} catch (mysqli_sql_exception $e) {
    die("Unable to delete admission record.");
}