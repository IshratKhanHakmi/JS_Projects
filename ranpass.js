const input = document.querySelector("input");
const genPass = document.querySelector("#generate");
const alert = document.querySelector(".alert");
const copy = document.querySelector(".fa-copy");
const eye = document.querySelector(".fa-eye");
const show = document.querySelector("#text");

let pass = "";
copy.addEventListener("click", () => {
  if (pass !== "") {
    textCopy();
    active();
  }
});

genPass.addEventListener("click", () => {
  ranPass();
});

eye.addEventListener("click", () => {
  if (show.type === "text") {
    show.type = "password";
    eye.classList.add("fa-eye");
    eye.classList.remove("fa-eye-slash");
  } else if (show.type === "password") {
    show.type = "text";
    eye.classList.remove("fa-eye");
    eye.classList.add("fa-eye-slash");
  }
});

function ranPass() {
  const chars = "abcdefghijklmnopqrstuvwxyz!@#$%^&*?1234567890";
  pass = "";
  for (let i = 0; i < 12; i++) {
    let random = Math.floor(Math.random() * chars.length);
    pass += chars[random];
  }
  input.value = pass;
}

async function textCopy() {
  try {
    input.select();
    await navigator.clipboard.writeText(pass);
    alert.innerText = `${pass} copied!`;
  } catch (err) {
    console.error("Failed to copy: ", err);
  }
}

function active() {
  alert.classList.remove("active");
  setTimeout(() => {
    alert.classList.add("active");
  }, 2000);
}
