const theme = document.getElementById("theme")

function toggleTheme(){
  document.body.classList.toggle("light")
}

theme.addEventListener("click", function(){
  document.body.classList.toggle("light")
})