/**
 * Campus 360 — Timetable Manager
 * Shared logic for Student read-only view and HOD editable view.
 */

const TIMETABLE_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const DEFAULT_PERIOD_TIMES = {
  1: '09:00 - 09:50',
  2: '09:50 - 10:40',
  3: '11:00 - 11:50',
  4: '11:50 - 12:40',
  5: '01:30 - 02:20',
  6: '02:20 - 03:10',
  7: '03:10 - 04:00'
};

let timetableEntries = [];
let isEditableMode = false;

function initTimetable({ editable = false } = {}) {
  isEditableMode = editable;

  const email = localStorage.getItem('email');
  if (email) {
    const userEmailEl = document.getElementById('userEmail');
    const avatarEl = document.getElementById('avatarInitial');
    if (userEmailEl) userEmailEl.textContent = email;
    if (avatarEl && !editable) avatarEl.textContent = email[0].toUpperCase();
  }

  loadTimetable();
}

async function loadTimetable() {
  const department = document.getElementById('deptFilter')?.value || 'CSE';
  const semester = document.getElementById('semFilter')?.value || 'Sem 1';

  try {
    const res = await fetch(`/api/timetable?department=${encodeURIComponent(department)}&semester=${encodeURIComponent(semester)}`);
    if (!res.ok) throw new Error('Failed to load timetable');
    timetableEntries = await res.json();
    renderTimetableGrid();
  } catch (err) {
    console.error('Timetable fetch error:', err);
    showTimetableToast('Could not load timetable from server.', 'error');
  }
}

function renderTimetableGrid() {
  const tbody = document.getElementById('timetableGridBody');
  if (!tbody) return;

  const entryMap = {};
  timetableEntries.forEach((entry) => {
    entryMap[`${entry.day}-${entry.period}`] = entry;
  });

  tbody.innerHTML = TIMETABLE_DAYS.map((day) => {
    const cells = [1, 2, 3, 4, 5, 6, 7].map((period) => {
      const item = entryMap[`${day}-${period}`];
      if (!item) {
        if (isEditableMode) {
          return `
            <td
              style="min-width: 130px; cursor: pointer; vertical-align: middle; text-align: center; color: var(--text-muted); border: 1px dashed rgba(255,255,255,0.08);"
              onclick="selectSlotForEdit('${day}', ${period})"
              title="Click to add class"
            >
              <span style="font-size: 0.78rem;">+ Add</span>
            </td>
          `;
        }
        return `<td style="min-width: 130px; color: var(--text-muted); text-align: center;">—</td>`;
      }

      const clickAttr = isEditableMode
        ? `style="min-width: 140px; cursor: pointer; background: rgba(99,102,241,0.08);" onclick="selectSlotForEdit('${day}', ${period})" title="Click to edit"`
        : `style="min-width: 140px; background: rgba(99,102,241,0.06);"`;

      return `
        <td ${clickAttr}>
          <div style="font-weight: 700; color: var(--text-primary); font-size: 0.88rem;">${escapeHtml(item.subject)}</div>
          ${item.faculty ? `<div style="font-size: 0.76rem; color: var(--text-secondary); margin-top: 2px;">👤 ${escapeHtml(item.faculty)}</div>` : ''}
          ${item.room ? `<div style="font-size: 0.74rem; color: var(--primary-light); margin-top: 2px;">📍 ${escapeHtml(item.room)}</div>` : ''}
          ${item.timeSlot ? `<div style="font-size: 0.7rem; color: var(--text-muted); margin-top: 2px;">🕒 ${escapeHtml(item.timeSlot)}</div>` : ''}
        </td>
      `;
    }).join('');

    return `
      <tr>
        <td style="font-weight: 700; color: var(--text-primary); white-space: nowrap;">${day}</td>
        ${cells}
      </tr>
    `;
  }).join('');
}

function selectSlotForEdit(day, period) {
  if (!isEditableMode) return;

  const existing = timetableEntries.find((e) => e.day === day && Number(e.period) === Number(period));
  document.getElementById('slotId').value = existing ? existing._id : '';
  document.getElementById('slotDay').value = day;
  document.getElementById('slotPeriod').value = String(period);
  document.getElementById('slotTime').value = existing?.timeSlot || DEFAULT_PERIOD_TIMES[period] || '';
  document.getElementById('slotSubject').value = existing?.subject || '';
  document.getElementById('slotFaculty').value = existing?.faculty || '';
  document.getElementById('slotRoom').value = existing?.room || '';

  const deleteBtn = document.getElementById('deleteSlotBtn');
  if (deleteBtn) {
    deleteBtn.style.display = existing ? 'inline-flex' : 'none';
  }

  document.getElementById('slotSubject').focus();
}

async function saveTimetableSlot(event) {
  event.preventDefault();
  if (!isEditableMode) return;

  const department = document.getElementById('deptFilter').value;
  const semester = document.getElementById('semFilter').value;
  const day = document.getElementById('slotDay').value;
  const period = Number(document.getElementById('slotPeriod').value);
  const timeSlot = document.getElementById('slotTime').value.trim() || DEFAULT_PERIOD_TIMES[period] || '';
  const subject = document.getElementById('slotSubject').value.trim();
  const faculty = document.getElementById('slotFaculty').value.trim();
  const room = document.getElementById('slotRoom').value.trim();

  if (!subject) {
    showTimetableToast('Please enter a subject name.', 'error');
    return;
  }

  try {
    const res = await fetch('/api/timetable', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ department, semester, day, period, timeSlot, subject, faculty, room })
    });
    const data = await res.json();
    if (!res.ok) {
      showTimetableToast(data.message || 'Failed to save slot', 'error');
      return;
    }

    showTimetableToast('Timetable updated!', 'success');
    clearSlotForm();
    await loadTimetable();
  } catch (err) {
    showTimetableToast('Error saving timetable slot.', 'error');
  }
}

async function deleteSelectedSlot() {
  if (!isEditableMode) return;
  const id = document.getElementById('slotId').value;
  if (!id) return;

  try {
    const res = await fetch(`/api/timetable/${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (!res.ok) {
      showTimetableToast('Failed to delete slot', 'error');
      return;
    }
    showTimetableToast('Slot removed from timetable.', 'success');
    clearSlotForm();
    await loadTimetable();
  } catch (err) {
    showTimetableToast('Error deleting slot.', 'error');
  }
}

function clearSlotForm() {
  const form = document.getElementById('timetableForm');
  if (form) form.reset();
  const idInput = document.getElementById('slotId');
  if (idInput) idInput.value = '';
  const deleteBtn = document.getElementById('deleteSlotBtn');
  if (deleteBtn) deleteBtn.style.display = 'none';
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showTimetableToast(msg, type = '') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = type;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}
