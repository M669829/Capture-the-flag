// oppgaver.js – backend only

const oppgaver = {
  "intro-variabler": {
    id: "intro-variabler",
    tittel: "Variabler 1",
    kortBeskrivelse: "let / const, enkel output",
    beskrivelse: `Hva skriver denne koden ut?

let x = 5;
let y = 3;
console.log(x + y);`,
    fasit: "8",
    poeng: 5,
    vanskelighet: "easy",
    hovedtema: "Variabler",
    flagg: "FLAG{intro_variabler_riktig}"
  },

  "if-conditions": {
    id: "if-conditions",
    tittel: "If-setninger",
    kortBeskrivelse: "if / else, enkel logikk",
    beskrivelse: `Hva blir verdien til variabelen "tekst"?

let alder = 17;
let tekst;

if (alder >= 18) {
  tekst = "voksen";
} else {
  tekst = "mindreårig";
}`,
    fasit: "mindreårig",
    poeng: 8,
    vanskelighet: "easy",
    hovedtema: "Betingelser",
    flagg: "FLAG{if_conditions_clear}"
  },

  "loops-basic": {
    id: "loops-basic",
    tittel: "Løkker 1",
    kortBeskrivelse: "for-løkke, telle 1–10",
    beskrivelse: `Hva skrives ut i konsollen?

for (let i = 1; i <= 3; i++) {
  console.log(i);
}`,
    fasit: "1 2 3",
    poeng: 10,
    vanskelighet: "medium",
    hovedtema: "Løkker",
    flagg: "FLAG{loops_basic_looper}"
  },

  "arrays-basic": {
    id: "arrays-basic",
    tittel: "Lister 1",
    kortBeskrivelse: "array, index, length",
    beskrivelse: `Hva skriver denne koden ut?

const tall = [10, 20, 30];
console.log(tall[1]);`,
    fasit: "20",
    poeng: 10,
    vanskelighet: "medium",
    hovedtema: "Arrays",
    flagg: "FLAG{arrays_basic_index}"
  },

  "functions-basic": {
    id: "functions-basic",
    tittel: "Funksjoner 1",
    kortBeskrivelse: "parametre, return-verdi",
    beskrivelse: `Hva skriver denne koden ut i konsollen?

function leggSammen(a, b) {
  return a + b;
}

console.log(leggSammen(2, 5));`,
    fasit: "7",
    poeng: 10,
    vanskelighet: "medium",
    hovedtema: "Funksjoner",
    flagg: "FLAG{functions_basic_return}"
  },

  "dom-manipulation": {
    id: "dom-manipulation",
    tittel: "DOM & events",
    kortBeskrivelse: "klikk-knapp, oppdatere tekst",
    beskrivelse: `Hva vil stå inne i <p>-elementet etter at knappen er trykket én gang?

HTML:
<p id="tekst">Start</p>
<button id="knapp">Klikk</button>

JS:
const p = document.getElementById("tekst");
const knapp = document.getElementById("knapp");

knapp.addEventListener("click", () => {
  p.textContent = "Klikket!";
});`,
    fasit: "Klikket!",
    poeng: 15,
    vanskelighet: "hard",
    hovedtema: "DOM",
    flagg: "FLAG{dom_manipulation_click}"
  },

  "logic-ctf": {
    id: "logic-ctf",
    tittel: "Mini-CTF logikk",
    kortBeskrivelse: "kombinere variabler, if og løkker",
    beskrivelse: `Hva skriver denne koden ut?

let sum = 0;

for (let i = 1; i <= 5; i++) {
  if (i % 2 === 0) {
    sum = sum + i;
  }
}

console.log(sum);`,
    fasit: "6", // 2 + 4
    poeng: 20,
    vanskelighet: "hard",
    hovedtema: "Logikk",
    flagg: "FLAG{logic_ctf_sum_even}"
  },

  "bonus-extra": {
    id: "bonus-extra",
    tittel: "Bonus-oppgave",
    kortBeskrivelse: "litt vrien, flere konsepter",
    beskrivelse: `Hva blir verdien av variabelen "resultat" til slutt?

let resultat = 1;
const tall = [2, 3, 4];

for (let i = 0; i < tall.length; i++) {
  resultat = resultat * tall[i];
}`,
    fasit: "24",
    poeng: 25,
    vanskelighet: "expert",
    hovedtema: "Blandet",
    flagg: "FLAG{bonus_extra_24}"
  }
};

function getOppgave(id) {
  return oppgaver[id] || null;
}

// Denne bruker vi for landingssiden (kun “trygg” info)
function getOppgaveListe() {
  return Object.values(oppgaver).map(o => ({
    id: o.id,
    tittel: o.tittel,
    beskrivelse: o.kortBeskrivelse,
    vanskelighet: o.vanskelighet,
    hovedtema: o.hovedtema
  }));
}

module.exports = { getOppgave, getOppgaveListe };
