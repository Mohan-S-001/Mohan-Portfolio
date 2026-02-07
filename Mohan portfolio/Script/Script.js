const text = "Welcome to My Portfolio";
let index = 0;

function typeOnce() {
  if (index < text.length) {
    document.getElementById("typing").textContent += text.charAt(index);
    index++;
    setTimeout(typeOnce, 80);
  }
}

typeOnce();