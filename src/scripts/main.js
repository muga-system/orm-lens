// src/scripts/main.js

"use strict";

const rawUserInput = Object.freeze({
  name: "  Ana Gomez ",
  email: "ANA@MAIL.COM",
  age: "32",
});

const simulatedPersistenceMetadata = Object.freeze({
  id: "user_001",
  createdAt: "2026-06-19",
});

function formatJson(data) {
  return JSON.stringify(data, null, 2);
}

function getRequiredElement(selector) {
  const element = document.querySelector(selector);

  if (!element) {
    throw new Error(`No se encontró el elemento requerido: ${selector}`);
  }

  return element;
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
    id: simulatedPersistenceMetadata.id,
    full_name: user.name,
    email_address: user.email,
    age: user.age,
    created_at: simulatedPersistenceMetadata.createdAt,
  };
}

function mapPersistenceModelToPublicOutput(record) {
  return {
    id: record.id,
    name: record.full_name,
    email: record.email_address,
  };
}

const domainEntity = Object.freeze(normalizeUserInput(rawUserInput));
const persistenceModel = Object.freeze(mapUserToPersistenceModel(domainEntity));
const publicOutput = Object.freeze(
  mapPersistenceModelToPublicOutput(persistenceModel),
);

const workflow = Object.freeze({
  rawInput: rawUserInput,
  domainEntity,
  persistenceModel,
  publicOutput,
});

const rawInputElement = getRequiredElement("#raw-input");
const domainEntityElement = getRequiredElement("#domain-entity");
const persistenceModelElement = getRequiredElement("#persistence-model");
const publicOutputElement = getRequiredElement("#public-output");

function renderWorkflow() {
  rawInputElement.textContent = formatJson(workflow.rawInput);
  domainEntityElement.textContent = formatJson(workflow.domainEntity);
  persistenceModelElement.textContent = formatJson(workflow.persistenceModel);
  publicOutputElement.textContent = formatJson(workflow.publicOutput);
}

renderWorkflow();
