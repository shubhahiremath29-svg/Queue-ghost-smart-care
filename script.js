const STORAGE_KEY = "queueghost-demo-v2";
const AVG_MINUTES_PER_PATIENT = 12; // Illustrative demo assumption only.
const $ = (id) => document.getElementById(id);

function loadPatients() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(value) ? value : [];
  } catch { return []; }
}
let patients = loadPatients();

function savePatients() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(patients)); }
  catch { console.warn("QueueGhost could not save demo data in this browser."); }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));
}
function orderedPatients() {
  // A user-selected urgent flag is only a request for staff attention, not clinical triage.
  return [...patients].sort((a,b) => Number(b.urgent) - Number(a.urgent) || a.createdAt - b.createdAt);
}
function renderQueue() {
  const ordered = orderedPatients();
  const waiting = $("waitingCount");
  const urgent = $("urgentCount");
  const overallWait = $("overallWait");
  if (waiting) waiting.textContent = patients.length;
  if (urgent) urgent.textContent = patients.filter(p => p.urgent).length;
  if (overallWait) overallWait.innerHTML = `${patients.length * AVG_MINUTES_PER_PATIENT} <em>min</em>`;

  const list = $("queueList");
  if (!list) return;
  if (!ordered.length) {
    list.innerHTML = '<div class="empty-state">No patients in the queue yet. Register a patient to get started.</div>';
    return;
  }
  list.innerHTML = ordered.map((p,index) => {
    const wait = index * AVG_MINUTES_PER_PATIENT;
    return `<div class="patient-row">
      <span class="position">#${index + 1}</span>
      <strong>${escapeHtml(p.name)}</strong>
      <span class="dept">${escapeHtml(p.doctor)}</span>
      <span class="wait">${wait === 0 ? "Next (demo)" : `~${wait} min`}</span>
      <span class="status ${p.urgent ? "urgent" : ""}">${p.urgent ? "Staff review" : "Waiting"}</span>
    </div>`;
  }).join("");
}

const form = $("joinForm");
if (form) {
  const doctorSelect = $("doctorType");
  const params = new URLSearchParams(window.location.search);
  const selectedDoctor = params.get("doctor");
  if (selectedDoctor && doctorSelect && [...doctorSelect.options].some(o => o.value === selectedDoctor)) {
    doctorSelect.value = selectedDoctor;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = $("patientName").value.trim();
    const doctor = doctorSelect.value;
    if (!name || !doctor) return;

    const urgent = $("urgentCheck").checked;
    const tokenNumber = patients.length + 1;
    patients.push({
      id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()),
      token: `QG-${String(tokenNumber).padStart(3,"0")}`,
      name, doctor, urgent, createdAt: Date.now()
    });
    savePatients();

    const message = $("formMessage");
    if (message) message.textContent = `Your demo token is ${patients[patients.length - 1].token}. Opening the live queue…`;
    form.reset();
    setTimeout(() => { window.location.href = "queue.html"; }, 1100);
  });
}

const resetButton = $("resetBtn");
if (resetButton) {
  resetButton.addEventListener("click", () => {
    if (!window.confirm("Clear all QueueGhost demo patients stored in this browser?")) return;
    patients = [];
    savePatients();
    renderQueue();
  });
}

// Mark the current page in the navigation.
const currentPage = document.body.dataset.page;
document.querySelectorAll(".main-nav a").forEach(link => {
  if (link.dataset.page === currentPage) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

renderQueue();

// Floating medical illustrations: independent gentle movement, reduced-motion aware.
(() => {
  const items = [...document.querySelectorAll(".instrument")];
  if (!items.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let frame = 0;
  function animate() {
    frame += 0.006;
    items.forEach((item, index) => {
      const speed = Number(item.dataset.speed || 0.15);
      const x = Math.sin(frame * (1 + index * 0.13) + index) * (13 + index * 2);
      const y = Math.cos(frame * (0.8 + index * 0.09) + index * 1.7) * (17 + index * 2);
      const rotation = Math.sin(frame * 0.7 + index) * 9;
      item.style.transform = `translate3d(${x * speed * 5}px, ${y * speed * 5}px, 0) rotate(${rotation}deg)`;
    });
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
})();
