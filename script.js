// تحميل المهام من localStorage أو مصفوفة جديدة
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const totalSpan = document.getElementById("total");
const completedSpan = document.getElementById("completed");
const remainingSpan = document.getElementById("remaining");

// تحديث الشاشة
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task.text;
    if (task.completed) li.classList.add("completed");

    // عند الضغط على النص → تغيير حالة
    li.addEventListener("click", () => toggleTask(task.id));

    // زر تعديل
    const editBtn = document.createElement("button");
    editBtn.textContent = "تعديل";
    editBtn.className = "edit";
    editBtn.addEventListener("click", () => editTask(task.id));

    // زر حذف
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "حذف";
    deleteBtn.className = "delete";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  updateStats();
}

// إضافة مهمة جديدة
function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return;

  const newTask = {
    id: Date.now(),
    text,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
  taskInput.value = "";
}
// إضافة مهمة عند الضغط على Enter
taskInput.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});

// تغيير حالة المهمة
function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

// تعديل مهمة
function editTask(id) {
  const newText = prompt("عدّل نص المهمة:");
  if (newText) {
    tasks = tasks.map(task =>
      task.id === id ? { ...task, text: newText } : task
    );
    saveTasks();
    renderTasks();
  }
}

// حذف مهمة
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

// حفظ المهام
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// تحديث الإحصائيات
function updateStats() {
  totalSpan.textContent = tasks.length;
  completedSpan.textContent = tasks.filter(t => t.completed).length;
  remainingSpan.textContent = tasks.filter(t => !t.completed).length;
}

// ربط زر الإضافة
addBtn.addEventListener("click", addTask);

// عرض المهام عند فتح الصفحة
renderTasks();
// زر حذف الكل
const clearAllBtn = document.getElementById("clearAllBtn");

function clearAllTasks() {
  if (confirm("هل أنت متأكد أنك تريد حذف كل المهام؟")) {
    tasks = [];
    saveTasks();
    renderTasks();
  }
}

clearAllBtn.addEventListener("click", clearAllTasks);

