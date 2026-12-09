const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const message = document.getElementById("message");
const searchInput = document.getElementById("searchInput");

let students = [];


// Display message
function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}


// Fetch students from Flask
async function loadStudents() {

    try {

        const response = await fetch("/api/students");

        if (!response.ok) {
            throw new Error("Unable to load students");
        }

        students = await response.json();

        displayStudents(students);
        updateDashboard();

    } catch (error) {

        showMessage(error.message, "error");

    }
}


// Display student records
function displayStudents(data) {

    studentTable.replaceChildren();

    if (data.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 7;
        cell.textContent = "No student records found.";

        row.appendChild(cell);
        studentTable.appendChild(row);

        return;
    }

    data.forEach(student => {

        const row = document.createElement("tr");

        const values = [
            student.name,
            student.roll_no,
            `${student.total}/500`,
            `${student.average.toFixed(2)}%`,
            student.grade,
            student.result
        ];

        values.forEach((value, index) => {

            const cell = document.createElement("td");

            cell.textContent = value;

            if (index === 5) {
                cell.className =
                    student.result === "PASS" ? "pass" : "fail";
            }

            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        studentTable.appendChild(row);

    });

}


// Update dashboard statistics
function updateDashboard() {

    const total = students.length;

    const passed = students.filter(
        student => student.result === "PASS"
    ).length;

    const failed = total - passed;

    const average = total > 0
        ? students.reduce(
            (sum, student) => sum + student.average, 0
        ) / total
        : 0;

    document.getElementById("totalStudents").textContent = total;

    document.getElementById("passedStudents").textContent = passed;

    document.getElementById("failedStudents").textContent = failed;

    document.getElementById("classAverage").textContent =
        average.toFixed(2) + "%";

}


// Add new student
studentForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const data = {

        name: document.getElementById("name").value.trim(),

        roll_no: document.getElementById("roll_no").value.trim(),

        tamil: Number(document.getElementById("tamil").value),

        english: Number(document.getElementById("english").value),

        maths: Number(document.getElementById("maths").value),

        science: Number(document.getElementById("science").value),

        computer: Number(document.getElementById("computer").value)

    };

    try {

        const response = await fetch("/api/students", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Something went wrong");
        }

        showMessage(
            `${result.message} Grade: ${result.grade} | Result: ${result.result}`,
            "success"
        );

        studentForm.reset();

        await loadStudents();

    } catch (error) {

        showMessage(error.message, "error");

    }

});


// Delete student
async function deleteStudent(id) {

    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {

        const response = await fetch(`/api/students/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Delete failed");
        }

        showMessage(result.message, "success");

        await loadStudents();

    } catch (error) {

        showMessage(error.message, "error");

    }

}


// Search students
searchInput.addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const filteredStudents = students.filter(student =>

        student.name.toLowerCase().includes(searchValue) ||

        student.roll_no.toLowerCase().includes(searchValue)

    );

    displayStudents(filteredStudents);

});


// Load records when page opens
loadStudents();