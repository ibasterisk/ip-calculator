"use strict";

const visualTexts = {
  sk: {
    binary: "🔢 Binárny výpočet AND",
    description: "Modrá = sieťové bity, zelená = hostiteľské bity.",
    ip: "IP adresa",
    mask: "Maska siete",
    network: "Výsledok AND = sieť",
    subnet: "🌐 Rozdelenie podsietí",
    split: "Nový CIDR prefix",
    range: "Rozsah",
    usable: "Použiteľné adresy",
    count: "Počet podsietí",
    invalid: "Zadaj platnú IP adresu a CIDR prefix.",
    noSplit: "Sieť /32 sa už nedá ďalej rozdeliť.",
    note: "Zobrazujeme prvých 16 podsietí. Výpočet sa aktualizuje automaticky."
  },
  en: {
    binary: "🔢 Binary AND calculation",
    description: "Blue = network bits, green = host bits.",
    ip: "IP address",
    mask: "Subnet mask",
    network: "AND result = network",
    subnet: "🌐 Subnet division",
    split: "New CIDR prefix",
    range: "Range",
    usable: "Usable addresses",
    count: "Number of subnets",
    invalid: "Enter a valid IP address and CIDR prefix.",
    noSplit: "A /32 subnet cannot be divided further.",
    note: "Showing the first 16 subnets. Results update automatically."
  }
};

const visual = id => document.getElementById(id);

function visualLanguage() {
  return document.documentElement.lang === "en" ? "en" : "sk";
}

function visualFormat(n) {
  return n.toLocaleString(
    visualLanguage() === "sk" ? "sk-SK" : "en-US"
  );
}

function createBinaryLine(parent, label, number, prefix) {
  const line = document.createElement("div");
  line.className = "binary-line";

  const heading = document.createElement("strong");
  heading.textContent = label + ": " + dotted(number);

  const bits = document.createElement("div");
  bits.className = "binary-bits";

  const raw = binary(number).replaceAll(".", "");

  for (let i = 0; i < 32; i++) {
    const bit = document.createElement("span");
    bit.className = i < prefix ? "network-bit" : "host-bit";
    bit.textContent = raw[i];
    bits.appendChild(bit);
  }

  line.append(heading, bits);
  parent.appendChild(line);
}

function refreshSplitOptions(prefix) {
  const select = visual("split-prefix");
  const previous = Number(select.value);
  const minimum = prefix + 1;
  const maximum = Math.min(prefix + 4, 32);

  select.replaceChildren();

  if (prefix === 32) {
    select.disabled = true;
    return null;
  }

  select.disabled = false;

  for (let p = minimum; p <= maximum; p++) {
    const option = document.createElement("option");
    option.value = p;
    option.textContent = "/" + p;
    select.appendChild(option);
  }

  const selected = previous >= minimum && previous <= maximum
    ? previous
    : Math.min(prefix + 2, 32);

  select.value = String(selected);
  return selected;
}

function renderVisualizer(keepSplit = false) {
  const text = visualTexts[visualLanguage()];

  visual("binary-title").textContent = text.binary;
  visual("binary-description").textContent = text.description;
  visual("subnet-title").textContent = text.subnet;
  visual("split-label").textContent = text.split;

  const binaryOutput = visual("binary-output");
  const subnetOutput = visual("subnet-output");

  binaryOutput.replaceChildren();
  subnetOutput.replaceChildren();

  const subnet = getSubnet();

  if (!subnet) {
    visual("split-prefix").replaceChildren();
    const p = document.createElement("p");
    p.className = "error";
    p.textContent = text.invalid;
    binaryOutput.appendChild(p);
    return;
  }

  createBinaryLine(
    binaryOutput, text.ip, subnet.ip, subnet.prefix
  );

  createBinaryLine(
    binaryOutput, text.mask, subnet.mask, subnet.prefix
  );

  createBinaryLine(
    binaryOutput, text.network,
    subnet.network, subnet.prefix
  );

  const target = keepSplit
    ? Number(visual("split-prefix").value)
    : refreshSplitOptions(subnet.prefix);

  if (target === null || subnet.prefix === 32) {
    const p = document.createElement("p");
    p.textContent = text.noSplit;
    subnetOutput.appendChild(p);
    return;
  }

  const actualTarget = target > subnet.prefix &&
    target <= 32 ? target : refreshSplitOptions(subnet.prefix);

  const count = 2 ** (actualTarget - subnet.prefix);
  const blockSize = 2 ** (32 - actualTarget);
  const usable = actualTarget === 32 ? 1 :
    actualTarget === 31 ? 2 : blockSize - 2;

  const summary = document.createElement("p");
  summary.textContent =
    text.count + ": " + visualFormat(count);
  subnetOutput.appendChild(summary);

  for (let i = 0; i < Math.min(count, 16); i++) {
    const start = subnet.network + i * blockSize;
    const end = start + blockSize - 1;

    const row = document.createElement("div");
    row.className = "subnet-row";

    // Zvýrazni podsieť obsahujúcu zadanú IP adresu.
    if (subnet.ip >= start && subnet.ip <= end) {
      row.classList.add("current-subnet");

      const badge = document.createElement("span");
      badge.className = "current-subnet-badge";
      badge.textContent = visualLanguage() === "sk"
        ? "● Tvoja IP adresa"
        : "● Your IP address";

      row.appendChild(badge);
    }

    const title = document.createElement("strong");
    title.textContent =
      dotted(start) + "/" + actualTarget;

    const details = document.createElement("small");
    details.textContent =
      text.range + ": " +
      dotted(start) + " – " + dotted(end) +
      " | " + text.usable + ": " + visualFormat(usable);

    row.append(title, details);
    subnetOutput.appendChild(row);
  }

  if (count > 16) {
    const note = document.createElement("p");
    note.className = "subnet-note";
    note.textContent = text.note;
    subnetOutput.appendChild(note);
  }
}

visual("split-prefix").addEventListener(
  "change", () => renderVisualizer(true)
);

["ip", "prefix"].forEach(id => {
  visual(id).addEventListener(
    "input", () => renderVisualizer()
  );
});

document.querySelectorAll("[data-lang]").forEach(button => {
  button.addEventListener(
    "click", () => renderVisualizer(true)
  );
});

renderVisualizer();
