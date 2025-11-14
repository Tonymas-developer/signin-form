const password = document.querySelector(".form-group input[type='password']");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {
  //   if (password.value === "") {
  //   }

  //   const type =
  //     passwordInput.getAttribute("type") === "password" ? "text" : "password";
  //   passwordInput.setAttribute("type", type);

  //

  if (password.value.trim() === "") return;

  if (password.type === "password") {
    password.type = "text";
    this.classList.toggle("fa-eye");
    this.classList.toggle("fa-eye-slash");
  } else {
    password.type = "password";
    this.classList.toggle("fa-eye");
    this.classList.toggle("fa-eye-slash");
  }
});
