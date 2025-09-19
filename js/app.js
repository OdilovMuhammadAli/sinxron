const elBtn = document.getElementById("btn");
const elInputBox = document.getElementById("input-box");
const elListContainer = document.getElementById("list-container");

elBtn.addEventListener("click", () => {
  if (document.body.classList.contains("dark")) {
    document.body.classList.remove("dark");
    localStorage.setItem("mode", "light");
  } else {
    document.body.classList.add("dark");
    localStorage.setItem("mode", "dark");
  }
});

window.addEventListener("storage", (e) => {
  if (e.key === "mode" && e.newValue === "dark") {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
});

function addTask() {
  if (elInputBox.value === "") {
    alert("You must write somthing!");
  } else {
    let li = document.createElement("li");
    li.innerHTML = elInputBox.value;
    elListContainer.appendChild(li);

    let editBtn = document.createElement("button");
    editBtn.innerHTML = "🪒";
    editBtn.className = "edit-btn";
    li.appendChild(editBtn);

    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
  }
  elInputBox.value = "";
  saveData();
}

elListContainer.addEventListener(
  "click",
  function (e) {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
      saveData();
    } else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
      saveData();
    }
    if (e.target.classList.contains("edit-btn")) {
      let li = e.target.parentElement;
      let newText = prompt("Edit task:", li.firstChild.textContent);
      if (newText) {
        li.firstChild.textContent = newText;
        saveData();
      }
    }
  },
  false
);
function saveData() {
  localStorage.setItem("data", elListContainer.innerHTML);
}
function showTask() {
  elListContainer.innerHTML = localStorage.getItem("data");
}
showTask();
