// Load students from Local Storage
let students = JSON.parse(localStorage.getItem("students")) || [];

// Edit mode index
let editIndex = -1;

// Display students when page loads
displayStudents();


// Add Student
function addStudent() {

    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value.trim();
    let rollNo = document.getElementById("rollNo").value.trim();

    if (name === "" || age === "" || rollNo === "") {
        alert("Please fill all fields!");
        return;
    }

    // New Student Object
    let student = {
        id: editIndex === -1
            ? (students.length > 0 ? students[students.length - 1].id + 1 : 1)
            : students[editIndex].id, // Edit ke time purani ID hi rahegi

        name: name,
        age: age,
        rollNo: rollNo
    };

    // Add or Update
    if (editIndex === -1) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = -1;
    }

    saveData();
    displayStudents();
    clearForm();
}


// Display Students
function displayStudents() {

    let list = document.getElementById("studentList");
    list.innerHTML = "";

    students.forEach((student, index) => {

        list.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.rollNo}</td>

            <td>
                <button class="edit" onclick="editStudent(${index})">
                    Edit
                </button>

                <button class="delete" onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;

    });

}


// Edit Student
function editStudent(index) {

    document.getElementById("name").value = students[index].name;
    document.getElementById("age").value = students[index].age;
    document.getElementById("rollNo").value = students[index].rollNo;

    editIndex = index;

}


// Delete Student
function deleteStudent(index) {

    let confirmDelete = confirm("Are you sure you want to delete this student?");

    if (confirmDelete) {
        students.splice(index, 1);

        saveData();
        displayStudents();
    }

}


// Save to Local Storage
function saveData() {

    localStorage.setItem("students", JSON.stringify(students));

}


// Clear Form
function clearForm() {

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("rollNo").value = "";

}