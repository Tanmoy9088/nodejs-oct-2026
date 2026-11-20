const userForm = document.getElementById("userForm");
const userData = document.getElementById("userData");

userForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  const user = {
    name: name,
    email: email,
    phone: phone,
  }

  const jsonData = JSON.stringify(user);

  localStorage.setItem("userInfo", jsonData);

  alert("User data saved successfully!");

  displayUserData();

  userForm.reset();
});

function displayUserData() {
  const savedData = localStorage.getItem("userInfo");

  if (savedData) {
    const user = JSON.parse(savedData);

    userData.innerHTML = `
            <p>Name: ${user.name}</p>
            <p>Email: ${user.email}</p>
            <p>Phone: ${user.phone}</p>
        `;
  } else {
    userData.innerHTML = "<p>No user information found.</p>";
  }
}

displayUserData();
