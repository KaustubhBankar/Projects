const form = document.getElementById("todoForm");
    const taskList = document.getElementById("taskList");
    const progressBar = document.getElementById("progressBar");
    const progressNumbers = document.getElementById("progressNumbers");

    let totalTasks = 0;
    let completedTasks = 0;

    form.addEventListener("submit", function(e) {
      e.preventDefault();

      const title = document.getElementById("taskTitle").value;
      const desc = document.getElementById("taskDesc").value;
      const date = document.getElementById("dueDate").value;
      const priority = document.getElementById("priority").value;

      const task = document.createElement("div");
      task.className = "p-4 border rounded-xl shadow flex flex-col md:flex-row md:items-center md:justify-between bg-gray-50 hover:bg-gray-100 transition";

      task.innerHTML = `
        <div>
          <h2 class="font-bold text-lg text-indigo-700">${title}</h2>
          <p class="text-gray-600 text-sm">${desc}</p>
          <p class="text-gray-500 text-sm">📅 ${date}</p>
          <span class="inline-block mt-2 px-3 py-1 text-xs font-semibold rounded-full ${priority === 'High' ? 'bg-red-200 text-red-800' : priority === 'Medium' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800'}">${priority}</span>
        </div>
        <div class="flex gap-2 mt-3 md:mt-0">
          <button onclick="markDone(this)" class="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm">✔ Done</button>
          <button onclick="deleteTask(this)" class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm">🗑 Delete</button>
        </div>
      `;

      taskList.appendChild(task);
      totalTasks++;
      updateProgress();

      form.reset();
    });

    function deleteTask(btn) {
      const task = btn.parentElement.parentElement;
      if (task.classList.contains("line-through")) {
        completedTasks--;
      }
      task.remove();
      totalTasks--;
      updateProgress();
    }

    function markDone(btn) {
      const task = btn.parentElement.parentElement;
      task.classList.add("opacity-60", "line-through");
      btn.remove();
      completedTasks++;
      updateProgress();
    }

    function updateProgress() {
      const percent = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
      progressBar.style.width = percent + "%";
      progressNumbers.textContent = `${completedTasks}/${totalTasks}`;
    }