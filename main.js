document.getElementById("click-me").addEventListener("click", function() {
  console.log("Button clicked!");
});
function changeToBlue() {
  document.getElementById("container").style.backgroundColor = "red";
}
setTimeout(function() {
  console.log("WELCOME");
}, 2000);
setTimeout(function() {
  console.log("Hello");
}, 1000);
