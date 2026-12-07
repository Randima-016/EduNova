
/* =================================
   EDUNOVA - WEBSITE UTILITIES
================================= */

// Website notification
export function showNotification(message) {
  alert(message);
}

// Search courses
export function searchCourses(courses, searchText) {
  return courses.filter(course =>
    course.name.toLowerCase().includes(searchText.toLowerCase())
  );
}

// Save student information
export function saveStudent(student) {
  localStorage.setItem(
    "edunova_student",
    JSON.stringify(student)
  );
}

// Get student information
export function getStudent() {
  const student = localStorage.getItem("edunova_student");

  return student ? JSON.parse(student) : null;
}

// Remove student information
export function logoutStudent() {
  localStorage.removeItem("edunova_student");
}

// Save completed lessons
export function saveProgress(courseName, progress) {
  const allProgress = JSON.parse(
    localStorage.getItem("edunova_progress") || "{}"
  );

  allProgress[courseName] = progress;

  localStorage.setItem(
    "edunova_progress",
    JSON.stringify(allProgress)
  );
}

// Get learning progress
export function getProgress() {
  return JSON.parse(
    localStorage.getItem("edunova_progress") || "{}"
  );
}

// Dark mode
export function toggleDarkMode() {
  const enabled = document.body.classList.toggle("dark-mode");

  localStorage.setItem(
    "edunova_dark_mode",
    enabled ? "true" : "false"
  );
}

// Load saved theme
export function loadTheme() {
  const darkMode =
    localStorage.getItem("edunova_dark_mode") === "true";

  document.body.classList.toggle("dark-mode", darkMode);
}

// Welcome message
export function getWelcomeMessage() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good Morning!";
  if (hour < 18) return "Good Afternoon!";

  return "Good Evening!";
}

// Quiz score calculation
export function calculateQuizScore(answers, questions) {
  let correct = 0;

  questions.forEach((question, index) => {
    if (answers[index] === question.answer) {
      correct++;
    }
  });

  return {
    correct,
    total: questions.length,
    percentage: questions.length
      ? Math.round((correct / questions.length) * 100)
      : 0
  };
}
