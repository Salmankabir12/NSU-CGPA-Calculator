const GRADE_POINTS = {
  'A': 4.0,
  'A-': 3.7,
  'B+': 3.3,
  'B': 3.0,
  'B-': 2.7,
  'C+': 2.3,
  'C': 2.0,
  'C-': 1.7,
  'D+': 1.3,
  'D': 1.0,
  'F': 0.0,
};

let courseCounter = 0;

function createCourseRow() {
  courseCounter++;
  const row = document.createElement('tr');
  row.dataset.id = courseCounter;

  const nameCell = document.createElement('td');
  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.placeholder = 'Course Name';
  nameInput.className = 'course-name';
  nameInput.id = `name-${courseCounter}`;
  nameCell.appendChild(nameInput);

  const creditCell = document.createElement('td');
  const creditInput = document.createElement('input');
  creditInput.type = 'number';
  creditInput.min = '0';
  creditInput.step = '0.5';
  creditInput.placeholder = 'Credits';
  creditInput.className = 'course-credit';
  creditInput.id = `credit-${courseCounter}`;
  creditCell.appendChild(creditInput);

  const gradeCell = document.createElement('td');
  const gradeSelect = document.createElement('select');
  gradeSelect.className = 'course-grade';
  gradeSelect.id = `grade-${courseCounter}`;
  const grades = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'F'];
  grades.forEach(g => {
    const opt = document.createElement('option');
    opt.value = g;
    opt.textContent = g;
    gradeSelect.appendChild(opt);
  });
  gradeCell.appendChild(gradeSelect);

  const removeCell = document.createElement('td');
  const removeBtn = document.createElement('button');
  removeBtn.className = 'btn-remove';
  removeBtn.textContent = '×';
  removeBtn.setAttribute('aria-label', 'Remove course');
  removeBtn.addEventListener('click', () => removeCourseRow(row));
  removeCell.appendChild(removeBtn);

  row.appendChild(nameCell);
  row.appendChild(creditCell);
  row.appendChild(gradeCell);
  row.appendChild(removeCell);

  return row;
}

function removeCourseRow(row) {
  if (document.querySelectorAll('#courseTableBody tr').length <= 1) return;
  row.remove();
}

function addCourseRow() {
  const tbody = document.getElementById('courseTableBody');
  tbody.appendChild(createCourseRow());
}

function resetAll() {
  document.getElementById('prevCr').value = '';
  document.getElementById('prevCg').value = '';
  document.getElementById('resultsSection').style.display = 'none';
  const tbody = document.getElementById('courseTableBody');
  tbody.innerHTML = '';
  courseCounter = 0;
  for (let i = 0; i < 3; i++) {
    addCourseRow();
  }
}

function calculateCGPA() {
  const rows = document.querySelectorAll('#courseTableBody tr');
  let totalGradePoints = 0;
  let totalCredits = 0;
  let hasError = false;

  rows.forEach(row => {
    const creditInput = row.querySelector('.course-credit');
    const gradeSelect = row.querySelector('.course-grade');
    const credit = parseFloat(creditInput.value);
    const grade = gradeSelect.value;

    if (isNaN(credit) || credit <= 0) return;

    const gradePoint = GRADE_POINTS[grade];
    totalGradePoints += credit * gradePoint;
    totalCredits += credit;
  });

  if (totalCredits === 0) {
    alert('Please add at least one course with valid credits.');
    return;
  }

  const prevCr = parseFloat(document.getElementById('prevCr').value);
  const prevCg = parseFloat(document.getElementById('prevCg').value);

  if (!isNaN(prevCr) && !isNaN(prevCg) && prevCr > 0) {
    totalGradePoints += prevCr * prevCg;
    totalCredits += prevCr;
  }

  const cgpa = totalGradePoints / totalCredits;

  document.getElementById('totalCredits').textContent = totalCredits;
  document.getElementById('cgpaResult').textContent = cgpa.toFixed(2);
  document.getElementById('resultsSection').style.display = 'flex';
}

document.addEventListener('DOMContentLoaded', () => {
  for (let i = 0; i < 3; i++) {
    addCourseRow();
  }

  document.getElementById('addCourseBtn').addEventListener('click', addCourseRow);
  document.getElementById('calculateBtn').addEventListener('click', calculateCGPA);
  document.getElementById('resetBtn').addEventListener('click', resetAll);
});
