let add = document.querySelector(".btn");
let note = document.querySelector(".note");
let notes = document.querySelector(".notes");
function addNote() {
  let newNote = note.cloneNode(true);
  newNote.style.display = "block";
  notes.appendChild(newNote);
  saveNotes();
  newNote.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      newNote.querySelector(".text").removeAttribute("contenteditable");
      saveNotes();
    }
  });
}
notes.addEventListener("click", (e) => {
  if (e.target.tagName === "IMG") {
    e.target.parentElement.remove();
    saveNotes();
  }
});
add.onclick = addNote;
// save data to local storage
function saveNotes() {
  let notesArr = [];
  document.querySelectorAll(".note").forEach((n) => {
    if (
      getComputedStyle(n).display !== "none" &&
      n.querySelector(".text").textContent !== ""
    ) {
      notesArr.push(n.querySelector(".text").textContent);
    }
  });
  localStorage.setItem("notes", JSON.stringify(notesArr));
}
window.addEventListener("DOMContentLoaded", onload);
// onload notes
function onload() {
  let saved = JSON.parse(localStorage.getItem("notes")) || [];
  saved.forEach((n) => {
    let newNote = note.cloneNode(true);
    newNote.querySelector(".text").textContent = n;
    newNote.style.display = "block";
    newNote.querySelector(".text").removeAttribute("contenteditable");
    notes.appendChild(newNote);
  });
}
