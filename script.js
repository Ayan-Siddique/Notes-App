let notes = JSON.parse(localStorage.getItem("notes")) || [];

// all selected elements ----------------------------------------------------------------------------------------

const addBtn = document.querySelector(".btn-add");
const closeBtn = document.querySelector("#btn-close");
const formContainer = document.querySelector(".form-container");
const cardContainer = document.querySelector(".card-container");
const upBtn = document.querySelector(".btn-up");
const downBtn = document.querySelector(".btn-down");
// form elements
const form = document.querySelector("form");
const titleInput = document.getElementById("title-inp");
const noteInput = document.getElementById("note-para");
const priorityInput = document.getElementById("priority-inp");

// error elements
const titleError = document.getElementById("title-error");
const noteError = document.getElementById("note-error");
const priorityError = document.getElementById("priority-error");

// functions ----------------------------------------------------------------------------------------
const addNote = () => {
  let newNote = {
    title: titleInput.value.trim(),
    note: noteInput.value.trim(),
    priority: priorityInput.value.trim(),
    createdAt: Date.now(),
  };

  notes = [...notes, newNote];
  localStorage.setItem("notes", JSON.stringify(notes));
};

const showNote = () => {
  let newHTML = ``;

  if (notes.length == 0) {
    cardContainer.innerHTML = `<div class="empty">
            <span><i class="fa-regular fa-face-smile" id="emoji"></i></span>
            <h2>Nothing Here</h2>
        </div>`;
    return;
  }

  notes.forEach(({ title, note, priority, createdAt }, i) => {
    newHTML += `
    <div class="card">
          <div class="card-header">
            <h2>${title}</h2>
            <span id="card-time">${timeAgo(createdAt)}</span>
          </div>

          <div class="card-body">
            <p>
              ${note}
            </p>
          </div>

          <div class="card-footer">
            <button class="progress" onclick ="removeNote(${i})">Done</button>

            <span class="priority"> ${priority} </span>
          </div>
        </div>
    `;
  });

  cardContainer.innerHTML = newHTML;

  document.querySelectorAll(".priority").forEach((priorityEl) => {
    const priority = priorityEl.textContent.trim();

    if (priority === "Emergency") {
      priorityEl.style.backgroundColor = "red";
      priorityEl.style.color = "white";
    } else if (priority === "Urgent") {
      priorityEl.style.backgroundColor = "orange";
      priorityEl.style.color = "white";
    } else if (priority === "Important") {
      priorityEl.style.backgroundColor = "yellow";
      priorityEl.style.color = "black";
    } else if (priority === "Normal") {
      priorityEl.style.backgroundColor = "blue";
      priorityEl.style.color = "white";
    }
  });
};

function removeNote(i) {
  notes.splice(i, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  showNote();
}
// event listeners ----------------------------------------------------------------------------------------

addBtn.addEventListener("click", () => {
  formContainer.classList.remove("hidden");
});

closeBtn.addEventListener("click", () => {
  formContainer.classList.add("hidden");
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let isValid = true;

  // reset errors
  titleError.textContent = "";
  noteError.textContent = "";
  priorityError.textContent = "";

  // Title validation
  if (titleInput.value.trim() === "") {
    titleError.textContent = "⚠️ Title is required!";
    isValid = false;
  } else if (titleInput.value.trim().length < 3) {
    titleError.textContent = "⚠️ Title must be at least 3 characters!";
    isValid = false;
  }

  // Note validation
  if (noteInput.value.trim() === "") {
    noteError.textContent = "⚠️ Note cannot be empty!";
    isValid = false;
  } else if (noteInput.value.trim().length < 10) {
    noteError.textContent = "⚠️ Note should be at least 10 characters!";
    isValid = false;
  } else if (noteInput.value.trim().length > 101) {
    noteError.textContent = "⚠️ Note can't be more than 50 characters!";
    isValid = false;
  }

  // Priority validation
  if (priorityInput.value === "") {
    priorityError.textContent = "⚠️ Please select a priority!";
    isValid = false;
  }

  //   main program
  if (isValid) {
    addNote();
    showNote();
    formContainer.classList.add("hidden");
    form.reset();
  }
});

upBtn.addEventListener("click", () => {
  let firstChild = cardContainer.firstElementChild;
  if (firstChild) {
    cardContainer.append(firstChild);
  }
});

downBtn.addEventListener("click", () => {
  let lastChild = cardContainer.lastElementChild;
  if (lastChild) {
    cardContainer.prepend(lastChild);
  }
});

cardContainer.addEventListener("wheel", (event) => {
  let lastChild = cardContainer.lastElementChild;
  let firstChild = cardContainer.firstElementChild;
  if (event.deltaY > 0) {
    console.log("Scrolling down");
    if (lastChild) {
      cardContainer.prepend(lastChild);
    }
    // Perform actions for scrolling down
  } else if (event.deltaY < 0) {
    console.log("Scrolling up");
    if (firstChild) {
      cardContainer.append(firstChild);
    }
    // Perform actions for scrolling up
  }
});
// least required  ----------------------------------------------------------------------------------------
function timeAgo(timestamp) {
  const now = Date.now();
  const seconds = Math.floor((now - timestamp) / 1000);

  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} day${days > 1 ? "s" : ""} ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months > 1 ? "s" : ""} ago`;
  const years = Math.floor(months / 12);
  return `${years} year${years > 1 ? "s" : ""} ago`;
}

// functions call ----------------------------------------------------------------------------------------

showNote();
setInterval(showNote, 60000); // update every 1 min
