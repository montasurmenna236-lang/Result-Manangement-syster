JavaScript

 Student Class
class Student {

    #grades;
    #attendance;

    constructor(id, name, grades, attendance) {
        this.id = id;
        this.name = name;
        this.grades = grades;
        this.attendance = attendance;
    }

     Set grades
    set grades(value) {

        if (!Array.isArray(value) || value.length !== 3) {
            throw new Error("يجب إدخال درجات المواد الثلاث");
        }

        for (let grade of value) {

            if (grade === "" || grade === null || grade === undefined) {
                throw new Error("يجب عدم ترك الدرجات فارغة");
            }

            if (!Number.isFinite(Number(grade)) ||
                Number(grade) < 0 || Number(grade) > 100) {
                throw new Error("الدرجات يجب أن تكون بين 0 و 100");
            }
        }

        this.#grades = value.map(Number);
    }

    get grades() {
        return this.#grades;
    }

     Set attendance
    set attendance(value) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("يجب إدخال نسبة الحضور");
        }

        if (!Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100");
        }

        this.#attendance = Number(value);
    }

    get attendance() {
        return this.#attendance;
    }

    // Calculate average
    get average() {
        return this.#grades.reduce((sum, grade) => sum + grade, 0) / 3;
    }
}


 Students List
let studentsList = [];


 Get HTML Elements
let studentName = document.getElementById("studentName");
let grade1 = document.getElementById("grade1");
let grade2 = document.getElementById("grade2");
let grade3 = document.getElementById("grade3");
let attendance = document.getElementById("attendance");

let addStudentBtn = document.getElementById("addStudent");
let graceButton = document.getElementById("graceButton");

let errorMessage = document.getElementById("errorMessage");
let studentsDisplay = document.getElementById("studentsDisplay");
let reportDisplay = document.getElementById("reportDisplay");


 Display Students
function displayStudents() {

    studentsDisplay.innerHTML = "";

    studentsList.forEach(function(student) {

        studentsDisplay.innerHTML += `
            <div class="student-item">
                <strong>اسم الطالب:</strong> ${escapeHTML(student.name)}
                <br>
                <strong>المتوسط:</strong> ${student.average.toFixed(2)}
                <br>
                <strong>الحضور:</strong> ${student.attendance}%
            </div>
        `;

    });

}


 Escape HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}


 Add Student
addStudentBtn.onclick = function() {

    try {

        errorMessage.classList.add("d-none");
        errorMessage.innerHTML = "";

        if (studentName.value.trim() === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        let grades = [
            grade1.value,
            grade2.value,
            grade3.value
        ];

        let student = new Student(
            studentsList.length + 1,
            studentName.value.trim(),
            grades,
            attendance.value
        );

        studentsList.push(student);

        displayStudents();

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

        reportDisplay.innerHTML = "تمت إضافة الطالب بنجاح";

    }

    catch(error) {

        errorMessage.innerHTML = error.message;
        errorMessage.classList.remove("d-none");

    }

};


Grace Committee
graceButton.onclick = function() {

    Filter
    let weakStudents = studentsList.filter(function(student) {
        return student.average >= 40 && student.average <= 49;
    });

     Map
    let newGrades = weakStudents.map(function(student) {
        return {
            name: student.name,
            average: student.average + 5
        };
    });

     Reduce
    let total = newGrades.reduce(function(sum, student) {
        return sum + student.average;
    }, 0);

    let generalAverage = 0;

    if (newGrades.length > 0) {
        generalAverage = total / newGrades.length;
    }

     Display Report
    if (newGrades.length === 0) {

        reportDisplay.innerHTML = `
            <h5>التقرير النهائي</h5>
            <p>عدد الطلاب المتعثرين: 0</p>
            <p>لا يوجد طلاب تنطبق عليهم شروط لجنة الرأفة.</p>
        `;

    }

    else {

        let names = newGrades.map(function(student) {
            return `<li>${escapeHTML(student.name)} - المتوسط بعد الرأفة: ${student.average.toFixed(2)}</li>`;
        }).join("");

        reportDisplay.innerHTML = `
            <h5>التقرير النهائي للجنة الرأفة</h5>
            <p>عدد الطلاب المتعثرين: ${newGrades.length}</p>
            <h6>أسماء الطلاب:</h6>
            <ul>${names}</ul>
            <p>المتوسط العام بعد الرأفة: ${generalAverage.toFixed(2)}</p>
        `;

    }

};