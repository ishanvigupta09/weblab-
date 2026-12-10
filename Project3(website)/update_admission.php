<?php

// Accept only POST requests
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    die("Invalid request method.");
}

require_once "db.php";

// Receive submitted data
$id = filter_input(INPUT_POST, "id", FILTER_VALIDATE_INT);

function clean($value) {
    return is_string($value) ? trim($value) : "";
}

$name = clean($_POST["student_name"] ?? "");
$roll = clean($_POST["roll_number"] ?? "");
$email = clean($_POST["email"] ?? "");
$mobile = clean($_POST["mobile"] ?? "");
$course = clean($_POST["course"] ?? "");
$gender = clean($_POST["gender"] ?? "");

// Validate ID
if (!$id || $id < 1) {
    die("Invalid admission ID.");
}

// Validate required fields
if (in_array("", [$name, $roll, $email, $mobile, $course, $gender], true)) {
    die("All fields are required.");
}

// Validate field lengths
if (strlen($name) > 100 || strlen($roll) > 30 || strlen($email) > 150) {
    die("Input exceeds the allowed length.");
}

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    die("Invalid email address.");
}

// Validate mobile number
if (!preg_match("/^[0-9]{10}$/", $mobile)) {
    die("Invalid mobile number.");
}

// Validate gender
if (!in_array($gender, ["Male", "Female"], true)) {
    die("Invalid gender.");
}

// Validate course
$courses = [
    "B.Tech Computer Science",
    "B.Tech Electronics",
    "B.Tech Civil",
    "B.Tech Mechanical",
    "B.Tech Electrical"
];

if (!in_array($course, $courses, true)) {
    die("Invalid course.");
}

try {

    // Update student record using prepared statement
    $stmt = $conn->prepare(
        "UPDATE admissions SET
        student_name = ?,
        roll_number = ?,
        email = ?,
        mobile = ?,
        course = ?,
        gender = ?
        WHERE id = ?"
    );

    // Bind values: six strings and one integer
    $stmt->bind_param(
        "ssssssi",
        $name,
        $roll,
        $email,
        $mobile,
        $course,
        $gender,
        $id
    );

    $stmt->execute();

    $stmt->close();
    $conn->close();

    // Redirect to admin page after updating
    header("Location: admin_admissions.php");
    exit();

} catch (mysqli_sql_exception $e) {

    die("Unable to update admission details.");

}