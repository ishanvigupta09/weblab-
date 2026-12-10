<?php
require_once "db.php";

// Retrieve all admission records
$stmt = $conn->prepare("SELECT * FROM admissions ORDER BY id");
$stmt->execute();
$result = $stmt->get_result();

// Prevent XSS attacks
function escape($value) {
    return htmlspecialchars((string)$value, ENT_QUOTES, "UTF-8");
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>GCET Jammu - Admin Admissions</title>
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

    <h1>Admin Admission Management</h1>

    <table border="1" cellpadding="10" cellspacing="0" width="100%">

        <tr>
            <th>ID</th>
            <th>Student Name</th>
            <th>Roll Number</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Course</th>
            <th>Gender</th>
            <th>Actions</th>
        </tr>

        <?php if ($result->num_rows > 0): ?>

            <?php while ($row = $result->fetch_assoc()): ?>

                <tr>
                    <td><?= escape($row["id"]) ?></td>
                    <td><?= escape($row["student_name"]) ?></td>
                    <td><?= escape($row["roll_number"]) ?></td>
                    <td><?= escape($row["email"]) ?></td>
                    <td><?= escape($row["mobile"]) ?></td>
                    <td><?= escape($row["course"]) ?></td>
                    <td><?= escape($row["gender"]) ?></td>

                    <td>

                        <!-- Edit admission record -->
                        <a href="edit_admission.php?id=<?= (int)$row['id'] ?>"
                           style="color: blue;">
                            Edit
                        </a>

                        <!-- Delete admission record with confirmation -->
                        <form action="delete_admission.php"
                              method="POST"
                              style="display: inline;"
                              onsubmit="return confirm('Are you sure you want to delete this record?');">

                            <input type="hidden" name="id"
                                   value="<?= (int)$row['id'] ?>">

                            <button type="submit"
                                    style="background-color: red; color: white; padding: 6px 12px; border: none; cursor: pointer;">
                                Delete
                            </button>

                        </form>

                    </td>
                </tr>

            <?php endwhile; ?>

        <?php else: ?>

            <tr>
                <td colspan="8">No admission records found.</td>
            </tr>

        <?php endif; ?>

    </table>

</section>

<footer>
    <p>GCET Jammu | Admission Management</p>
</footer>

</body>
</html>

<?php
$stmt->close();
$conn->close();
?>