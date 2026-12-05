const API = "/api/v1/employees";
let deleteId = null;
let allData = [];
const empModal = new bootstrap.Modal(document.getElementById("empModal"));
const delModal = new bootstrap.Modal(document.getElementById("delModal"));
const colors = ["#667eea", "#f093fb", "#11998e", "#f7971e", "#ee0979", "#4facfe", "#764ba2"];

/* ---------- Validation rules ---------- */
const nameRegex = /^[A-Za-z]{2,100}$/;
const salaryRegex = /^\d{1,8}(\.\d{1,2})?$/;

// Name: only small and capital letters, blocked while typing
document.getElementById("empName").addEventListener("input", e => {
  e.target.value = e.target.value.replace(/[^A-Za-z]/g, "");
});

// Salary: block e, E, + and - keys
document.getElementById("bsalary").addEventListener("keydown", e => {
  if (["e", "E", "+", "-"].includes(e.key)) e.preventDefault();
});

// Report inputs
document.getElementById("prefixInput").addEventListener("input", e => {
  e.target.value = e.target.value.replace(/[^A-Za-z]/g, "");
});
document.getElementById("yearsInput").addEventListener("keydown", e => {
  if (["e", "E", "+", "-", "."].includes(e.key)) e.preventDefault();
});
document.getElementById("salaryInput").addEventListener("keydown", e => {
  if (["e", "E", "+", "-"].includes(e.key)) e.preventDefault();
});

/* ---------- Gender radio helpers ---------- */
function getGender() {
  const r = document.querySelector('input[name="gender"]:checked');
  return r ? r.value : "";
}
function setGender(value) {
  document.querySelectorAll('input[name="gender"]').forEach(r => (r.checked = (r.value === value)));
}

/* ---------- Toast notifications ---------- */
function showToast(title, msg, type = "success") {
  const icons = { success: "bi-check-lg", update: "bi-pencil-fill", delete: "bi-trash3-fill", error: "bi-exclamation-lg" };
  const box = document.getElementById("toastBox");
  const el = document.createElement("div");
  el.className = `toast-card t-${type}`;
  el.innerHTML = `
    <div class="toast-icon"><i class="bi ${icons[type]}"></i></div>
    <div><div class="toast-title">${title}</div><div class="toast-msg">${msg}</div></div>
    <div class="toast-bar"></div>`;
  box.appendChild(el);
  const close = () => { el.classList.add("hide"); setTimeout(() => el.remove(), 400); };
  setTimeout(close, 3500);
  el.addEventListener("click", close);
}

/* ---------- Helpers ---------- */
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

async function request(url, options) {
  const res = await fetch(url, options);
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const err = data && data.error;
    throw new Error(typeof err === "object" ? Object.values(err).join(", ") : err || "Request failed");
  }
  return data;
}

function countUp(id, target, decimals = 0) {
  const el = document.getElementById(id);
  const duration = 900, start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = (target * ease).toLocaleString("en-IN", { maximumFractionDigits: decimals });
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function updateStats(list) {
  const total = list.length;
  const sum = list.reduce((a, e) => a + Number(e.bsalary), 0);
  const max = list.reduce((a, e) => Math.max(a, Number(e.bsalary)), 0);
  countUp("statTotal", total);
  countUp("statAvg", total ? sum / total : 0);
  countUp("statMax", max);
}

/* ---------- Render table ---------- */
function render(list) {
  const body = document.getElementById("empTable");
  if (!list.length) {
    body.innerHTML = `<tr><td colspan="6"><div class="empty"><i class="bi bi-inbox"></i>No records found</div></td></tr>`;
    return;
  }
  body.innerHTML = list.map((e, i) => `
    <tr style="--i:${i}">
      <td><strong>#${e.empNo}</strong></td>
      <td>
        <span class="avatar" style="background:${colors[e.empNo % colors.length]}">${escapeHtml(e.empName.charAt(0).toUpperCase())}</span>
        ${escapeHtml(e.empName)}
      </td>
      <td><i class="bi bi-calendar-event text-muted"></i> ${e.doj}</td>
      <td><span class="badge-gender g-${e.gender}">${e.gender}</span></td>
      <td class="salary">₹ ${Number(e.bsalary).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
      <td class="text-end">
        <button class="btn btn-sm btn-upd" onclick="openEdit(${e.empNo})"><i class="bi bi-pencil-square"></i> Update</button>
        <button class="btn btn-sm btn-danger" onclick="askDelete(${e.empNo})"><i class="bi bi-trash3"></i> Delete</button>
      </td>
    </tr>`).join("");
}

/* ---------- Load + reports ---------- */
async function loadAll() {
  try {
    allData = await request(API);
    render(allData);
    updateStats(allData);
  } catch (e) { showToast("Error", e.message, "error"); }
}

async function runReport(url, label) {
  try {
    const list = await request(url);
    render(list);
    showToast("Report ready", `${list.length} record(s) found for ${label}`, "success");
  } catch (e) { showToast("Error", e.message, "error"); }
}

function reportPrefix() {
  const v = document.getElementById("prefixInput").value.trim();
  if (!v) return showToast("Missing input", "Enter a letter first", "error");
  runReport(`${API}/reports/prefix?letter=${encodeURIComponent(v)}`, `names starting with "${v}"`);
}
function reportExperience() {
  const v = document.getElementById("yearsInput").value;
  if (v === "" || v < 0) return showToast("Missing input", "Enter valid years", "error");
  runReport(`${API}/reports/experience?years=${v}`, `${v}+ years of service`);
}
function reportSalary() {
  const v = document.getElementById("salaryInput").value;
  if (v === "" || v < 0) return showToast("Missing input", "Enter a valid salary", "error");
  runReport(`${API}/reports/salary?minSalary=${v}`, `salary ≥ ₹${v}`);
}

/* ---------- Add / Update ---------- */
function openAdd() {
  document.getElementById("modalTitle").textContent = "Add Employee";
  ["empNo", "empName", "doj", "bsalary"].forEach(id => (document.getElementById(id).value = ""));
  setGender("");
  document.getElementById("doj").max = new Date().toISOString().split("T")[0];
  document.getElementById("formError").textContent = "";
  const btn = document.getElementById("saveBtn");
  btn.textContent = "Save";
  btn.className = "btn btn-add";
  empModal.show();
}

async function openEdit(id) {
  try {
    const e = await request(`${API}/${id}`);
    document.getElementById("modalTitle").textContent = "Update Employee";
    document.getElementById("empNo").value = e.empNo;
    document.getElementById("empName").value = e.empName;
    document.getElementById("doj").value = e.doj;
    document.getElementById("doj").max = new Date().toISOString().split("T")[0];
    setGender(e.gender);
    document.getElementById("bsalary").value = e.bsalary;
    document.getElementById("formError").textContent = "";
    const btn = document.getElementById("saveBtn");
    btn.textContent = "Update";
    btn.className = "btn btn-upd";
    empModal.show();
  } catch (err) { showToast("Error", err.message, "error"); }
}

async function saveEmployee() {
  const id = document.getElementById("empNo").value;
  const payload = {
    empName: document.getElementById("empName").value.trim(),
    doj: document.getElementById("doj").value,
    gender: getGender(),
    bsalary: document.getElementById("bsalary").value
  };
  const err = document.getElementById("formError");

  if (!payload.empName || !payload.doj || !payload.gender || !payload.bsalary) {
    err.textContent = "All fields are required."; return;
  }
  if (!nameRegex.test(payload.empName)) {
    err.textContent = "Name must contain only letters (A-Z, a-z), minimum 2 characters."; return;
  }
  if (!salaryRegex.test(payload.bsalary)) {
    err.textContent = "Salary must contain only digits (up to 2 decimals)."; return;
  }
  if (Number(payload.bsalary) <= 0) { err.textContent = "Salary must be greater than 0."; return; }
  if (new Date(payload.doj) > new Date()) { err.textContent = "Date of joining cannot be in the future."; return; }
  payload.bsalary = Number(payload.bsalary);

  try {
    await request(id ? `${API}/${id}` : API, {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    empModal.hide();
    if (id) showToast("Updated successfully!", `${payload.empName}'s details were updated`, "update");
    else showToast("Employee added successfully!", `${payload.empName} joined the team`, "success");
    loadAll();
  } catch (e) { err.textContent = e.message; }
}

/* ---------- Delete ---------- */
function askDelete(id) { deleteId = id; delModal.show(); }

async function confirmDelete() {
  try {
    await request(`${API}/${deleteId}`, { method: "DELETE" });
    delModal.hide();
    showToast("Employee deleted successfully!", "The record has been removed", "delete");
    loadAll();
  } catch (e) { showToast("Error", e.message, "error"); }
}

loadAll();