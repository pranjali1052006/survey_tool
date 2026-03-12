function markReviewed(button) {
  const card = button.closest(".feedback-card");
  const status = card.querySelector(".status");

  status.textContent = "Reviewed";
  status.classList.remove("new");
  status.classList.add("reviewed");

  button.textContent = "Reviewed";
  button.disabled = true;
}

function logout() {
  if (confirm("Logout from admin panel?")) {
    window.location.href = "admin-login.html";
  }
}
