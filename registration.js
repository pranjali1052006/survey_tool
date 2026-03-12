function validateRegistration() {
  const name = document.getElementById("name").value.trim();
  const roll = document.getElementById("roll").value.trim();
  const email = document.getElementById("email").value.trim();
  const dept = document.getElementById("dept").value;
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;

  if (name === "" || roll === "" || email === "" || dept === "") {
    alert("Please fill all required fields");
    return false;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return false;
  }

  if (password !== confirm) {
    alert("Passwords do not match");
    return false;
  }

  alert("Registration successful!");
  return true; // will later submit to servlet
}
