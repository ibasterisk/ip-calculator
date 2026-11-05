"use strict";

const $ = id => document.getElementById(id);

const words = {
  sk: {
    subtitle:"IPv4 kalkulačka a plánovač siete",
    input:"🧮 Výpočet IPv4 siete",
    ip:"IPv4 adresa",
    prefix:"CIDR prefix",
    calculate:"Vypočítať",
    results:"📊 Výsledky",
    steps:"📖 Postup výpočtu",
    mask:"Maska siete",
    network:"Sieťová adresa",
    broadcast:"Broadcast",
    first:"Prvá použiteľná IP",
    last:"Posledná použiteľná IP",
    total:"Celkový počet IP",
    usable:"Max. použiteľných IP",
    binary:"Binárny zápis IP",
    binaryMask:"Binárna maska",
    invalid:"Zadaj platnú IPv4 adresu a prefix 0–32.",
    step1:"Počet sieťových bitov",
    step2:"Počet hostiteľských bitov",
    step3:"Celkový počet adries",
    step4:"Sieť = IP AND maska",
    step5:"Použiteľné IP = celkové adresy − 2",
    special:"Prefixy /31 a /32 majú osobitné pravidlá."
  },
  en: {
    subtitle:"IPv4 calculator and network planner",
    input:"🧮 IPv4 Network Calculator",
    ip:"IPv4 address",
    prefix:"CIDR prefix",
    calculate:"Calculate",
    results:"📊 Results",
    steps:"📖 Calculation explained",
    mask:"Subnet mask",
    network:"Network address",
    broadcast:"Broadcast",
    first:"First usable IP",
    last:"Last usable IP",
    total:"Total IP addresses",
    usable:"Max. usable IPs",
    binary:"Binary IP address",
    binaryMask:"Binary subnet mask",
    invalid:"Enter a valid IPv4 address and prefix 0–32.",
    step1:"Network bits",
    step2:"Host bits",
    step3:"Total addresses",
    step4:"Network = IP AND mask",
    step5:"Usable IPs = total addresses − 2",
    special:"Prefixes /31 and /32 use special rules."
  }
};

let language = "sk";

try {
  language = localStorage.getItem("ipcalc-lang") === "en"
    ? "en" : "sk";
} catch {}

function t(key) {
  return words[language][key] || key;
}

function dotted(n) {
  return [24, 16, 8, 0]
    .map(shift => (n >>> shift) & 255)
    .join(".");
}

function binary(n) {
  return [24, 16, 8, 0]
    .map(shift => ((n >>> shift) & 255)
      .toString(2).padStart(8, "0"))
    .join(".");
}

function getSubnet() {
  const parts = $("ip").value.trim().split(".");
  const prefixText = $("prefix").value.trim();
  const prefix = Number(prefixText);

  if (
    parts.length !== 4 ||
    !parts.every(v => /^\d{1,3}$/.test(v) && Number(v) <= 255) ||
    !/^\d{1,2}$/.test(prefixText) ||
    prefix < 0 || prefix > 32
  ) return null;

  const a = parts.map(Number);

  const ip = (
    a[0] * 16777216 +
    a[1] * 65536 +
    a[2] * 256 +
    a[3]
  ) >>> 0;

  const mask = prefix === 0 ? 0 :
    (0xffffffff << (32 - prefix)) >>> 0;

  const network = (ip & mask) >>> 0;
  const broadcast = (network | ~mask) >>> 0;
  const total = 2 ** (32 - prefix);
  const usable = prefix === 32 ? 1 :
    prefix === 31 ? 2 : total - 2;

  return {
    ip, prefix, mask, network, broadcast,
    total, usable,
    first: prefix >= 31 ? network : network + 1,
    last: prefix >= 31 ? broadcast : broadcast - 1
  };
}

function addRow(container, label, value) {
  const row = document.createElement("div");
  row.className = "result";

  const left = document.createElement("span");
  left.textContent = label;

  const right = document.createElement("strong");
  right.textContent = value;

  row.append(left, right);
  container.appendChild(row);
}

function calculate() {
  const result = getSubnet();
  const output = $("results");
  const steps = $("steps");

  output.replaceChildren();
  steps.replaceChildren();

  if (!result) {
    $("error").textContent = t("invalid");
    return;
  }

  $("error").textContent = "";

  const r = result;
  const format = n => n.toLocaleString(
    language === "sk" ? "sk-SK" : "en-US"
  );

  [
    ["mask", dotted(r.mask)],
    ["network", dotted(r.network) + "/" + r.prefix],
    ["broadcast", dotted(r.broadcast)],
    ["first", dotted(r.first)],
    ["last", dotted(r.last)],
    ["total", format(r.total)],
    ["usable", format(r.usable)],
    ["binary", binary(r.ip)],
    ["binaryMask", binary(r.mask)]
  ].forEach(([key, value]) =>
    addRow(output, t(key), value)
  );

  const explanations = [
    `${t("step1")}: ${r.prefix}`,
    `${t("step2")}: 32 - ${r.prefix} = ${32 - r.prefix}`,
    `${t("step3")}: 2^${32 - r.prefix} = ${format(r.total)}`,
    `${t("step4")}: ${dotted(r.ip)} AND ${dotted(r.mask)} = ${dotted(r.network)}`,
    r.prefix >= 31
      ? t("special")
      : `${t("step5")}: ${format(r.total)} - 2 = ${format(r.usable)}`
  ];

  explanations.forEach(value => {
    const p = document.createElement("p");
    p.textContent = value;
    steps.appendChild(p);
  });
}

function setLanguage(lang) {
  language = lang;
  document.documentElement.lang = lang;

  try {
    localStorage.setItem("ipcalc-lang", lang);
  } catch {}

  const labels = {
    subtitle:"subtitle",
    "input-title":"input",
    "ip-label":"ip",
    "prefix-label":"prefix",
    calculate:"calculate",
    "results-title":"results",
    "steps-title":"steps"
  };

  Object.entries(labels).forEach(([id, key]) => {
    $(id).textContent = t(key);
  });

  document.querySelectorAll("[data-lang]").forEach(button => {
    button.classList.toggle(
      "active", button.dataset.lang === lang
    );
  });

  calculate();

  if (typeof renderPlanner === "function") {
    renderPlanner();
  }
}

document.querySelectorAll("[data-lang]").forEach(button => {
  button.addEventListener("click", () =>
    setLanguage(button.dataset.lang)
  );
});

$("calculate").addEventListener("click", () => {
  calculate();
  if (typeof renderPlanner === "function") renderPlanner();
});

["ip", "prefix"].forEach(id => {
  $(id).addEventListener("input", () => {
    calculate();
    if (typeof renderPlanner === "function") renderPlanner();
  });
});

setLanguage(language);
