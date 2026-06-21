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

function mapUserToPersistenceModel(user) {
    return {
        id: "user_001",
        full_name:user.name,
        email_address: user.email,
        age: user.age,
        created_at: "2026-06-19"
    }
}

const domainEntity = Object.freeze(normalizeUserInput(rawUserInput));
const persistenceModel = Object.freeze(mapUserToPersistenceModel(domainEntity));

const rawInputElement = document.querySelector("#raw-input");
const domainEntityElement = document.querySelector("#domain-entity");
const persistenceModelElement = document.querySelector("#persistence-model");

rawInputElement.textContent = formatJson(rawUserInput);
domainEntityElement.textContent = formatJson(domainEntity);
persistenceModelElement.textContent = formatJson(persistenceModel);


console.info("ORM Lens: JavaScript conectado");
