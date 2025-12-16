let students = JSON.parse(localStorage.getItem("students")) || [];
let studentId = students.length ? students[students.length - 1].id + 1 : 1;

const form = document.getElementById("studentForm");
const nameInput = document.getElementById("nameInput");
const gradeInput = document.getElementById("gradeInput");
const studentList = document.getElementById("studentList");
const averageGradeEl = document.getElementById("averageGrade");
const errorMsg = document.getElementById("errorMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const grade = Number(gradeInput.value);

  if (name === "" || isNaN(grade) || grade < 0 || grade > 100) {
    errorMsg.textContent = "Enter a valid name and grade (0–100).";
    return;
  }

  errorMsg.textContent = "";

  const student = {
    id: studentId++,
    name: name,
    grade: grade,
  };

  students.push(student);
  saveAndRender();
  form.reset();
});

function deleteStudent(id) {
  students = students.filter((student) => student.id !== id);
  saveAndRender();
}

function calculateAverage() {
  if (students.length === 0) return 0;
  const total = students.reduce((sum, student) => sum + student.grade, 0);
  return (total / students.length).toFixed(2);
}

function renderStudents() {
  studentList.innerHTML = "";
  const average = calculateAverage();

  students.forEach((student) => {
    const row = document.createElement("tr");

    if (student.grade > average) {
      row.classList.add("above-average");
    }

    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.grade}</td>
      <td><button onclick="deleteStudent(${student.id})">Delete</button></td>
    `;

    studentList.appendChild(row);
  });

  averageGradeEl.textContent = average;
}

function saveAndRender() {
  localStorage.setItem("students", JSON.stringify(students));
  renderStudents();
}

renderStudents();
