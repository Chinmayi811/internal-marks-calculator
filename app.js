// API BASE
const API_BASE = "http://127.0.0.1:5000/api";

// ------------------------
// Utility functions
// ------------------------
function showMessage(id, text, isError = false) {
  const el = document.getElementById(id);
  if (!el) return;

  el.innerText = text;
  el.className = isError ? "error" : "message";
}

// ------------------------
// STUDENTS
// Backend returns: [ {id, usn, name, semester, department} ]
// ------------------------
async function addStudent(event) {
  event.preventDefault();

  // your input IDs in students.html
  const usn = document.getElementById("roll_no").value.trim();
  const name = document.getElementById("student_name").value.trim();
  const semester = document.getElementById("class_name").value.trim();
  const department = document.getElementById("department").value.trim();

  if (!usn || !name || !semester || !department) {
    showMessage("studentMsg", "usn, name, semester, department are required", true);
    return;
  }

  const res = await fetch(`${API_BASE}/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      usn,
      name,
      semester: parseInt(semester),
      department
    })
  });

  const data = await res.json();

  if (!res.ok) {
    showMessage("studentMsg", data.error || "Failed to add student", true);
    return;
  }

  showMessage("studentMsg", data.message || "Student added successfully!");
  document.getElementById("studentForm").reset();
  loadStudents();
}

async function loadStudents() {
  const res = await fetch(`${API_BASE}/students`);
  const data = await res.json();

  const tbody = document.getElementById("studentsTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";

  const students = Array.isArray(data) ? data : data.students || [];

  students.forEach((s) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${s.usn}</td>
      <td>${s.name}</td>
      <td>${s.semester}</td>
      <td>${s.department}</td>
    `;
    tbody.appendChild(tr);
  });
}

// ------------------------
// SUBJECTS
// Backend returns: [ {id, subject_code, subject_name, semester, department} ]
// ------------------------
async function addSubject(event) {
  event.preventDefault();

  const subject_code = document.getElementById("subject_code").value.trim();
  const subject_name = document.getElementById("subject_name").value.trim();
  const semester = document.getElementById("semester").value.trim();
  const department = document.getElementById("department").value.trim();

  if (!subject_code || !subject_name || !semester || !department) {
    showMessage(
      "subjectMsg",
      "subject_code, subject_name, semester, department are required",
      true
    );
    return;
  }

  const res = await fetch(`${API_BASE}/subjects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      subject_code,
      subject_name,
      semester: parseInt(semester),
      department
    })
  });

  const data = await res.json();

  if (!res.ok) {
    showMessage("subjectMsg", data.error || "Failed to add subject", true);
    return;
  }

  showMessage("subjectMsg", data.message || "Subject added successfully!");
  document.getElementById("subjectForm").reset();
  loadSubjects();
}

async function loadSubjects() {
  const res = await fetch(`${API_BASE}/subjects`);
  const data = await res.json();

  const tbody = document.getElementById("subjectsTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";

  const subjects = Array.isArray(data) ? data : data.subjects || [];

  subjects.forEach((sub) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${sub.subject_code}</td>
      <td>${sub.subject_name}</td>
      <td>${sub.semester}</td>
      <td>${sub.department}</td>
    `;
    tbody.appendChild(tr);
  });
}

// ------------------------
// MARKS ENTRY
// ------------------------
async function loadStudentsAndSubjectsForMarks() {
  try {
    const studentRes = await fetch(`${API_BASE}/students`);
    const studentsData = await studentRes.json();

    const subjectRes = await fetch(`${API_BASE}/subjects`);
    const subjectsData = await subjectRes.json();

    const studentSelect = document.getElementById("studentSelect");
    const subjectSelect = document.getElementById("subjectSelect");

    if (!studentSelect || !subjectSelect) return;

    studentSelect.innerHTML = `<option value="">-- Select Student --</option>`;
    subjectSelect.innerHTML = `<option value="">-- Select Subject --</option>`;

    const students = Array.isArray(studentsData)
      ? studentsData
      : studentsData.students || [];

    const subjects = Array.isArray(subjectsData)
      ? subjectsData
      : subjectsData.subjects || [];

    // Students dropdown (value = usn)
    students.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.usn;
      opt.innerText = `${s.usn} - ${s.name} (Sem ${s.semester})`;
      studentSelect.appendChild(opt);
    });

    // Subjects dropdown (value = subject_code|||subject_name)
    subjects.forEach((sub) => {
      const opt = document.createElement("option");
      opt.value = `${sub.subject_code}|||${sub.subject_name}`;
      opt.innerText = `${sub.subject_code} - ${sub.subject_name}`;
      subjectSelect.appendChild(opt);
    });
  } catch (err) {
    console.log("Dropdown load error:", err);
    showMessage("marksMsg", "Failed to load students/subjects", true);
  }
}

async function saveMarks(event) {
  event.preventDefault();

  const usn = document.getElementById("studentSelect").value;
  const subjectValue = document.getElementById("subjectSelect").value;

  if (!usn || !subjectValue) {
    showMessage("marksMsg", "Please select student and subject", true);
    return;
  }

  const [subject_code, subject_name] = subjectValue.split("|||");

  // Your HTML uses ia1, ia2, attendance
  // Backend expects cie1, cie2, quiz
  const cie1 = parseInt(document.getElementById("ia1").value || 0);
  const cie2 = parseInt(document.getElementById("ia2").value || 0);
  const assignment = parseInt(document.getElementById("assignment").value || 0);
  const quiz = parseInt(document.getElementById("attendance").value || 0);

  const res = await fetch(`${API_BASE}/marks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      usn,
      subject_code,
      subject_name,
      cie1,
      cie2,
      assignment,
      quiz
    })
  });

  const data = await res.json();

  if (!res.ok) {
    showMessage("marksMsg", data.error || "Failed to save marks", true);
    return;
  }

  showMessage("marksMsg", `Marks saved! Total Internal = ${data.total_internal}`);
  document.getElementById("marksForm").reset();
}
