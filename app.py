from flask import Flask, render_template, request, jsonify
import sqlite3
import os

app = Flask(__name__)

DATABASE = os.path.join(app.root_path, "database.db")

SUBJECTS = ["Tamil", "English", "Maths", "Science", "Computer"]


# Database connection
def get_db_connection():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


# Create database
def initialize_database():
    conn = get_db_connection()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS students (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            roll_no TEXT NOT NULL UNIQUE,
            tamil INTEGER NOT NULL,
            english INTEGER NOT NULL,
            maths INTEGER NOT NULL,
            science INTEGER NOT NULL,
            computer INTEGER NOT NULL,
            total INTEGER NOT NULL,
            average REAL NOT NULL,
            grade TEXT NOT NULL,
            result TEXT NOT NULL
        )
    """)

    conn.commit()
    conn.close()


# Grade calculation
def calculate_grade(average, passed):

    if not passed:
        return "F"

    if average >= 90:
        return "A+"
    elif average >= 80:
        return "A"
    elif average >= 70:
        return "B"
    elif average >= 60:
        return "C"
    elif average >= 50:
        return "D"
    else:
        return "E"


# Home page
@app.route("/")
def home():
    return render_template("index.html")


# Get all students
@app.route("/api/students", methods=["GET"])
def get_students():

    conn = get_db_connection()

    students = conn.execute(
        "SELECT * FROM students ORDER BY id DESC"
    ).fetchall()

    conn.close()

    return jsonify([dict(student) for student in students])


# Add student
@app.route("/api/students", methods=["POST"])
def add_student():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid request data"}), 400

    name = str(data.get("name", "")).strip()
    roll_no = str(data.get("roll_no", "")).strip()

    if not name or not roll_no:
        return jsonify({
            "error": "Name and roll number are required"
        }), 400

    marks = {}

    for subject in SUBJECTS:

        value = data.get(subject.lower())

        if isinstance(value, bool) or not isinstance(value, int):
            return jsonify({
                "error": f"Enter valid marks for {subject}"
            }), 400

        if value < 0 or value > 100:
            return jsonify({
                "error": f"{subject} marks must be between 0 and 100"
            }), 400

        marks[subject.lower()] = value

    total = sum(marks.values())
    average = total / 5

    passed = all(mark >= 35 for mark in marks.values())

    result = "PASS" if passed else "FAIL"

    grade = calculate_grade(average, passed)

    conn = get_db_connection()

    try:

        conn.execute("""
            INSERT INTO students
            (name, roll_no, tamil, english, maths,
             science, computer, total, average, grade, result)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            name,
            roll_no,
            marks["tamil"],
            marks["english"],
            marks["maths"],
            marks["science"],
            marks["computer"],
            total,
            average,
            grade,
            result
        ))

        conn.commit()

    except sqlite3.IntegrityError:

        conn.close()

        return jsonify({
            "error": "Roll number already exists"
        }), 409

    conn.close()

    return jsonify({
        "message": "Student added successfully!",
        "total": total,
        "average": round(average, 2),
        "grade": grade,
        "result": result
    }), 201


# Delete student
@app.route("/api/students/<int:student_id>", methods=["DELETE"])
def delete_student(student_id):

    conn = get_db_connection()

    cursor = conn.execute(
        "DELETE FROM students WHERE id = ?",
        (student_id,)
    )

    conn.commit()
    conn.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Student not found"}), 404

    return jsonify({
        "message": "Student deleted successfully!"
    })


if __name__ == "__main__":

    initialize_database()

    app.run(debug=True)