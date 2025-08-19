// Prevent form reload (demo)
document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Form submitted! (Demo only)");
});
