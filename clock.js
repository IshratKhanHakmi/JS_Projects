const hour = document.querySelector("#hr");
const minute = document.querySelector("#min");
const second = document.querySelector("#sec");
const date = document.querySelector(".date");

function time() {
  const now = new Date();

  let hr = now.getHours();
  let min = now.getMinutes();
  let sec = now.getSeconds();

  const hrdeg = hr * 30; // hr/12*360 = hr*30
  const mindeg = min * 6;
  const secdeg = sec * 6;

  hour.style.transform = `rotate(${hrdeg}deg)`;
  minute.style.transform = `rotate(${mindeg}deg)`;
  second.style.transform = `rotate(${secdeg}deg)`;

  let day = now.getDate();
  let month = now.getMonth() + 1;
  let year = now.getFullYear();
  date.innerText = `${day}/${month}/${year}`;
}

setInterval(time, 1000);
time();
