let notesBox = document.querySelector(".notes-box");


let showNotes = () => {
    notesBox.innerHTML = localStorage.getItem("notes");
}
showNotes();

function updateStorage() {
  localStorage.setItem("notes", notesBox.innerHTML);
}

let addNotes = () => {
  let inputBox = document.createElement("p");
  inputBox.setAttribute("contenteditable", "true");
  inputBox.setAttribute("placeholder", "What's on your mind today?");
  inputBox.classList.add("input-box");
  let deleteImg = document.createElement("img");
  deleteImg.src = "./Images/delete img.png";
  deleteImg.classList.add("delete-img");
  notesBox.appendChild(inputBox).appendChild(deleteImg);
  updateStorage();
};

notesBox.addEventListener("click", (e) => {
  if (e.target.tagName === "IMG") {
    e.target.parentElement.remove();
    updateStorage();
  } else if (e.target.tagName === "P") {
    e.target.addEventListener("keyup", () => {
      updateStorage();
    });
  }
});
