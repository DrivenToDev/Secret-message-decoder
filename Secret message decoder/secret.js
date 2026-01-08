document.getElementById("btn").onclick = function () {
  output = document.getElementById("input").value;
  output = output.split("").reverse().join("");
  document.getElementById("result").textContent = output;
};
