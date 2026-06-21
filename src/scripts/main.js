// src/scripts/main.js

"use strict";

const rawUserInput = Object.freeze({
  name: " Ana Gomez ",
  email: "ANA@GMAIL.COM",
  age: "27",
});

function formatJson(data) {
  return JSON.stringify(data, null, 2);
}

const rawInputElement = document.querySelector("#raw-input");
rawInputElement.textContent = formatJson(rawUserInput);

console.info("ORM Lens: JavaScript conectado");
