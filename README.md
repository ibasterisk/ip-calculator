# 🌐 iBasterisk IP Calculator

[![Slovenčina](images/sk.png)](README.md) | [![English](images/en.png)](README_EN.md)

Webová aplikácia na výpočty IPv4 sietí a podsietí, plánovanie počtu zariadení a vizualizáciu sieťových výpočtov.

Aplikácia je vytvorená pomocou HTML, CSS a JavaScriptu a prevádzkovaná na Linux serveri v Docker kontajneri s webovým serverom Nginx.

**[HTTP · 3120](http://127.0.0.1:3120)** · [`calculator.js`](calculator.js) · [`docker-compose.yml`](docker-compose.yml)

Skúste adresu `10.10.10.100` s prefixom `24`. Výsledkom je sieť `10.10.10.0/24`, broadcast `10.10.10.255` a 254 použiteľných adries. Obe adresy v `.env` musia byť dostupné na serveri.

![🌐 iBasterisk IP Calculator](images/preview.jpg)

## 🧮 Funkcionalita

- Výpočet IPv4 adresy a sieťovej masky.
- Zobrazenie výsledkov sieťového výpočtu.
- Plánovač počtu zariadení v sieti.
- Binárna vizualizácia operácie AND.
- Rozdelenie siete na podsiete.
- Vysvetlenie jednotlivých krokov výpočtu.
- Prepínanie jazykov používateľského rozhrania.

## 🛠️ Použité technológie

- HTML5
- CSS3
- JavaScript
- Docker a Docker Compose
- Nginx Alpine
- Git a GitHub

## 📁 Štruktúra projektu

```text
ip-calculator/
├── index.html
├── calculator.js
├── planner.js
├── visualizer.js
├── calculator.png
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── .gitignore
├── README.md
└── README_EN.md
```

**Hlavné súbory:**

- `index.html` – používateľské rozhranie aplikácie.
- `calculator.js` – výpočty IPv4 sietí.
- `planner.js` – plánovanie počtu zariadení.
- `visualizer.js` – vizualizácia binárnych výpočtov a podsietí.
- `calculator.png` – obrázok aplikácie.
- `Dockerfile` – konfigurácia Docker image.
- `docker-compose.yml` – konfigurácia služby a sieťových portov.

## 🐳 Inštalácia pomocou Docker Compose

### 1. Klonovanie repozitára

```bash
git clone https://github.com/ibasterisk/ip-calculator.git
cd ip-calculator
```

### 2. Konfigurácia prostredia

```bash
cp .env.example .env
nano .env
```

V súbore `.env` nastavíme IP adresy sieťových rozhraní servera:

```dotenv
CALCULATOR_BIND_IP=127.0.0.1
TAILSCALE_BIND_IP=100.64.0.1
```

Príklad používa lokálnu adresu a vzorovú IP Tailscale. Nahraďte ju vlastnou adresou Tailscale. Ak chcete iba lokálny prístup, vynechajte v Compose riadok s portom pre Tailscale.

Súbor `.env` nie je súčasťou GitHub repozitára.

### 3. Spustenie aplikácie

```bash
docker compose up -d --build
```

Aplikácia používa port **3120** a webový server Nginx.

### 4. Kontrola stavu

```bash
docker compose ps
```

Na aktuálnom serveri je aplikácia dostupná cez lokálnu sieť a Tailscale na porte `3120`.

## 🔄 Aktualizácia aplikácie

```bash
git status
git pull --ff-only origin main
docker compose up -d --build
```

Pred aktualizáciou skontrolujeme lokálne zmeny. Produkčný `.env` zostáva mimo Gitu.

## 🔐 Bezpečnosť

- Konfiguračný súbor `.env` neukladáme na GitHub.
- Záložné priečinky `backup-*/` sú vylúčené pomocou `.gitignore`.
- Heslá, tokeny ani privátne kľúče neukladáme do repozitára.
- Prístup k aplikácii obmedzujeme pomocou IP adries sieťových rozhraní.
- Pred aktualizáciou kontrolujeme stav pomocou `git status`.

## 📝 Správa zdrojového kódu

Projekt používa Git a GitHub repozitár:

https://github.com/ibasterisk/ip-calculator

---

**Projekt:** iBasterisk IP Calculator

**Rok:** 2026
