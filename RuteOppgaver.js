const express = require('express');
const router = express.Router();
const path = require('path');

const publicvei = path.join(__dirname, 'Front');

const { getOppgave, getOppgaveListe } = require("./oppgaver");
const { oppdaterbruker } = require('./database'); 
// pass på at denne faktisk EXISTS i database.js og at navnet matcher (case-sensitive)

// 1) Serve felles HTML-side for alle oppgaver
router.get('/oppgave/:id', (req, res) => {
  res.sendFile(path.join(publicvei, 'oppgave.html'));
});

// 2) API – liste til landingssiden (ctf.js)
router.get("/api/oppgaver", (req, res) => {
  const liste = getOppgaveListe();
  // KUN metadata, ingen fasit / flagg
  res.json(liste);
});

// 3) API – hent oppgavedata (uten fasit)
// brukt av oppgave.js når den laster siden
router.get('/api/oppgave/:id', (req, res) => {
  const id = req.params.id;
  const oppgave = getOppgave(id);

  if (!oppgave) {
    return res.status(404).json({ error: "Oppgave ikke funnet" });
  }

  // Viktig: ikke send fasit eller flagg!
  res.json({
    id: oppgave.id,
    tittel: oppgave.tittel,
    beskrivelse: oppgave.beskrivelse,
    poeng: oppgave.poeng
  });
});

// 4) API – sjekk svar + gi poeng
// brukt av oppgave.js når eleven trykker "Sjekk svar"
router.post('/api/oppgave/:id/svar', (req, res) => {
  const id = req.params.id;
  const { svar } = req.body;
  const oppgave = getOppgave(id);

  if (!oppgave) {
    return res.status(404).json({ error: "Oppgave ikke funnet" });
  }

  const brukernavn = req.session?.username;
  if (!brukernavn) {
    return res.status(401).json({ error: "Du må være logget inn" });
  }

  if (!svar || typeof svar !== "string") {
    return res.status(400).json({ error: "Ugyldig svar" });
  }

  const brukerSvar = svar.trim().toLowerCase();
  const fasit = oppgave.fasit.trim().toLowerCase();

  if (brukerSvar === fasit) {
    // Gi poeng
    // PASS PÅ: at oppdaterbruker forventer (poeng, brukernavn)
    // og at SQL-en inni bruker riktig kolonnenavn (Brukernavn ELLER Navn, etter hva du har i DB)
    oppdaterbruker(oppgave.poeng, brukernavn);

    return res.json({
      riktig: true,
      melding: `Riktig! Du fikk ${oppgave.poeng} poeng.`,
      flagg: oppgave.flagg
    });
  } else {
    return res.json({
      riktig: false,
      melding: "Feil svar, prøv igjen!"
    });
  }
});

module.exports = router;
