const token = localStorage.getItem("token");
const welcome = document.getElementById("welcome");
const email = document.getElementById("email");
const logoutBtn = document.getElementById("logoutBtn");

async function loadProfile() {
  if (!token) {
    window.location.href = "login.html";
    return;
  }

  const response = await fetch("/api/profile", {
    headers: { Authorization: "Bearer " + token }
  });

  if (!response.ok) {
    localStorage.removeItem("token");
    window.location.href = "login.html";
    return;
  }

  const user = await response.json();
  welcome.innerText = "Welcome, " + user.name;
  email.innerText = "Email: " + user.email;
}

logoutBtn.addEventListener("click", async () => {
  await fetch("/api/logout", {
    method: "POST",
    headers: { Authorization: "Bearer " + token }
  });

  localStorage.removeItem("token");
  window.location.href = "login.html";
});

loadProfile();
