const API = "http://localhost:5000/students";

async function loadStudents() {

    const res = await fetch(API);
    const data = await res.json();

    const students = document.getElementById("students");

    students.innerHTML = "";

    data.forEach(student => {

        students.innerHTML += `
        <div class="student-card">

            <div class="student-info">
                <h3>${student.name}</h3>
                <p><b>Roll No:</b> ${student.rollNo}</p>
                <p><b>Course:</b> ${student.course}</p>
            </div>

            <button class="edit-btn"
                onclick="editStudent('${student._id}', '${student.name}', '${student.rollNo}', '${student.course}')">
                Edit
            </button>

            <button class="delete-btn"
                onclick="deleteStudent('${student._id}')">
                Delete
            </button>

        </div>
        `;

    });

}

function editStudent(id, name, rollNo, course) {

    document.getElementById("name").value = name;
    document.getElementById("rollNo").value = rollNo;
    document.getElementById("course").value = course;
    document.getElementById("editId").value = id;

    document.getElementById("submitBtn").innerText = "Update";

}

async function addStudent(){

    const name = document.getElementById("name").value.trim();
    const rollNo = document.getElementById("rollNo").value.trim();
    const course = document.getElementById("course").value.trim();

    if(!name || !rollNo || !course){
        alert("Please fill in all fields");
        return;
    }

    const id = document.getElementById("editId").value;

    const student = { name, rollNo, course };

    if(id){

        await fetch(API + "/" + id, {
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(student)
        });

    } else {

        await fetch(API,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(student)
        });

    }

    document.getElementById("name").value = "";
    document.getElementById("rollNo").value = "";
    document.getElementById("course").value = "";
    document.getElementById("editId").value = "";
    document.getElementById("submitBtn").innerText = "Add";

    loadStudents();
}

async function deleteStudent(id){

    if(!confirm("Are you sure you want to delete this student?")) return;

    await fetch(API+"/"+id,{
        method:"DELETE"
    });

    loadStudents();
}

loadStudents();