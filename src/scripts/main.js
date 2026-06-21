// src/scripts/main.js

"use strict";

const rawUserInput = Object.freeze({
  name: "  Ana Gomez ",
  email: "ANA@MAIL.COM",
  age: "32",
});

function formatJson(data) {
  return JSON.stringify(data, null, 2);
}

function normalizeUserInput(input) {
  return {
    name: input.name.trim(),
    email: input.email.toLowerCase(),
    age: Number(input.age),
  };
}

const domainEntity = Object.freeze(normalizeUserInput(rawUserInput));

const rawInputElement = document.querySelector("#raw-input");
const domainEntityElement = document.querySelector("#domain-entity");

rawInputElement.textContent = formatJson(rawUserInput);
domainEntityElement.textContent = formatJson(domainEntity);

console.info("ORM Lens: JavaScript conectado");
