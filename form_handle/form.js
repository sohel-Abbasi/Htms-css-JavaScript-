let form = document.getElementById("My_form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let formData = new FormData(e.target);
  let formObj = Object.fromEntries(formData);
  console.log(JSON.stringify(formObj));
});
