// app.js

document.addEventListener('DOMContentLoaded', function () {
  const button = document.getElementById('enterBtn');
  if (button) {
    button.addEventListener('click', function () {
      window.location.href = 'home.html';
    });
  } else {
    alert("Button not found!");
  }
});
