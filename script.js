function saveUp() {
      let userInput = document.getElementById("task").value.trim();
      let displayArea = document.getElementById("display");

      if (userInput) {
        displayArea.innerHTML += `
          <div class="task-entry">
            <input type="checkbox">
            <p class="fs-4 text-success p-2">${userInput}</p>
          </div>
        `;
        document.getElementById("task").value = '';
      }
    }