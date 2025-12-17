let todoList = [
  /*{ name: "Study", duedate: "25-02-22" },
        { name: "washing clothes", duedate: "26-02-22" },*/
];
renderTodoList();

function renderTodoList() {
  let todoListHTML = "";

  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];
    //const name = todoObject.name;
    //const duedate = todoObject.duedate;
    const { name, duedate } = todoObject;
    const html = `
                  <div>${name} </div>
                  <div>${duedate} </div>
                  <button onclick="todoList.splice(${i}, 1);
                    renderTodoList();" class="delete-todo-button">Delete</button>`;
    todoListHTML += html;
  }

  document.querySelector(".js-todo-List").innerHTML = todoListHTML;
}

function addTodo() {
  const inputElement = document.querySelector(".js-name-input");
  const name = inputElement.value;

  const dateInputElement = document.querySelector(".js-due-date-input");
  const duedate = dateInputElement.value;
  todoList.push({ name, duedate });

  inputElement.value = "";
  dateInputElement.value = "";
  renderTodoList();
}
