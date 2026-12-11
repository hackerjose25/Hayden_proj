/**
 * Campus 360 — CGPA & SGPA Calculator
 * Supports subject-wise SGPA, optional previous CGPA/credits for cumulative CGPA,
 * and localStorage persistence.
 */

const GRADE_POINTS = {
  'O': 10,
  'A+': 9,
  'A': 8,
  'B+': 7,
  'B': 6,
  'C': 5,
  'U': 0
};

const STORAGE_KEY = 'campus360_cgpa_data';

let subjects = [
  { name: 'Subject 1', credits: 4, grade: 'A+' },
  { name: 'Subject 2', credits: 3, grade: 'A' },
  { name: 'Subject 3', credits: 3, grade: 'O' },
  { name: 'Subject 4', credits: 2, grade: 'A+' }
];

function initCGPA() {
  const email = localStorage.getItem('email');
  if (email) {
    const userEmailEl = document.getElementById('userEmail');
    const avatarEl = document.getElementById('avatarInitial');
    if (userEmailEl) userEmailEl.textContent = email;
    if (avatarEl) avatarEl.textContent = email[0].toUpperCase();
  }

  loadSavedData();
  renderSubjects();
  calculateCGPA();
}

function loadSavedData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.subjects) && parsed.subjects.length > 0) {
      subjects = parsed.subjects;
    }
    if (parsed.prevCgpa !== undefined) {
      document.getElementById('prevCgpa').value = parsed.prevCgpa;
    }
    if (parsed.prevCredits !== undefined) {
      document.getElementById('prevCredits').value = parsed.prevCredits;
    }
  } catch (err) {
    console.warn('Could not load saved CGPA data:', err);
  }
}

function saveData() {
  try {
    const payload = {
      subjects,
      prevCgpa: document.getElementById('prevCgpa').value,
      prevCredits: document.getElementById('prevCredits').value
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    console.warn('Could not save CGPA data:', err);
  }
}

function addSubject() {
  subjects.push({
    name: `Subject ${subjects.length + 1}`,
    credits: 3,
    grade: 'A'
  });
  renderSubjects();
  calculateCGPA();
}

function removeSubject(index) {
  if (subjects.length <= 1) {
    showToast('At least one subject is required.', 'error');
    return;
  }
  subjects.splice(index, 1);
  renderSubjects();
  calculateCGPA();
}

function updateSubject(index, field, value) {
  if (field === 'credits') {
    const num = parseFloat(value);
    subjects[index].credits = Number.isNaN(num) || num < 0 ? 0 : num;
  } else {
    subjects[index][field] = value;
  }
  calculateCGPA();
}

function resetCalculator() {
  subjects = [
    { name: 'Subject 1', credits: 4, grade: 'A+' },
    { name: 'Subject 2', credits: 3, grade: 'A' },
    { name: 'Subject 3', credits: 3, grade: 'O' },
    { name: 'Subject 4', credits: 2, grade: 'A+' }
  ];
  document.getElementById('prevCgpa').value = '';
  document.getElementById('prevCredits').value = '';
  localStorage.removeItem(STORAGE_KEY);
  renderSubjects();
  calculateCGPA();
  showToast('Calculator reset.', 'success');
}

function renderSubjects() {
  const tbody = document.getElementById('subjectRows');
  if (!tbody) return;

  tbody.innerHTML = subjects.map((sub, idx) => {
    const gradeOptions = Object.entries(GRADE_POINTS).map(([label, pts]) => {
      const selected = sub.grade === label ? 'selected' : '';
      return `<option value="${label}" ${selected}>${label} (${pts})</option>`;
    }).join('');

    const points = GRADE_POINTS[sub.grade] ?? 0;
    const creditPoints = (Number(sub.credits) || 0) * points;

    return `
      <tr>
        <td style="min-width: 180px;">
          <input
            type="text"
            class="form-control"
            value="${escapeHtml(sub.name)}"
            placeholder="Subject name"
            oninput="updateSubject(${idx}, 'name', this.value)"
          >
        </td>
        <td style="width: 120px;">
          <input
            type="number"
            min="0.5"
            max="20"
            step="0.5"
            class="form-control"
            value="${sub.credits}"
            oninput="updateSubject(${idx}, 'credits', this.value)"
          >
        </td>
        <td style="width: 150px;">
          <select class="form-control" onchange="updateSubject(${idx}, 'grade', this.value)">
            ${gradeOptions}
          </select>
        </td>
        <td style="width: 110px; font-weight: 600; color: var(--primary-light);" id="rowPts-${idx}">
          ${creditPoints.toFixed(1)}
        </td>
        <td style="width: 80px; text-align: right;">
          <button type="button" class="btn btn-sm" style="background: rgba(239,68,68,0.15); color: #f87171; border: 1px solid rgba(239,68,68,0.3);" onclick="removeSubject(${idx})" title="Remove subject">
            ✕
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function calculateCGPA() {
  let semCredits = 0;
  let semPoints = 0;

  subjects.forEach((sub, idx) => {
    const cr = Number(sub.credits) || 0;
    const gp = GRADE_POINTS[sub.grade] ?? 0;
    const earned = cr * gp;
    semCredits += cr;
    semPoints += earned;

    const rowPtsEl = document.getElementById(`rowPts-${idx}`);
    if (rowPtsEl) rowPtsEl.textContent = earned.toFixed(1);
  });

  const sgpa = semCredits > 0 ? semPoints / semCredits : 0;

  const prevCgpaVal = parseFloat(document.getElementById('prevCgpa')?.value);
  const prevCreditsVal = parseFloat(document.getElementById('prevCredits')?.value);

  const hasPrev = !Number.isNaN(prevCgpaVal) && !Number.isNaN(prevCreditsVal) && prevCreditsVal > 0;
  const totalCredits = hasPrev ? semCredits + prevCreditsVal : semCredits;
  const totalPoints = hasPrev ? semPoints + (prevCgpaVal * prevCreditsVal) : semPoints;
  const cgpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
  const percentage = cgpa * 9.5;

  document.getElementById('sgpaValue').textContent = sgpa.toFixed(2);
  document.getElementById('cgpaValue').textContent = cgpa.toFixed(2);
  document.getElementById('totalCreditsValue').textContent = totalCredits.toFixed(1).replace(/\.0$/, '');
  document.getElementById('percentageValue').textContent = `${percentage.toFixed(1)}%`;

  saveData();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg, type = '') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = type;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

document.addEventListener('DOMContentLoaded', initCGPA);
