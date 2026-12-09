 Student Grade Analyzer

A full-stack web application developed using **Python Flask, HTML, CSS, JavaScript and SQLite** to analyze student academic performance.

 About the Project

The Student Grade Analyzer helps manage student marks and automatically calculates total marks, average percentage, grades and pass/fail results.

It provides an interactive dashboard to view student records and analyze academic performance.

 Features

- Add student details.
- Enter marks for five subjects.
- Automatically calculate total marks.
- Calculate average percentage.
- Assign grades automatically.
- Determine Pass/Fail status.
- Display student performance statistics.
- Search students by name or roll number.
- Delete student records.
- Store student information using SQLite.
- Validate marks and prevent invalid inputs.

 Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Frontend structure |
| CSS | Website styling |
| JavaScript | Frontend interactions |
| Python | Backend programming |
| Flask | Web framework |
| SQLite | Database management |

Project Structure

```text
Student-Grade-Analyzer/
│
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js
```
 ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd Student-Grade-Analyzer
```

### 3. Create a virtual environment

```bash
python -m venv venv
```

### 4. Activate the virtual environment

For Windows:

```bash
venv\Scripts\activate
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

### 6. Run the application

```bash
python app.py
```

### 7. Open in browser

```text
http://127.0.0.1:5000
```

## 📊 Grade Calculation

| Average Marks | Grade |
|---|---|
| 90–100 | A+ |
| 80–89 | A |
| 70–79 | B |
| 60–69 | C |
| 50–59 | D |
| Below 50 | E or F depending on pass status |

A student must score at least 35 marks in every subject to pass.

## 🎯 Learning Outcomes

Through this project, I practised:

- Python programming fundamentals.
- Conditional statements and loops.
- Functions and dictionaries.
- Flask backend development.
- HTML, CSS and JavaScript.
- SQLite database operations.
- Frontend and backend integration.
- Input validation and error handling.

# Developer

S Kishore

B.Tech – Information Technology

# Project Purpose

Developed as part of my Python internship learning experience at **Codomax Digital Solutions**.
