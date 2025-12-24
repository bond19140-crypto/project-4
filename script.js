const todoInput = document.getElementById("todoInput");
const addTodoBtn = document.getElementById("addTodoBtn");
const todoList = document.getElementById("todoList");
const totalTodosEl = document.getElementById("totalTodos");
const completedTodosEl = document.getElementById("completedTodos");
const clearAllBtn = document.getElementById("clearAllBtn");
const emptyMessage = document.getElementById("emptyMessage");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function updateStats() {
  totalTodosEl.textContent = todos.length;
  completedTodosEl.textContent = todos.filter(todo => todo.completed).length;
  emptyMessage.style.display = todos.length === 0 ? "block" : "none";
}

function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = todo.text;
    if (todo.completed) span.classList.add("completed");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.onclick = () => {
      todo.completed = !todo.completed;
      saveTodos();
      renderTodos();
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    };

    li.append(span, completeBtn, deleteBtn);
    todoList.appendChild(li);
  });

  updateStats();
}

addTodoBtn.addEventListener("click", () => {
  const text = todoInput.value.trim();

  if (text === "") {
    alert("Please enter a todo!");
    return;
  }

  todos.push({ text, completed: false });
  todoInput.value = "";
  addTodoBtn.disabled = true;

  saveTodos();
  renderTodos();
});

todoInput.addEventListener("input", () => {
  addTodoBtn.disabled = todoInput.value.trim() === "";
});

clearAllBtn.addEventListener("click", () => {
  todos = [];
  saveTodos();
  renderTodos();
});

renderTodos();