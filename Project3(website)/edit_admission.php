<?php
require_once "db.php";

// Receive student ID using GET
$id = filter_input(INPUT_GET, "id", FILTER_VALIDATE_INT);

if (!$id || $id < 1) {
    die("Invalid admission ID.");
}

// Retrieve selected student using prepared statement
$stmt = $conn->prepare("SELECT * FROM admissions WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();

$result = $stmt->get_result();
$student = $result->fetch_assoc();

if (!$student) {
    die("Student record not found.");
}

// Prevent XSS attacks
function escape($value) {
    return htmlspecialchars((string)$value, ENT_QUOTES, "UTF-8");
}

$courses = [
    "B.Tech Computer Science",
    "B.Tech Electronics",
    "B.Tech Civil",
    "B.Tech Mechanical",
    "B.Tech Electrical"
];

$stmt->close();
$conn->close();
?>

<!DOCTYPE html>
<html>
<head>
    <title>GCET Jammu - Edit Admission</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<nav>
    <h2>GCET Jammu</h2>
    <div>
        <a href="index3.html">Home</a>
        <a href="admission.html">Admission</a>
        <a href="admin_admissions.php">Manage Admissions</a>
    </div>
</nav>

<section class="page">

    <h1>Edit Student Admission</h1>

    <form action="update_admission.php" method="POST">

        <input type="hidden" name="id" value="<?= (int)$student['id'] ?>">

        <label>Student Name</label>
        <input type="text" name="student_name"
               value="<?= escape($student['student_name']) ?>"
               maxlength="100" required>

        <label>Roll Number</label>
        <input type="text" name="roll_number"
               value="<?= escape($student['roll_number']) ?>"
               maxlength="30" required>

        <label>Email</label>
        <input type="email" name="email"
               value="<?= escape($student['email']) ?>"
               maxlength="150" required>

        <label>Mobile Number</label>
        <input type="tel" name="mobile"
               value="<?= escape($student['mobile']) ?>"
               pattern="[0-9]{10}" maxlength="10" required>

        <label>Gender</label>
        <div class="inline">

            <label>
                <input type="radio" name="gender" value="Male"
                    <?= $student['gender'] === 'Male' ? 'checked' : '' ?>
                    required>
                Male
            </label>

            <label>
                <input type="radio" name="gender" value="Female"
                    <?= $student['gender'] === 'Female' ? 'checked' : '' ?>>
                Female
            </label>

        </div>

        <label>Course</label>

        <select name="course" required>

            <?php foreach ($courses as $course): ?>

                <option value="<?= escape($course) ?>"
                    <?= $student['course'] === $course ? 'selected' : '' ?>>

                    <?= escape($course) ?>

                </option>

            <?php endforeach; ?>

        </select>

        <div class="form-buttons">
            <input class="button" type="submit" value="Update Details">

            <a href="admin_admissions.php" class="button">
                Cancel
            </a>
        </div>

    </form>

</section>

<footer>
    <p>GCET Jammu | Edit Admission</p>
</footer>

</body>
</html>