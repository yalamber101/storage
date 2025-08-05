submit.addEventListener("click", function (event) {
  event.preventDefault();
  let submit = document.getElementById("submit");
  let firstName = document.getElementById("firstname").value;
  let middleName = document.getElementById("middlename").value;
  let lastName = document.getElementById("lastname").value;
  let dateOfBirth = document.getElementById("dateofbirth").value;
  let email = document.getElementById("email").value;
  let gender = "";
  if (document.getElementById("male").checked) {
    gender = "male";
  } else if (document.getElementById("female").checked) {
    gender = "female";
  } else if (document.getElementById("others").checked) {
    gender = "others";
  }
  console.log("First Name:", firstName);
  console.log("Middle Name:", middleName);
  console.log("last name:", lastName);

  console.log("date of birth:", dateOfBirth);
  console.log("email:", email);
  console.log("gender:", gender);

  console.log("clicked");
});
