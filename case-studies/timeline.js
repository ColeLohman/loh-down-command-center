"use strict";
const events = [
  ["12:00","12:00","A is the first independently dated read."],
  ["1:00","1:00","B is a new read with a later acquisition time."],
  ["2:00","1:00","A was already seen. Processing it again does not make it a new read."]
];
const buttons = document.querySelectorAll(".timeline button");
buttons.forEach((button,i) => button.onclick = () => {
  buttons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
  ["processed","confirmed","why"].forEach((id,j) => {
    document.getElementById(id).textContent = events[i][j];
  });
});
