let buttons = document.querySelectorAll(".solution-button");

function toggleSolution(event) {
  let button = event.target;

  let problem = button.parentElement;
  let solution = problem.querySelector(".solution");

  if (solution.style.display === "block") {
    solution.style.display = "none";
    button.textContent = "Show Solution";
  } else {
    solution.style.display = "block";
    button.textContent = "Hide Solution";
  }
}
for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", toggleSolution);
}
