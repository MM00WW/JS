//字符串处理
function dosomething() {
  const raw = "Hello World JS";
  const str = raw.trim().toLowerCase().replaceAll(" ", "-");
  document.querySelector("#result").textContent = str;
  console.log(str.length);
}
"7".padStart(3, "0"); // 007
"7".padEnd(3, "0"); // 700
