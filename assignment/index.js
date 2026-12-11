const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");
const cityInput = document.getElementById("city");

const form = document.getElementById("my-form");
const tableBody = document.getElementById("user-table-body");
const submitBtn = document.getElementById("submit");

const searchInput = document.getElementById("search");
const cityFilter = document.getElementById("city-filter");
const sortSelect = document.getElementById("sort-users");

const emptyState = document.getElementById("empty-state");

// Modal elements
const appModal = document.getElementById("app-modal");
const modalTitle = document.getElementById("modal-title");
const modalMessage = document.getElementById("modal-message");
const modalIcon = document.getElementById("modal-icon");
const modalCancel = document.getElementById("modal-cancel");
const modalConfirm = document.getElementById("modal-confirm");

let editingId = null;
let modalResolver = null;

// INLINE FORM VALIDATION

function showError(input, message) {
  const errorElement = document.getElementById(`${input.id}-error`);

  errorElement.textContent = message;

  input.classList.add("input-error");
  input.classList.remove("input-success");

  input.setAttribute("aria-invalid", "true");
}

function clearError(input) {
  const errorElement = document.getElementById(`${input.id}-error`);

  errorElement.textContent = "";

  input.classList.remove("input-error", "input-success");

  input.removeAttribute("aria-invalid");
}

function clearAllErrors() {
  [nameInput, emailInput, ageInput, cityInput].forEach(clearError);
}

// GET USERS

function getUsers() {
  try {
    const data = JSON.parse(localStorage.getItem("mydata") || "[]");

    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Invalid localStorage data:", error);
    return [];
  }
}

// SAVE USERS

function saveUsers(users) {
  localStorage.setItem("mydata", JSON.stringify(users));
}

// CUSTOM MODAL

function showModal({
  title = "Notice",
  message = "",
  type = "info",
  confirmText = "Okay",
  cancelText = "Cancel",
  showCancel = false,
} = {}) {
  if (!appModal) {
    console.error("Modal HTML is missing.");
    return Promise.resolve(false);
  }

  const icons = {
    success: "✓",
    error: "!",
    warning: "!",
    info: "i",
  };

  modalTitle.textContent = title;
  modalMessage.textContent = message;

  modalIcon.textContent = icons[type] || icons.info;
  modalIcon.className = `modal-icon ${type}`;

  modalConfirm.textContent = confirmText;
  modalCancel.textContent = cancelText;

  modalCancel.hidden = !showCancel;

  appModal.hidden = false;

  appModal.classList.remove("is-closing");

  document.body.classList.add("modal-open");

  requestAnimationFrame(() => {
    appModal.classList.add("is-visible");
    modalConfirm.focus();
  });

  return new Promise((resolve) => {
    modalResolver = resolve;
  });
}

// CLOSE MODAL

function closeModal(result = false) {
  if (!appModal || appModal.hidden) return;

  appModal.classList.remove("is-visible");
  appModal.classList.add("is-closing");

  window.setTimeout(() => {
    appModal.hidden = true;

    appModal.classList.remove("is-closing");

    document.body.classList.remove("modal-open");
  }, 180);

  if (modalResolver) {
    modalResolver(result);
    modalResolver = null;
  }
}

// Modal button events

modalConfirm.addEventListener("click", () => {
  closeModal(true);
});

modalCancel.addEventListener("click", () => {
  closeModal(false);
});

// Close on overlay click

appModal.addEventListener("click", (event) => {
  if (event.target === appModal) {
    closeModal(false);
  }
});

// Close on Escape key

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !appModal.hidden) {
    closeModal(false);
  }
});

// DASHBOARD STATISTICS

function updateDashboard() {
  const users = getUsers();

  document.getElementById("total-users").textContent = users.length;

  document.getElementById("active-users").textContent = users.length;

  document.getElementById("record-count").textContent = users.length;
}

// CITY FILTER

function updateCityFilter() {
  const users = getUsers();

  const selectedCity = cityFilter.value;

  const cities = [
    ...new Set(users.map((user) => user.city.trim()).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b));

  cityFilter.innerHTML = `
    <option value="">All Cities</option>

    ${cities
      .map(
        (city) => `
          <option value="${escapeHTML(city)}">
            ${escapeHTML(city)}
          </option>
        `,
      )
      .join("")}
  `;

  if (cities.includes(selectedCity)) {
    cityFilter.value = selectedCity;
  }
}

// ESCAPE HTML

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

// RENDER USERS

function renderData() {
  let users = getUsers();

  // Search

  const searchValue = searchInput.value.trim().toLowerCase();

  if (searchValue) {
    users = users.filter((user) =>
      [user.name, user.email, user.city].some((value) =>
        String(value).toLowerCase().includes(searchValue),
      ),
    );
  }

  // City filter

  const selectedCity = cityFilter.value;

  if (selectedCity) {
    users = users.filter(
      (user) => user.city.toLowerCase() === selectedCity.toLowerCase(),
    );
  }

  // Sorting

  if (sortSelect.value === "asc") {
    users.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortSelect.value === "desc") {
    users.sort((a, b) => b.name.localeCompare(a.name));
  }

  // Display table

  tableBody.innerHTML = users
    .map(
      (user) => `

        <tr>
          <td>${escapeHTML(user.id)}</td>

          <td>${escapeHTML(user.name)}</td>

          <td>${escapeHTML(user.email)}</td>

          <td>${escapeHTML(user.age)}</td>

          <td>${escapeHTML(user.city)}</td>

          <td>
            <button
              type="button"
              onclick="EditUser('${escapeHTML(user.id)}')"
            >
              Edit
            </button>

            <button
              type="button"
              onclick="DeleteUser('${escapeHTML(user.id)}')"
            >
              Delete
            </button>
          </td>
        </tr>

      `,
    )
    .join("");

  // Empty state

  emptyState.style.display = users.length === 0 ? "block" : "none";

  if (searchValue || selectedCity) {
    emptyState.querySelector("h3").textContent = "No matching users";

    emptyState.querySelector("p").textContent =
      "Try changing your search or filter.";
  } else {
    emptyState.querySelector("h3").textContent = "No users found";

    emptyState.querySelector("p").textContent =
      "Add your first user to get started.";
  }

  updateDashboard();
}

// RESET FORM

function resetForm() {
  form.reset();

  clearAllErrors();

  editingId = null;

  submitBtn.innerHTML = "+ Add User";
}

// CREATE / UPDATE USER

async function getData(event) {
  event.preventDefault();

  const users = getUsers();

  const name = nameInput.value.trim();

  const email = emailInput.value.trim().toLowerCase();

  const age = Number(ageInput.value);

  const city = cityInput.value.trim();

  // INLINE VALIDATION

  clearAllErrors();

  let isValid = true;

  // Name validation

  if (!name) {
    showError(nameInput, "Name is required.");
    isValid = false;
  } else if (name.length < 3) {
    showError(nameInput, "Name must contain at least 3 characters.");

    isValid = false;
  }

  // Email validation

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) {
    showError(emailInput, "Email is required.");
    isValid = false;
  } else if (!emailPattern.test(email)) {
    showError(emailInput, "Please enter a valid email address.");

    isValid = false;
  }

  // Age validation

  if (!ageInput.value.trim()) {
    showError(ageInput, "Age is required.");
    isValid = false;
  } else if (!Number.isInteger(age) || age < 1 || age > 120) {
    showError(ageInput, "Age must be a whole number between 1 and 120.");

    isValid = false;
  }

  // City validation

  if (!city) {
    showError(cityInput, "City is required.");
    isValid = false;
  }

  // Duplicate email validation

  const emailExists = users.some(
    (user) => user.email.toLowerCase() === email && user.id !== editingId,
  );

  if (email && emailPattern.test(email) && emailExists) {
    showError(emailInput, "This email address is already registered.");

    isValid = false;
  }

  // Stop submission if validation fails

  if (!isValid) {
    const firstInvalidInput = [nameInput, emailInput, ageInput, cityInput].find(
      (input) => input.classList.contains("input-error"),
    );

    firstInvalidInput?.focus();

    return;
  }

  const wasEditing = Boolean(editingId);

  // Create user object

  const userData = {
    id:
      editingId ||
      Date.now().toString(36) + Math.random().toString(36).substring(2),

    name,
    email,
    age,
    city,
  };

  // Update or Create

  if (editingId) {
    const updatedUsers = users.map((user) =>
      user.id === editingId ? userData : user,
    );

    saveUsers(updatedUsers);
  } else {
    users.push(userData);

    saveUsers(users);
  }

  // Refresh dashboard

  resetForm();

  updateCityFilter();

  renderData();

  // Success modal

  await showModal({
    title: wasEditing ? "User updated" : "User created",

    message: wasEditing
      ? `${name}'s details have been updated successfully.`
      : `${name} has been added to your user directory.`,

    type: "success",
  });
}

// EDIT USER

function EditUser(id) {
  const users = getUsers();

  const selectedUser = users.find((user) => user.id === id);

  if (!selectedUser) return;

  clearAllErrors();

  nameInput.value = selectedUser.name;

  emailInput.value = selectedUser.email;

  ageInput.value = selectedUser.age;

  cityInput.value = selectedUser.city;

  editingId = id;

  submitBtn.innerHTML = "Update User";

  form.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
}

// DELETE USER
async function DeleteUser(id) {
  const users = getUsers();

  const selectedUser = users.find((user) => user.id === id);

  if (!selectedUser) return;

  // Confirmation modal

  const confirmed = await showModal({
    title: "Delete user?",

    message: `Are you sure you want to delete ${selectedUser.name}? This action cannot be undone.`,

    type: "warning",

    confirmText: "Yes, delete",

    cancelText: "Keep user",

    showCancel: true,
  });

  if (!confirmed) return;

  // Delete user

  const updatedUsers = users.filter((user) => user.id !== id);

  saveUsers(updatedUsers);

  // Reset if currently editing deleted user

  if (editingId === id) {
    resetForm();
  }

  updateCityFilter();

  renderData();

  // Success modal

  await showModal({
    title: "User deleted",

    message: `${selectedUser.name} has been removed from your directory.`,

    type: "success",
  });
}

// EVENT LISTENERS

searchInput.addEventListener("input", renderData);

cityFilter.addEventListener("change", renderData);

sortSelect.addEventListener("change", renderData);

form.addEventListener("submit", getData);

// Reset event

form.addEventListener("reset", () => {
  editingId = null;

  clearAllErrors();

  submitBtn.innerHTML = "+ Add User";
});

// Clear errors while typing

[nameInput, emailInput, ageInput, cityInput].forEach((input) => {
  input.addEventListener("input", () => {
    clearError(input);
  });
});

// INITIAL RENDER

updateCityFilter();

renderData();
