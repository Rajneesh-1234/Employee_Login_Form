function login() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;

  if (email === "admin@gmail.com" && pass === "123456") {
    window.location = "dashboard.html";
  } else {
    alert("Invalid Login Credentials!");
  }
}
