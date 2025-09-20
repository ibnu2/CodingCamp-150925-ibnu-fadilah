let todos = [];
const form = document.getElementById("todo-form");
const taskInput = document.getElementById("task");
const deadlineInput = document.getElementById("deadline");
const list = document.getElementById("todo-list");
const alertSound = document.getElementById("alert-sound");

let editIndex = null; // untuk track jika sedang edit

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const task = taskInput.value.trim();
  const deadline = new Date(deadlineInput.value);

  if (task && deadline) {
    if (editIndex === null) {
      // tambah baru
      todos.push({ task, deadline, done: false });
    } else {
      // update data yang diedit
      todos[editIndex].task = task;
      todos[editIndex].deadline = deadline;
      editIndex = null;
      form.querySelector("button").textContent = "Tambah"; // reset button
    }
    render();
    taskInput.value = "";
    deadlineInput.value = "";
  }
});

function render() {
  list.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = todo.done ? "done" : "";

    const text = document.createElement("span");
    text.textContent = `${todo.task} (due: ${todo.deadline.toLocaleString()})`;

    const actions = document.createElement("div");

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "✔";
    doneBtn.onclick = () => {
      todos[index].done = !todos[index].done;
      render();
    };

    const editBtn = document.createElement("button");
    editBtn.textContent = "✎";
    editBtn.className = "edit-btn";
    editBtn.onclick = () => {
      taskInput.value = todos[index].task;
      deadlineInput.value = toDatetimeLocal(todos[index].deadline);
      editIndex = index;
      form.querySelector("button").textContent = "Update";
    };

    const delBtn = document.createElement("button");
    delBtn.textContent = "🗑";
    delBtn.onclick = () => {
      todos.splice(index, 1);
      render();
    };

    actions.appendChild(doneBtn);
    actions.appendChild(editBtn);
    actions.appendChild(delBtn);
    li.appendChild(text);
    li.appendChild(actions);
    list.appendChild(li);
  });
}

// helper function ubah Date ke format datetime-local (YYYY-MM-DDTHH:mm)
function toDatetimeLocal(date) {
  const pad = (n) => (n < 10 ? "0" + n : n);
  return (
    date.getFullYear() +
    "-" +
    pad(date.getMonth() + 1) +
    "-" +
    pad(date.getDate()) +
    "T" +
    pad(date.getHours()) +
    ":" +
    pad(date.getMinutes())
  );
}

// Cek deadline setiap 5 detik
setInterval(() => {
  const now = new Date();
  todos.forEach(todo => {
    if (!todo.done && now >= todo.deadline) {
      alertSound.play();
      alert(`Pengingat: Tugas "${todo.task}" sudah jatuh tempo!`);
      todo.done = true; // otomatis dianggap selesai setelah reminder
      render();
    }
  });
}, 5000);
