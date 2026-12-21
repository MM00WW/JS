const button = document.querySelector("button");
button.addEventListener("click", () => {
  const username = document.querySelector("#username")?.value;
  console.log(username);
  const city = document.querySelector('select[name="city"]')?.value;
  console.log(city);
  const gender = document.querySelector('input[name="gender"]:checked')?.value;
  console.log(gender);
  const hobbies = document.querySelectorAll('input[name="hobby"]:checked');
  //   const hobbiesValues = [];
  //   hobbies.forEach((hobby) => {
  //     hobbiesValues.push(hobby.value);
  //   });
  const hobbiesValues = Array.from(hobbies).map((hobby) => hobby.value);
  console.log(hobbiesValues);
});
