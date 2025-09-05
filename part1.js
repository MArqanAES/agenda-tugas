
let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addButton");
let taskList = document.getElementById("taskList");


let tasks = [];


// Fungsi untuk menampilkan daftar tugas
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Hapus";
    deleteBtn.classList.add("delete-button");
    deleteBtn.addEventListener("click", () => {
      deleteTask(index);
    });
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// Render awal (saat halaman pertama kali dibuka)
renderTasks();


// Fungsi untuk menambah tugas baru
function addTask() {
  const task = taskInput.value.trim();
  if (task === "") {
    alert("Tugas tidak boleh kosong!");
  } else {
    tasks.push(task);
    renderTasks();
    taskInput.value = "";
  }
}

// Event listener saat tombol "Tambah" diklik
addBtn.addEventListener("click", addTask);

// Event listener untuk menambahkan dengan menekan tombol "Enter"
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

// Fungsi untuk menghapus tugas berdasarkan index
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

