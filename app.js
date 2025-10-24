let inp = document.querySelector("input");
let addTask = document.querySelector(".add-btn");
let taskBox = document.querySelector(".tasks");
let placeholderText = document.querySelector(".input-text");

// let taskArr = [];
// taskArr.push(inp.value);
// for (let i = 0; i < taskArr.length; i++) {
//     localStorage.setItem("ToDo", taskArr)
// }
// console.log(localStorage.getItem("ToDo"));
// localStorage.clear();

addTask.addEventListener("click", () => {

    let newP = document.createElement("p");
    newP.innerText = inp.value;
    taskBox.appendChild(newP);
    inp.value = "";
    let newDiv = document.createElement("div");
    let Done = document.createElement("button");
    Done.classList.add("done");
    Done.innerText = "Done";
    let delBtn = document.createElement("button");
    delBtn.classList.add("delete");
    delBtn.innerText = "Delete";
    newDiv.appendChild(Done);
    newDiv.appendChild(delBtn);
    newP.appendChild(newDiv);
});


taskBox.addEventListener("click", (event) => {

    if (event.target.innerText == "Delete") {

        let parent = event.target.parentElement;
        let grandParent = parent.parentElement;
        grandParent.remove();
    }
    if (event.target.innerText == "Done") {
        let parent = event.target.parentElement;
        let grandParent = parent.parentElement;
        grandParent.style.textDecoration = "line-through";
        event.target.innerText = "Undo";
    }
    else if (event.target.innerText == "Undo") {
        let parent = event.target.parentElement;
        let grandParent = parent.parentElement;
        grandParent.style.textDecoration = "none";
        event.target.innerText = "Done";
    }
});