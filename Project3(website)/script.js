document.addEventListener("DOMContentLoaded", function () {

    console.log("College Website JavaScript Loaded Successfully!");

    // Mobile Navigation
    const menuBtn = document.getElementById("menuBtn");
    const navbar = document.getElementById("navbar");

    if (menuBtn && navbar) {
        menuBtn.addEventListener("click", function () {
            navbar.classList.toggle("active");
        });
    }
// Show/Hide College Information
const infoBtn = document.getElementById("infoBtn");
const collegeInfo = document.getElementById("collegeInfo");

if (infoBtn && collegeInfo) {
    infoBtn.addEventListener("click", function () {
        if (collegeInfo.style.display === "none") {
            collegeInfo.style.display = "block";
            infoBtn.textContent = "Show Less";
        } else {
            collegeInfo.style.display = "none";
            infoBtn.textContent = "Show More Information";
        }
    });
}
    // Login Form Validation
    
    // Login Form Validation
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        const students = [
            {
                username: "ishanvi",
                password: "123",
                name: "Ishanvi",
                roll: "16",
                branch: "Computer Science & Engineering",
                semester: "3rd",
                email: "ishanvi@gmail.com",
                phone: "9000000001",
                courses: 6,
                averageMarks: "84%",
                sgpa: "8.6",
                attendance: "94%"
            },

            {
                username: "pearl",
                password: "456",
                name: "Pearl",
                roll: "13",
                branch: "Electronics & Communication Engineering",
                semester: "3rd",
                email: "pearl@gmail.com",
                phone: "9000000002",
                courses: 6,
                averageMarks: "78%",
                sgpa: "8.2",
                attendance: "91%"
            },

            {
                username: "anika",
                password: "789",
                name: "Anika",
                roll: "9",
                branch: "Information Technology",
                semester: "3rd",
                email: "anika@gmail.com",
                phone: "9000000003",
                courses: 6,
                averageMarks: "86%",
                sgpa: "8.9",
                attendance: "96%"
            }
        ];

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const username = document.getElementById("username").value.trim().toLowerCase();
            const password = document.getElementById("password").value;
            const message = document.getElementById("loginMessage");

            const student = students.find(function (s) {
                return s.username === username &&
                       s.password === password;
            });

            if (student) {

             sessionStorage.setItem("loggedInStudent", JSON.stringify(student));

                message.textContent = "Login successful! Welcome " + student.name;
                message.style.color = "green";

                setTimeout(function () {
                    window.location.href = "dashboard.html";
                }, 1000);

            } else {

                message.textContent = "Invalid username or password!";
                message.style.color = "red";

            }

        });
    }
    // Display Logged-in Student Details
    const studentData = sessionStorage.getItem("loggedInStudent");

    if (document.getElementById("welcomeName")) {

        if (!studentData) {
            window.location.href = "login.html";
        } else {

            const student = JSON.parse(studentData);

            document.getElementById("welcomeName").textContent = student.name;
            document.getElementById("rollNumber").textContent = student.roll;
            document.getElementById("branch").textContent = student.branch;
            document.getElementById("semester").textContent = student.semester;

            document.getElementById("dashboardStudentName").textContent = student.name;
            document.getElementById("personalRoll").textContent = student.roll;
            document.getElementById("personalBranch").textContent = student.branch;
            document.getElementById("personalSemester").textContent = student.semester;
            document.getElementById("studentEmail").textContent = student.email;
            document.getElementById("studentPhone").textContent = student.phone;

            document.getElementById("totalCourses").textContent = student.courses;
            document.getElementById("averageMarks").textContent = student.averageMarks;
            document.getElementById("sgpa").textContent = student.sgpa;
            document.getElementById("attendance").textContent = student.attendance;

        }
    }
    // Admission Form Validation
   // Admission Form Validation
const admissionForm = document.getElementById("admissionForm");

if (admissionForm) {
    admissionForm.addEventListener("submit", function (event) {

        const name = document.getElementById("studentName").value.trim();
        const roll = document.getElementById("rollNumber").value.trim();
        const email = document.getElementById("email").value.trim();
        const dob = document.getElementById("dob").value;
        const phone = document.getElementById("phone").value.trim();
        const course = document.getElementById("course").value;
        const address = document.getElementById("address").value.trim();
        const gender = document.querySelector('input[name="gender"]:checked');

        if (!name || !roll || !email || !dob || !phone || !course || !address) {
            event.preventDefault();
            alert("Please fill all required fields!");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            event.preventDefault();
            alert("Please enter a valid email address!");
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            event.preventDefault();
            alert("Please enter a valid 10-digit mobile number!");
            return;
        }

        if (!gender) {
            event.preventDefault();
            alert("Please select your gender!");
            return;
        }

        if (new Date(dob) >= new Date()) {
            event.preventDefault();
            alert("Please enter a valid date of birth!");
            return;
        }

        // Valid form data is automatically submitted to PHP.
    });
}
    // Course Search
    const courseSearch = document.getElementById("courseSearch");
    const courseTable = document.getElementById("courseTable");

    if (courseSearch && courseTable) {
        courseSearch.addEventListener("input", function () {
            const searchValue = this.value.toLowerCase();
            const rows = courseTable.querySelectorAll("tr");

            rows.forEach(function (row, index) {
                if (index === 0) return;

                const courseDetails = row.textContent.toLowerCase();
                row.style.display = courseDetails.includes(searchValue) ? "" : "none";
            });
        });
    }

    // Faculty Search
    const facultySearch = document.getElementById("facultySearch");
    const facultyGrid = document.getElementById("facultyGrid");
    const noFaculty = document.getElementById("noFaculty");

    if (facultySearch && facultyGrid) {
        const facultyCards = facultyGrid.querySelectorAll(".card");

        facultySearch.addEventListener("input", function () {
            const searchValue = this.value.toLowerCase();
            let found = 0;

            facultyCards.forEach(function (card) {
                const facultyDetails = card.textContent.toLowerCase();

                if (facultyDetails.includes(searchValue)) {
                    card.style.display = "";
                    found++;
                } else {
                    card.style.display = "none";
                }
            });

            if (noFaculty) {
                noFaculty.style.display = found === 0 ? "block" : "none";
            }
        });
    }

    // Gallery Image Slideshow
    const galleryImages = document.querySelectorAll(".gallery-slide");
    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");

    let currentImage = 0;

    function showImage(index) {
        if (galleryImages.length === 0) return;

        galleryImages.forEach(function (image) {
            image.style.display = "none";
        });

        currentImage = (index + galleryImages.length) % galleryImages.length;
        galleryImages[currentImage].style.display = "block";
    }

    if (galleryImages.length > 0) {
        showImage(0);
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", function () {
            showImage(currentImage + 1);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", function () {
            showImage(currentImage - 1);
        });
    }

    // Add and Search Students
    const studentForm = document.getElementById("studentForm");
    const studentList = document.getElementById("studentList");
    const studentSearch = document.getElementById("studentSearch");

    if (studentList) {
        if (studentSearch) {
            studentSearch.addEventListener("input", function () {
                const searchValue = this.value.toLowerCase();
                const rows = studentList.querySelectorAll("tr");

                rows.forEach(function (row) {
                    const studentData = row.textContent.toLowerCase();
                    row.style.display = studentData.includes(searchValue) ? "" : "none";
                });
            });
        }

        if (studentForm) {
            studentForm.addEventListener("submit", function (event) {
                event.preventDefault();

                const name = document.getElementById("newStudentName").value.trim();
                const roll = document.getElementById("newStudentRoll").value.trim();
                const branch = document.getElementById("newStudentBranch").value.trim();
                const semester = document.getElementById("newStudentSemester").value.trim();

                if (!name || !roll || !branch || !semester) {
                    alert("Please fill all fields!");
                    return;
                }

                const existingRows = studentList.querySelectorAll("tr");

                for (const row of existingRows) {
                    if (row.cells[1].textContent.trim() === roll) {
                        alert("Roll number already exists!");
                        return;
                    }
                }

                const newRow = document.createElement("tr");

                [name, roll, branch, semester].forEach(function (value) {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    newRow.appendChild(cell);
                });

                studentList.appendChild(newRow);
                studentForm.reset();

                alert("Student added successfully!");
            });
        }
    }
// Display Current Date and Time
const dateTimeElement = document.getElementById("currentDateTime");

function updateDateTime() {
    if (dateTimeElement) {
        dateTimeElement.textContent = new Date().toLocaleString();
    }
}

updateDateTime();
setInterval(updateDateTime, 1000);
    // Results Search and Calculation
    const resultSearch = document.getElementById("resultSearch");
    const resultTable = document.getElementById("resultTable");

    if (resultTable) {
        const resultRows = Array.from(resultTable.querySelectorAll("tr")).slice(1);

        if (resultSearch) {
            resultSearch.addEventListener("input", function () {
                const searchValue = this.value.toLowerCase();

                resultRows.forEach(function (row) {
                    const semester = row.cells[0].textContent.toLowerCase();
                    row.style.display = semester.includes(searchValue) ? "" : "none";
                });
            });
        }

        const sgpaValues = resultRows.map(row => parseFloat(row.cells[1].textContent));
        const percentageValues = resultRows.map(row => parseFloat(row.cells[2].textContent));

        if (sgpaValues.length > 0 && percentageValues.length > 0) {
            const averageSGPA = (
                sgpaValues.reduce((a, b) => a + b, 0) / sgpaValues.length
            ).toFixed(2);

            const averagePercentage = (
                percentageValues.reduce((a, b) => a + b, 0) / percentageValues.length
            ).toFixed(2);

            const sgpaDisplay = document.getElementById("averageSGPA");
            const percentageDisplay = document.getElementById("averagePercentage");

            if (sgpaDisplay) sgpaDisplay.textContent = averageSGPA;
            if (percentageDisplay) percentageDisplay.textContent = averagePercentage + "%";
        }
    }

    // Dashboard Date and Time
    const dateTime = document.getElementById("currentDateTime");

    if (dateTime) {
        function updateDateTime() {
            const now = new Date();

            dateTime.textContent = now.toLocaleString("en-IN", {
                dateStyle: "full",
                timeStyle: "medium"
            });
        }

        updateDateTime();
        setInterval(updateDateTime, 1000);
    }

    // Dashboard Card Details
    window.showCardDetails = function (message) {
        const details = document.getElementById("cardDetails");

        if (details) {
            details.textContent = message;
        }
    };

    // Notice Search
    const noticeSearch = document.getElementById("noticeSearch");
    const noticeList = document.getElementById("noticeList");
    const noNotice = document.getElementById("noNotice");

    if (noticeSearch && noticeList) {
        const notices = noticeList.querySelectorAll("li");

        noticeSearch.addEventListener("input", function () {
            const searchValue = this.value.toLowerCase();
            let found = 0;

            notices.forEach(function (notice) {
                if (notice.textContent.toLowerCase().includes(searchValue)) {
                    notice.style.display = "";
                    found++;
                } else {
                    notice.style.display = "none";
                }
            });

            if (noNotice) {
                noNotice.style.display = found === 0 ? "block" : "none";
            }
        });
    }

    // Profile Editing
    const profileForm = document.getElementById("profileForm");

    if (profileForm) {
        const savedName = localStorage.getItem("profileName");
        const profileName = document.getElementById("profileName");

        if (savedName && profileName) {
            profileName.value = savedName;
        }

        profileForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = profileName?.value.trim();

            if (!name) {
                alert("Please enter your name!");
                return;
            }

            localStorage.setItem("profileName", name);
            alert("Profile updated successfully!");
        });
    }

    // Dark Mode
    const darkModeBtn = document.getElementById("darkModeBtn");

    function updateDarkModeButton() {
        if (darkModeBtn) {
            const isDark = document.body.classList.contains("dark-mode");
            darkModeBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
        }
    }

    if (localStorage.getItem("collegeTheme") === "dark") {
        document.body.classList.add("dark-mode");
    }

    updateDarkModeButton();

    if (darkModeBtn) {
        darkModeBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");

            const theme = document.body.classList.contains("dark-mode") ? "dark" : "light";

            localStorage.setItem("collegeTheme", theme);
            updateDarkModeButton();
        });
    }

    // Current Date
    const currentDate = document.getElementById("currentDate");

    if (currentDate) {
        currentDate.textContent = new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }

    // Back to Top
    const topBtn = document.getElementById("topBtn");

    if (topBtn) {
        topBtn.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // Contact Form
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            alert("Thank you! Your message has been submitted.");
            contactForm.reset();
        });
    }
// Logout Functionality

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        sessionStorage.removeItem("loggedInStudent");
        window.location.href = "login.html";
    });
}
// Student Marks Calculator

const marksCalculatorForm = document.getElementById("marksForm");

if (marksCalculatorForm) {

    marksCalculatorForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let marks = [];

        for (let i = 1; i <= 5; i++) {
            let value = document.getElementById("subject" + i).value;

            if (value === "" || Number(value) < 0 || Number(value) > 100) {
                alert("Please enter marks between 0 and 100 in all subjects.");
                return;
            }

            marks.push(Number(value));
        }

        let total = marks.reduce((sum, mark) => sum + mark, 0);
        let percentage = total / 5;
        let grade;

        if (percentage >= 90) {
            grade = "A+";
        } else if (percentage >= 80) {
            grade = "A";
        } else if (percentage >= 70) {
            grade = "B";
        } else if (percentage >= 60) {
            grade = "C";
        } else if (percentage >= 40) {
            grade = "D";
        } else {
            grade = "F";
        }

        document.getElementById("marksResult").innerHTML =
            "<h2>Your Result</h2>" +
            "<p>Total Marks: " + total + " / 500</p>" +
            "<p>Percentage: " + percentage.toFixed(2) + "%</p>" +
            "<p>Grade: " + grade + "</p>";
    });
}
});