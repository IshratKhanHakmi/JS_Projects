const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const btn = document.querySelector("button");
const amt = document.querySelector("input");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

const dropdowns = document.querySelectorAll(".options select");
for (let i of dropdowns) {
  for (let currCode in countryList) {
    let newObj = document.createElement("option");
    newObj.innerText = currCode;
    if (i.name === "from" && currCode === "USD") {
      newObj.selected = "selected"; // we can also write true instead of selected
    } else if (i.name === "to" && currCode === "PKR") {
      newObj.selected = true;
    }
    i.append(newObj);
  }
  i.addEventListener("change", (evt) => {
    // console.log(evt.target); //target means:"Which HTML element caused this event?"
    updFlage(evt.target);
  });
}

// to change flags
const updFlage = (element) => {
  let currCode = element.value;
  let cntryCode = countryList[currCode];
  let newSource = `https://flagsapi.com/${cntryCode}/shiny/64.png`;
  let img = element.parentElement.querySelector("img"); // accessing parent element of select
  img.src = newSource;
};
btn.addEventListener("click", async (evt) => {
  evt.preventDefault();
  let amount = amt.value;
  if (isNaN(amount) || amount < 0) {
    msg.innerText = "Invalid amount entered";
    return;
  }

  const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
  let response = await fetch(URL);
  let data = await response.json();
  let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
  const finalAmt = amount * rate;
  msg.innerText = `${amount} ${fromCurr.value} = ${finalAmt.toFixed(2)} ${toCurr.value}`;
});
