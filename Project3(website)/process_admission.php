<?php

// Accept only POST requests
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    die("Invalid request method.");
}

// Receive and sanitize input
function clean($value) {
    return is_string($value) ? trim($value) : "";
}

// Prevent XSS when displaying data
function escape($value) {
    return htmlspecialchars($value, ENT_QUOTES, "UTF-8");
}

// Receive form data using $_POST
$name = clean($_POST["student_name"] ?? "");
$roll = clean($_POST["roll_number"] ?? "");
$email = clean($_POST["email"] ?? "");
$mobile = clean($_POST["mobile"] ?? "");
$course = clean($_POST["course"] ?? "");
$gender = clean($_POST["gender"] ?? "");
$dob = clean($_POST["dob"] ?? "");
$address = clean($_POST["address"] ?? "");

// Store validation errors
$errors = [];

// Validate required fields
if (in_array("", [$name, $roll, $email, $mobile,
                  $course, $gender, $dob, $address], true)) {
    $errors[] = "Please fill all required fields.";
}

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = "Invalid email address.";
}

// Validate mobile number
if (!preg_match("/^[0-9]{10}$/", $mobile)) {
    $errors[] = "Enter a valid 10-digit mobile number.";
}

// Validate gender
if (!in_array($gender, ["Male", "Female"], true)) {
    $errors[] = "Please select a valid gender.";
}

// Validate date of birth
$date = DateTime::createFromFormat("!Y-m-d", $dob);

if (!$date || $date->format("Y-m-d") !== $dob
    || $date >= new DateTime("today")) {
    $errors[] = "Invalid date of birth.";
}

// Validate selected course
$courses = [
    "B.Tech Computer Science",
    "B.Tech Electronics",
    "B.Tech Civil",
    "B.Tech Mechanical",
    "B.Tech Electrical"
];

if (!in_array($course, $courses, true)) {
    $errors[] = "Please select a valid course.";
}
// Insert data only if validation is successful
if (empty($errors)) {

    require_once "db.php";

    try {
        // Prepare the SQL query
        $stmt = $conn->prepare(
            "INSERT INTO admissions
            (student_name, roll_number, email, mobile, course, gender)
            VALUES (?, ?, ?, ?, ?, ?)"
        );

        // Bind student details to the placeholders
        $stmt->bind_param(
            "ssssss",
            $name,
            $roll,
            $email,
            $mobile,
            $course,
            $gender
        );

        // Execute the SQL query
        if (!$stmt->execute()) {
            $errors[] = "Unable to save admission details.";
        }

        $stmt->close();

    } catch (mysqli_sql_exception $e) {
        $errors[] = "Unable to save admission details.";
    }

    $conn->close();
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Admission Status - GCET Jammu</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<section class="page">

<?php if (!empty($errors)): ?>

    <h1 style="color: red;">Submission Failed</h1>

    <ul>
        <?php foreach ($errors as $error): ?>
            <li><?php echo escape($error); ?></li>
        <?php endforeach; ?>
    </ul>

    <a href="admission.html">Back to Admission Form</a>

<?php else: ?>

    <h1 style="color: green;">Form Submitted Successfully!</h1>

    <p><b>Student Name:</b> <?= escape($name) ?></p>
    <p><b>Roll Number:</b> <?= escape($roll) ?></p>
    <p><b>Email:</b> <?= escape($email) ?></p>
    <p><b>Mobile:</b> <?= escape($mobile) ?></p>
    <p><b>Course:</b> <?= escape($course) ?></p>
    <p><b>Gender:</b> <?= escape($gender) ?></p>
    <p><b>Date of Birth:</b> <?= escape($dob) ?></p>
    <p><b>Address:</b> <?= escape($address) ?></p>

    <a href="admission.html">Back to Admission Form</a>

<?php endif; ?>

</section>

</body>
</html>