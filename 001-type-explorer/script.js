"use strict";

const form = document.querySelector("#form");
const select = document.querySelector("#select");
const tableBody = document.querySelector("tbody");
const results = document.querySelector(".results");
const chip = document.querySelector(".chip");

const lookup = {
  null: null,
  "one-hundred": 100,
  orange: "Orange",
  one: 1,
  space: " ",
  empty: "",
  "true-boolean": true,
  "false-boolean": false,
  "string-false": "false",
  undefined: undefined,
  "not-a-number": NaN,
  zero: 0,
  array: [],
  object: {},
};

const checksArray = [
  {
    label: "typeof",
    test: (realValue) => {
      return typeof realValue;
    },
  },
  {
    label: "String(value)",
    test: (realValue) => {
      return String(realValue);
    },
  },
  {
    label: "Number(value)",
    test: (realValue) => {
      return Number(realValue);
    },
  },
  {
    label: "Boolean(value)",
    test: (realValue) => {
      return Boolean(realValue);
    },
  },
  {
    label: "value == 0",
    test: (realValue) => realValue == 0,
  },
  {
    label: "value === 0",
    test: (realValue) => realValue === 0,
  },
  {
    label: 'value == "" ',
    test: (realValue) => realValue == "",
  },
  {
    label: "value == null",
    test: (realValue) => realValue == null,
  },
  {
    label: "value === null",
    test: (realValue) => realValue === null,
  },
  {
    label: "value == false",
    test: (realValue) => realValue == false,
  },
  {
    label: "value === false",
    test: (realValue) => realValue === false,
  },
];

const buildRow = (checkLabel, value) => {
  const tableRow = document.createElement("tr");
  tableRow.classList.add("table-row");
  tableBody.appendChild(tableRow);

  const label = document.createElement("th");
  label.scope = "row";
  console.log(label.scope);
  label.classList.add("label");

  tableRow.appendChild(label);
  label.textContent = checkLabel;

  const result = document.createElement("td");
  result.classList.add("result");
  tableRow.appendChild(result);
  result.textContent = value;
};

const format = (value) => {};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  tableBody.replaceChildren();

  const realValue = lookup[select.value];

  for (const check of checksArray) {
    const testLabel = check.label;
    const result = check.test(realValue);
    buildRow(testLabel, result);
  }
  //
});
