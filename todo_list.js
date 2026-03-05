const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.querySelector(".tasks-list");
const numbers = document.getElementById("numbers");
const progress = document.getElementById("progress");

let totalTasks = 0;
let completedTasks = 0;

// ✅ Function to update stats and progress bar
function updateStats() {
  numbers.textContent = `${completedTasks} / ${totalTasks}`;
  const percent = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;
  progress.style.width = percent + "%";
}

// ✅ Function to create a task item
function createTask(text) {
  const li = document.createElement("li");
  li.style.display = "flex";
  li.style.alignItems = "center";
  li.style.justifyContent = "space-between";
  li.style.marginTop = "15px";
  li.style.paddingLeft = "7px";
  li.style.border = "1px solid rgb(43, 8, 77)";
  li.style.borderRadius = "10px";
  li.style.backgroundColor = "rgb(163, 120, 207)";
  
// for checkbox and span text
  const left = document.createElement("div");
  left.style.height = "30px";
  left.style.width = "450px";

  left.style.display = "flex";
  left.style.alignItems = "center";
  left.style.gap = "10px";

  // for chekbox
const divForCheckbox = document.createElement("div");
  divForCheckbox.style.height= "18px";
  divForCheckbox.style.width = "18px";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.style.width = "100%";
  checkbox.style.height = "100%";
  divForCheckbox.appendChild(checkbox);

  // for span text
divForSpan = document.createElement("div");
  divForSpan.style.height = "18px";
  divForSpan.style.width = "400px";

  const span = document.createElement("span");
  span.style.height = "100%";
  span.style.width = "100%";   
  span.style.wordBreak = "break-word"; 
  span.textContent = text;
  span.style.fontSize = "18px";
  divForSpan.appendChild(span);

  left.appendChild(divForCheckbox);
  left.appendChild(divForSpan);

  // for delete button
const delBtn = document.createElement("button");
  delBtn.textContent = "✖";
  delBtn.style.backgroundColor = "transparent";
  delBtn.style.border = "none";
  delBtn.style.fontSize = "18px";
  delBtn.style.cursor = "pointer";

  li.appendChild(left);
  li.appendChild(delBtn);

  taskList.appendChild(li);

  // Events
  checkbox.addEventListener("change", () => {
    checkbox.checked ? completedTasks++ : completedTasks--;
    updateStats();
  });

  delBtn.addEventListener("click", () => {
    if (checkbox.checked) {
      completedTasks--;
      totalTasks--;
    }
    li.remove();
    updateStats();
  });
}

// ✅ Event to add task
addButton.addEventListener("click", (e) => {
  e.preventDefault();
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Write something to add task");
  }
  else {
 createTask(taskText);
  taskInput.value = "";
  totalTasks++;
  updateStats();
  }

 
});
