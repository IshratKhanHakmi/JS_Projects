const big = document.querySelector("#big");
const small = document.querySelector("#small");
const btns = document.querySelectorAll(".btn");

btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (
      btn.innerText !== "AC" &&
      btn.innerText !== "DEL" &&
      btn.innerText !== "=" &&
      btn.innerText !== "+/-"
    ) {
      big.innerText += btn.innerText;
    } else {
      if (btn.innerText === "AC") {
        clear();
      } else if (btn.innerText === "DEL") {
        del();
      } else if (btn.innerText === "=") {
        calculate();
      } else if (btn.innerText === "+/-") {
        toggler();
      }
    }
  });
});

function clear() {
  small.innerText = "";
  big.innerText = "";
}
function calculate() {
  small.innerText = big.innerText + "= ";
  let expression = big.innerText.replace(/x/g, "*").replace(/÷/g, "/");
  big.innerText = eval(expression);
}

const del = () => (big.innerText = big.innerText.slice(0, -1));
const toggler = () => (big.innerText = -Number(big.innerText));
