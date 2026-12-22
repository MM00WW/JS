//点击事件监听
const button = document.querySelector("button");
// button.addEventListener("click", () => {
//   const username = document.querySelector("#username")?.value;
//   console.log(username);
//   const city = document.querySelector('select[name="city"]')?.value;
//   console.log(city);
//   const gender = document.querySelector('input[name="gender"]:checked')?.value;
//   console.log(gender);
//   const hobbies = document.querySelectorAll('input[name="hobby"]:checked');
//   //   const hobbiesValues = [];
//   //   hobbies.forEach((hobby) => {
//   //     hobbiesValues.push(hobby.value);
//   //   });
//   const hobbiesValues = Array.from(hobbies).map((hobby) => hobby.value);
//   console.log(hobbiesValues);
// });
/*
 * 输入事件监听:及时监听,没有变化就输出
 */
//
/*
 * 输入变化事件监听,只有当鼠标移出的时候才输出
 */
email.addEventListener("change", (event) => {
  console.log("change事件: " + event.target.value);
});
email.addEventListener("blur", (event) => {
  if (event.target.value === "") {
    document.querySelector("#hint").innerText = "邮箱不能为空";
  }
  if (event.target.value !== "" && !event.target.value.includes("@")) {
    document.querySelector("#hint").innerText = "邮箱格式不正确";
  }
});
email.addEventListener("focus", (event) => {
  document.querySelector("#hint").innerText = "请输入邮箱地址";
  document.querySelector("#hint").style.color = "green";
});
//设定打开页面时,焦点自动聚焦到邮箱输入框
email.focus();
// //冒泡事件监听
// 点击按钮后,事件有内到外从下到上冒泡/传播,
//按钮在div里面, 点击按钮时,会先触发按钮的点击事件,再触发div的点击事件
// const button = document.querySelector("button");
const outerdiv = document.querySelector("div");
outerdiv.addEventListener("click", () => {
  console.log("div");
});
button.addEventListener("click", () => {
  console.log("button");
});
const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
  event.preventDefault(); //阻止表单提交的默认行为
  console.log("表单提交");
});
//字符串处理
function dosomething() {
  const raw = "Hello World JS";
  const str = raw.trim().toLowerCase().replaceAll(" ", "-");
  document.querySelector("#result").textContent = str;
  console.log(str.length);
}
"7".padStart(3, "0"); // 007
"7".padEnd(3, "0"); // 700
