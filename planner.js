"use strict";

const plannerWords = {
  sk: {
    title:"🖥️ Plánovač zariadení",
    pcs:"Počítače",
    printers:"Tlačiarne",
    servers:"Servery",
    reserved:"Rezervované IP",
    devices:"Zariadenia spolu",
    gateway:"IP adresa brány",
    growth:"Rezerva na rozšírenie (20 %)",
    needed:"Potrebných IP spolu",
    capacity:"Kapacita aktuálnej siete",
    remaining:"Zostávajúce voľné IP",
    recommended:"Odporúčaný CIDR prefix",
    sufficient:"Aktuálna sieť má dostatočnú kapacitu.",
    insufficient:"Aktuálna sieť je príliš malá.",
    invalid:"Zadaj platné počty zariadení.",
    special:"Pre bežnú LAN odporúčame aspoň /30.",
    note:"Výpočet predpokladá jednu IP na zariadenie. Rezervované adresy nezahŕňajú bránu. Počet skutočne pripojiteľných zariadení závisí aj od DHCP, siete a infraštruktúry."
  },
  en: {
    title:"🖥️ Device Network Planner",
    pcs:"Computers",
    printers:"Printers",
    servers:"Servers",
    reserved:"Reserved IPs",
    devices:"Total devices",
    gateway:"Gateway IP",
    growth:"Growth allowance (20%)",
    needed:"Total required IPs",
    capacity:"Current subnet capacity",
    remaining:"Remaining available IPs",
    recommended:"Recommended CIDR prefix",
    sufficient:"Current subnet has sufficient capacity.",
    insufficient:"Current subnet is too small.",
    invalid:"Enter valid device counts.",
    special:"For a typical LAN, use at least a /30 subnet.",
    note:"Assumes one IP per device. Reserved addresses exclude the gateway. Actual connectivity depends on DHCP, network configuration and infrastructure."
  }
};

function plannerT(key) {
  return plannerWords[language][key];
}

function readDeviceCount(id) {
  const text = $(id).value.trim();

  if (!/^\d+$/.test(text)) return null;

  const value = Number(text);

  return Number.isSafeInteger(value) && value <= 1000000
    ? value : null;
}

function recommendPrefix(needed) {
  for (let prefix = 30; prefix >= 0; prefix--) {
    const usable = 2 ** (32 - prefix) - 2;
    if (usable >= needed) return prefix;
  }
  return null;
}

function renderPlanner() {
  const labels = {
    "planner-title":"title",
    "pcs-label":"pcs",
    "printers-label":"printers",
    "servers-label":"servers",
    "reserved-label":"reserved"
  };

  Object.entries(labels).forEach(([id, key]) => {
    $(id).textContent = plannerT(key);
  });

  const output = $("planner-results");
  output.replaceChildren();

  const subnet = getSubnet();

  const values = [
    readDeviceCount("pcs"),
    readDeviceCount("printers"),
    readDeviceCount("servers"),
    readDeviceCount("reserved")
  ];

  if (!subnet || values.some(value => value === null)) {
    const error = document.createElement("p");
    error.className = "error";
    error.textContent = plannerT("invalid");
    output.appendChild(error);
    return;
  }

  const [pcs, printers, servers, reserved] = values;

  const devices = pcs + printers + servers;
  const gateway = 1;
  const growth = Math.ceil(devices * 0.20);
  const needed = devices + gateway + reserved + growth;

  // /31 a /32 su specialne pripady, nie bezna LAN.
  const capacity = subnet.prefix >= 31
    ? 0
    : subnet.usable;

  const remaining = capacity - needed;
  const suggested = recommendPrefix(needed);

  const format = n => n.toLocaleString(
    language === "sk" ? "sk-SK" : "en-US"
  );

  [
    ["devices", devices],
    ["gateway", gateway],
    ["reserved", reserved],
    ["growth", growth],
    ["needed", needed],
    ["capacity", capacity],
    ["remaining", Math.max(0, remaining)]
  ].forEach(([key, value]) =>
    addRow(output, plannerT(key), format(value))
  );

  const box = document.createElement("div");
  box.className = "highlight";

  const title = document.createElement("p");
  title.textContent = plannerT("recommended");

  const recommendation = document.createElement("h2");
  recommendation.textContent = suggested === null
    ? "N/A" : "/" + suggested;

  recommendation.style.color = "#00ff88";

  const status = document.createElement("p");
  status.textContent = subnet.prefix >= 31
    ? plannerT("special")
    : remaining >= 0
      ? plannerT("sufficient")
      : plannerT("insufficient");

  const note = document.createElement("p");
  note.textContent = plannerT("note");
  note.style.color = "#a4bac9";
  note.style.lineHeight = "1.7";

  box.append(title, recommendation, status, note);
  output.appendChild(box);
}

["pcs", "printers", "servers", "reserved"].forEach(id => {
  $(id).addEventListener("input", renderPlanner);
});

renderPlanner();
