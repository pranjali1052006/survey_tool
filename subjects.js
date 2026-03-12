function addSubject(){
  alert("Redirecting to Add Subject page...");
  // window.location.href = "add-subject.html";
}

function editStudent(subject) {
  window.location.href = "edit-subject-feedback.html?id=" + subject;
}
