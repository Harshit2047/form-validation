let students = JSON.parse(localStorage.getItem("student")) || [];
const formElement = document.querySelector(".js-form");

function formValidation(rollNumber, name, date, score) {
  let valid = true;

  const rollInput = document.querySelector(".js-inp");
  const nameInput = document.querySelector(".js-name");
  const dateInput = document.querySelector(".js-date");
  const scoreInput = document.querySelector(".js-score");

  
  [rollInput, nameInput, dateInput, scoreInput].forEach(i =>
    i.classList.remove("is-invalid")
  );

  if (rollNumber === "" || rollNumber < 0) {
    rollInput.classList.add("is-invalid");
    valid = false;
  }

  if (name.length < 3) {
    nameInput.classList.add("is-invalid");
    valid = false;
  }

 
  if(!(/^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/.test(date))){ 
    document.querySelector(".js-date").classList.add("is-invalid"); valid=false;
 }

  if ( score < 0 || score > 100) {
    scoreInput.classList.add("is-invalid");
    valid = false;
  }

  return valid;
}

formElement.addEventListener("submit", (e) => {
  e.preventDefault();

  const rollNumber = document.querySelector(".js-inp").value;
  const name = document.querySelector(".js-name").value;
  const date = document.querySelector(".js-date").value;
  const score = document.querySelector(".js-score").value;

  if (!formValidation(rollNumber, name, date, score)) return;

  students.push({ rollNumber, name, date, score });
  localStorage.setItem("student", JSON.stringify(students));

  const successDiv = document.querySelector(".js-success");
  successDiv.classList.remove("d-none");

  setTimeout(() => {
    successDiv.classList.add("d-none");
  }, 2000);

  formElement.reset();
});

document.querySelectorAll(".js-view").forEach((btn) => {
  btn.addEventListener("click", () => {
    window.location.href = "view.html";
  });
});

