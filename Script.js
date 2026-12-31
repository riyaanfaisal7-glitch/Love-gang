const noBtn = document.getElementById("noBtn");
noBtn.addEventListener("click", function() {
noBtn.style.position = "absolute";
  noBtn.style.left = Math.random() * 300 + "px";
  noBtn.style.top = Math.random() * 300 + "px";
});
const yesBtn = document.getElementById("yesBtn");
yesBtn.addEventListener("click", function(){document.getElementById("message").innerText = "YES! They love you"});