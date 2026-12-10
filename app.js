const API_URL = "https://open.er-api.com/v6/latest/USD";
const names = new Intl.DisplayNames(["en"], { type: "currency" });

const amount = document.getElementById("amount");
const result = document.getElementById("result");
const rateText = document.getElementById("rate");
const picker = document.getElementById("picker");
const search = document.getElementById("search");
const list = document.getElementById("list");

let rates = {};
let selected = { from: "SGD", to: "USD" };
let editing = "from"; // which currency the search window changes

// Load exchange rates from the API
async function loadRates() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    rates = data.rates;
    convert();
  } catch (error) {
    rateText.textContent = "Could not load rates. Please reload the page.";
  }
}

// All rates are based on USD, so we divide one by another
function convert() {
  for (const side of ["from", "to"]) {
    document.getElementById(side + "Code").textContent = selected[side];
    showFlag(document.getElementById(side + "Flag"), selected[side]);
  }
  if (!rates[selected.from]) return;

  const rate = rates[selected.to] / rates[selected.from];
  // like in the design: 0.7367 for small rates, 1.36 for big ones
  rateText.textContent = `1 ${selected.from} = ${rate.toFixed(rate < 1 ? 4 : 2)} ${selected.to}`;

  const value = parseFloat(amount.value.replace(",", "."));
  result.value = value >= 0 ? (value * rate).toFixed(2) : "";
}

// Show the amount with two decimals, like 1000.00
function formatAmount() {
  const value = parseFloat(amount.value.replace(",", "."));
  amount.value = value >= 0 ? value.toFixed(2) : "";
  convert();
}

// The first two letters of a currency code are usually the country code
function showFlag(img, currency) {
  const country = currency.slice(0, 2).toLowerCase();
  img.style.visibility = "visible";
  img.src = `https://flagcdn.com/w80/${country}.png`;
  img.onerror = () => { img.style.visibility = "hidden"; };
}

// Search window
function openPicker(side) {
  editing = side;
  search.value = "";
  showList();
  picker.showModal();
  search.focus();
}

function showList() {
  const text = search.value.trim().toLowerCase();
  list.innerHTML = "";
  for (const code of Object.keys(rates).sort()) {
    const name = names.of(code);
    if (!(code + " " + name).toLowerCase().includes(text)) continue;

    const item = document.createElement("li");
    item.innerHTML = `<img alt=""><b>${code}</b><span>${name}</span>`;
    showFlag(item.querySelector("img"), code);
    item.addEventListener("click", () => {
      selected[editing] = code;
      picker.close();
      convert();
    });
    list.append(item);
  }
}

function swap() {
  [selected.from, selected.to] = [selected.to, selected.from];
  convert();
}

amount.addEventListener("input", convert);
amount.addEventListener("blur", formatAmount);
amount.addEventListener("focus", () => amount.select());
search.addEventListener("input", showList);
document.getElementById("fromBtn").addEventListener("click", () => openPicker("from"));
document.getElementById("toBtn").addEventListener("click", () => openPicker("to"));
document.getElementById("close").addEventListener("click", () => picker.close());
document.getElementById("swap").addEventListener("click", swap);

convert();
loadRates();
