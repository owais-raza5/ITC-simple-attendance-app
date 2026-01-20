const API_URL = "http://localhost:5000/api";

// Toggle menu visibility
function toggleMenu() {
  const menu = document.getElementById("dropdownMenu");
  const overlay = document.getElementById("overlay");
  menu.classList.toggle("show");
  overlay.classList.toggle("show");
}

// Close menu
function closeMenu() {
  const menu = document.getElementById("dropdownMenu");
  const overlay = document.getElementById("overlay");
  menu.classList.remove("show");
  overlay.classList.remove("show");
}

// Initialize page on load
window.addEventListener("DOMContentLoaded", async () => {
  const studentTable = document.getElementById("studentTable");
  if (studentTable) {
    await loadStudents();
  }

  const addStudentForm = document.getElementById("addStudentForm");
  if (addStudentForm) {
    await loadNextStudentId();
    addStudentForm.addEventListener("submit", handleAddStudent);
  }

  const removeStudentForm = document.getElementById("removeStudentForm");
  if (removeStudentForm) {
    removeStudentForm.addEventListener("submit", handleRemoveStudent);
  }
});

// Fetch and display all students
async function loadStudents() {
  try {
    const response = await fetch(`${API_URL}/students`);
    const data = await response.json();

    if (data.success) {
      displayStudents(data.data);
      updateTotalCount(data.data.length);
    }
  } catch (error) {
    alert("Failed to load students. Check if backend is running.");
  }
}

// Create table rows for each student with radio buttons
function displayStudents(students) {
  const tableBody = document.getElementById("studentTable");
  tableBody.innerHTML = "";

  students.forEach((student, index) => {
    const row = document.createElement("tr");
    const radioName = "student" + index;

    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.first_name}</td>
      <td>${student.last_name}</td>
      <td class="status-radio">
        <div class="radio-option">
          <input type="radio" id="present${index}" name="${radioName}" value="present" data-student-id="${student.id}">
          <label for="present${index}">Present</label>
        </div>
        <div class="radio-option">
          <input type="radio" id="absent${index}" name="${radioName}" value="absent" data-student-id="${student.id}">
          <label for="absent${index}">Absent</label>
        </div>
        <div class="radio-option">
          <input type="radio" id="excused${index}" name="${radioName}" value="excused" data-student-id="${student.id}">
          <label for="excused${index}">Excused</label>
        </div>
      </td>
    `;

    tableBody.appendChild(row);

    // Add change listener to each radio button
    row.querySelectorAll('input[type="radio"]').forEach((radio) => {
      radio.addEventListener("change", updateCounts);
    });
  });
}

// Update count numbers when attendance status changes
function updateCounts() {
  let present = 0;
  let absent = 0;
  let excused = 0;

  const checkedRadios = document.querySelectorAll('input[type="radio"]:checked');
  
  checkedRadios.forEach((radio) => {
    if (radio.value === "present") present++;
    else if (radio.value === "absent") absent++;
    else if (radio.value === "excused") excused++;
  });

  document.getElementById("presentCount").textContent = present;
  document.getElementById("absentCount").textContent = absent;
  document.getElementById("excusedCount").textContent = excused;
}

// Update total student count
function updateTotalCount(total) {
  document.getElementById("totalStudents").textContent = total;
}

// Submit attendance for the selected date
async function submitAttendance() {
  const day = document.getElementById("day").value;
  const month = document.getElementById("month").value;
  const year = document.getElementById("year").value;

  if (!day || !month || !year) {
    alert("Please select date, month and year");
    return;
  }

  const date = `${year}-${month}-${day}`;
  const checkedRadios = document.querySelectorAll('input[type="radio"]:checked');

  if (checkedRadios.length === 0) {
    alert("Please mark attendance for at least one student");
    return;
  }

  const attendanceData = [];
  checkedRadios.forEach((radio) => {
    attendanceData.push({
      studentId: radio.getAttribute("data-student-id"),
      status: radio.value
    });
  });

  try {
    const response = await fetch(`${API_URL}/attendance/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date, attendanceData })
    });

    const data = await response.json();
    if (data.success) {
      const successMsg = document.getElementById("successMsg");
      successMsg.style.display = "block";
      setTimeout(() => {
        successMsg.style.display = "none";
      }, 3000);
    } else {
      alert("Failed to submit attendance: " + data.message);
    }
  } catch (error) {
    alert("Error submitting attendance. Check if backend is running.");
  }
}

// Load next student ID when adding a student
async function loadNextStudentId() {
  try {
    const response = await fetch(`${API_URL}/students/next-id`);
    const data = await response.json();

    if (data.success) {
      document.getElementById("newStudentId").value = data.nextId;
    }
  } catch (error) {
    document.getElementById("newStudentId").value = "2512001";
  }
}

// Handle add student form submission
async function handleAddStudent(event) {
  event.preventDefault();

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();

  if (!firstName || !lastName) {
    alert("Please fill in all fields");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/students/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, lastName })
    });

    const data = await response.json();

    if (data.success) {
      alert("Student added successfully");
      document.getElementById("firstName").value = "";
      document.getElementById("lastName").value = "";
      await loadNextStudentId();
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    } else {
      alert("Failed: " + data.message);
    }
  } catch (error) {
    alert("Error adding student. Check if backend is running.");
  }
}

// Handle remove student form submission
async function handleRemoveStudent(event) {
  event.preventDefault();

  const studentId = document.getElementById("removeStudentId").value.trim();

  if (!studentId) {
    alert("Please enter student ID");
    return;
  }

  if (!window.confirm(`Remove student with ID: ${studentId}?`)) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/students/remove/${studentId}`, {
      method: "DELETE"
    });

    const data = await response.json();

    if (data.success) {
      alert("Student removed successfully");
      document.getElementById("removeStudentId").value = "";
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    } else {
      alert("Failed: " + data.message);
    }
  } catch (error) {
    alert("Error removing student. Check if backend is running.");
  }
}
