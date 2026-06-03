const API_URL =
"https://26ksztf1ch.execute-api.ap-south-1.amazonaws.com/dev/students";

async function registerStudent() {

    const studentId = document.getElementById("studentId").value;
    const name = document.getElementById("name").value;
    const course = document.getElementById("course").value;
    const email = document.getElementById("email").value;

    if (!studentId || !name || !course || !email) {
        alert("All fields are mandatory");
        return;
    }

    const student = {
        studentId,
        name,
        course,
        email
    };

    try {

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        const result = await response.text();

        alert("Student Registered Successfully");

        document.getElementById("studentId").value = "";
        document.getElementById("name").value = "";
        document.getElementById("course").value = "";
        document.getElementById("email").value = "";

    } catch (error) {
        alert("Error registering student");
        console.log(error);
    }
}

async function viewStudents() {

    try {

        const response = await fetch(API_URL);
        const students = await response.json();

        const tbody =
            document.querySelector("#studentsTable tbody");

        tbody.innerHTML = "";

        students.forEach(student => {

            const row = `
                <tr>
                    <td>${student.studentId}</td>
                    <td>${student.name}</td>
                    <td>${student.course}</td>
                    <td>${student.email}</td>
                </tr>
            `;

            tbody.innerHTML += row;
        });

    } catch (error) {
        alert("Error fetching students");
        console.log(error);
    }
}