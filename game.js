let boxs = document.querySelectorAll(".box");
let rebtn = document.querySelector("#reset-btn");
let cong = document.querySelector("h2");

let turnO = true;

const winPtrn = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxs.forEach((btn, idx) =>
  btn.addEventListener("click", () => {
    if (turnO) {
      btn.innerText = "O";
      btn.style.color = "green";
      turnO = false;
    } else {
      btn.innerText = "X";
      btn.style.color = "blue";
      turnO = true;
    }
    btn.disabled = true;
    checkwinr();
  }),
);

// checking winnner
const checkwinr = () => {
  for (ptrn of winPtrn) {
    let p1 = boxs[ptrn[0]].innerText;
    let p2 = boxs[ptrn[1]].innerText;
    let p3 = boxs[ptrn[2]].innerText;

    if (p1 != "" && p2 != "" && p3 != "") {
      if (p1 == p2 && p2 == p3) {
        cong.innerText = `Winner is ${p1}`;
        for (btn of boxs) {
          btn.disabled = true;
        }
      }
    }
  }
};
// to reset game
const resetBtn = () => {
  turnO = true;
  for (box of boxs) {
    box.disabled = false;
    box.innerText = "";
    cong.innerText = "";
  }
};
rebtn.addEventListener("click", resetBtn);
