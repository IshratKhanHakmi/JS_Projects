const chatBox = document.querySelector(".chatbox");
const textA = document.querySelector("textarea");
const btn = document.querySelector("button");

function sendMessage() {
  const text = textA.value.trim();

  if (text === "") return;

  let p = document.createElement("p");

  p.innerText = text;
  p.classList.add("msg");
  chatBox.append(p);

  textA.value = "";
  // Scroll to the newest message
  chatBox.scrollTop = chatBox.scrollHeight;
}

btn.addEventListener("click", sendMessage);

textA.addEventListener("keydown", (eve) => {
  if (eve.key === "Enter" && !eve.shiftKey) {
    // pressing enter will send msg but pressing shift + enter moves to next line
    eve.preventDefault();
    sendMessage();
  }
});
