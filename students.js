function logout() {
  if (confirm("Logout from admin panel?")) {
    window.location.href = "admin-login.html";
  }
}

// (Future-ready search logic)
document.getElementById("searchInput").addEventListener("keyup", function () {
  const value = this.value.toLowerCase();
  const rows = document.querySelectorAll("tbody tr");

  rows.forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(value)
      ? ""
      : "none";
  });
});
