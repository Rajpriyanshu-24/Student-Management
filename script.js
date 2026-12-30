const API = "http://localhost:3000/api/students";
function loadStudents() {
    getStudents(API);
}
function loadActive() {
    getStudents(API + "/active");
}
function loadInactive() {
    getStudents(API + "/inactive");
}
async function getStudents(url) {
    document.getElementById("message").innerText = "Loading...";
    try {
        const response = await fetch(url);
        const data = await response.json();
        let table = document.getElementById("studentTable");
        table.innerHTML = "";
        data.forEach(student => {
            table.innerHTML += `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.course}</td>
                    <td>${student.status}</td>
                </tr>
            `;
        });
        document.getElementById("message").innerText = "Students loaded";
    } catch (error) {
        document.getElementById("message").innerText = "Error loading students";
    }
}

async function getCount() {
    try {
        const response = await fetch(API + "/count");
        if (!response.ok) {
            throw new Error(`Count request failed with status ${response.status}`);
        }
        const data = await response.json();
        document.getElementById("count").innerText = data.count;
    } catch (error) {
        document.getElementById("count").innerText = "Unavailable";
    }
}
getCount();