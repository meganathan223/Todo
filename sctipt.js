const taskInp = document.querySelector(".task-inp");
const addBtn = document.querySelector(".add-btn");
const todoList = document.querySelector(".todo-list");
const textBox = document.querySelector(".text-box");

todoList.addEventListener("click", function (e) {
  const el = e.target;
  if (el.classList.contains("checked")) {
    let checkBtn = e.target;
    let text = e.target.nextElementSibling;
    let checked = checkBtn.classList.contains("fa-regular");
    if (checked) {
      checkBtn.classList.remove("fa-regular", "fa-circle");
      checkBtn.classList.add("fa-solid", "fa-circle-check");
      text.style.textDecoration = "line-through";
    } else {
      checkBtn.classList.remove("fa-solid", "fa-circle-check");
      checkBtn.classList.add("fa-regular", "fa-circle");
      text.style.textDecoration = "solid";
    }
  }

  if (el.classList.contains("remove")) {
    el.parentElement.remove();
  }
});

addBtn.addEventListener("click", function () {
  if (taskInp.value === "") return;
  addTodo(taskInp.value);
  taskInp.value = "";
});

function addTodo(todo) {
  const li = document.createElement("li");

  const div = document.createElement("div");
  div.className = "text-box";
  const i1 = document.createElement("i");
  i1.className = "fa-regular fa-circle checked";
  const p = document.createElement("p");
  p.textContent = todo;
  p.className = "task-text";

  div.appendChild(i1);
  div.appendChild(p);

  const i2 = document.createElement("i");
  i2.className = "fa-solid fa-xmark remove";
  li.appendChild(div);
  li.appendChild(i2);
  todoList.appendChild(li);
}
