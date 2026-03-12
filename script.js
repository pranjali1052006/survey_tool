function validateLogin() {
  if (roll.value === "" || password.value === "") {
    alert("All fields required");
    return false;
  }
  return true;
}

function submitFeedback() {
  if (subject.value === "" || teacher.value === "") {
    alert("Please complete the form");
    return false;
  }
  alert("Feedback submitted successfully!");
  return true;
}

function logout() {
  if (confirm("Logout?")) {
    window.location.href = "index.html";
  }
}

function validateAdminLogin() {
  if (adminId.value === "" || adminPassword.value === "") {
    alert("Admin credentials required");
    return false;
  }
  return true;
}

