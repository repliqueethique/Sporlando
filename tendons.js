/* ============================================================
   SÉANCE TENDONS / PRÉVENTION (chronométrée, comme les étirements)
   ============================================================ */

function construireEtapesTendons() {
  var e = [];
  function ajouter(id, titre, sec, position, consignes) {
    e.push({ id: id, titre: titre, dureeSec: sec, position: position, consignes: consignes });
  }
  function repos(sec) {
    ajouter('repos', 'Repos', sec, 'Récupération', ['Respire calmement, secoue le membre travaillé.']);
  }
  var i;

  /* Rotulien / quadriceps : isométrique */
  for (i = 1; i <= 3; i++) {
    ajouter('squat-iso-' + i, 'Squat isométrique au mur (' + i + '/3)', 40, 'Dos au mur', [
      'Genoux fléchis à environ 60°, dos plaqué au mur, poids sur les talons',
      'Contracte les cuisses sans bouger, respire normalement',
      'Effort modéré : douleur 3/10 maximum'
    ]);
    if (i < 3) { repos(30); }
  }

  /* Achille : isométrique puis excentrique */
  ajouter('mollets-iso-1', 'Mollets maintenus en haut (1/2)', 30, 'Debout, sur une marche ou au sol', [
    'Monte sur la pointe des pieds et tiens la position',
    'Pas de rebond, appuis bien alignés sous les gros orteils'
  ]);
  repos(20);
  ajouter('mollets-iso-2', 'Mollets maintenus en haut (2/2)', 30, 'Debout, sur une marche ou au sol', [
    'Même exercice, tiens la position haute'
  ]);
  ajouter('mollets-exc', 'Descentes de mollets lentes', 75, 'Debout, sur une marche', [
    'Monte sur les deux pieds, redescends en 4 secondes sur une seule jambe',
    '8 répétitions par jambe',
    'Douleur 3/10 maximum, arrête si elle augmente'
  ]);

  /* Coiffe des rotateurs */
  ajouter('rotation-externe', 'Rotation externe à l\'élastique', 100, 'Debout, coude collé au corps', [
    'Coude à 90°, serviette roulée entre le coude et le flanc',
    'Écarte l\'avant-bras vers l\'extérieur en 2 secondes, reviens en 3 secondes',
    '10 répétitions par bras, élastique léger'
  ]);

  /* Coude et poignet */
  ajouter('poignet-extension', 'Extension de poignet lente', 90, 'Assis, avant-bras sur la cuisse', [
    'Paume vers le bas, haltère très léger ou bouteille d\'eau',
    'Monte en 1 seconde, redescends en 4 secondes',
    '8 répétitions par bras'
  ]);

  /* Omoplates */
  ajouter('retrait-scapulaire', 'Retrait scapulaire à l\'élastique', 60, 'Debout, élastique à hauteur de poitrine', [
    'Tire vers toi en serrant les omoplates, bras presque tendus',
    'Tiens 1 seconde, reviens lentement',
    '12 répétitions'
  ]);

  return e;
}

var SEANCE_TENDONS = {
  id: 'prevention-tendons',
  titre: 'Tendons : prévention',
  dureeEstimeeMin: 10,
  etapes: construireEtapesTendons()
};

var etatSeanceTendons = {
  enCours: false,
  indexEtape: 0,
  chronoRestantSec: 0,
  dureeTotaleSec: 0,
  minuteurId: null,
  enPause: false,
  timestampFin: null
};

function ouvrirSeanceTendons() {
  etatSeanceTendons.enCours = true;
  etatSeanceTendons.indexEtape = 0;
  allerVersPage('tendons');
  demarrerEtapeTendons();
}

function demarrerEtapeTendons() {
  var etape = SEANCE_TENDONS.etapes[etatSeanceTendons.indexEtape];
  etatSeanceTendons.chronoRestantSec = etape.dureeSec;
  etatSeanceTendons.dureeTotaleSec = etape.dureeSec;
  etatSeanceTendons.enPause = false;
  rendreEtapeTendons();
  lancerMinuteurTendons();
}

function lancerMinuteurTendons() {
  if (etatSeanceTendons.minuteurId) { clearInterval(etatSeanceTendons.minuteurId); }
  etatSeanceTendons.timestampFin = Date.now() + (etatSeanceTendons.chronoRestantSec * 1000);
  etatSeanceTendons.minuteurId = setInterval(function () {
    var msRestantes = etatSeanceTendons.timestampFin - Date.now();
    etatSeanceTendons.chronoRestantSec = Math.max(0, Math.round(msRestantes / 1000));
    rendreChronoTendons();
    if (msRestantes <= 0) { passerEtapeTendonsSuivante(); }
  }, 250);
}

function togglePauseChronoTendons() {
  if (etatSeanceTendons.enPause) {
    etatSeanceTendons.enPause = false;
    lancerMinuteurTendons();
  } else {
    etatSeanceTendons.enPause = true;
    clearInterval(etatSeanceTendons.minuteurId);
    etatSeanceTendons.minuteurId = null;
  }
  rendreChronoTendons();
}

function passerEtapeTendonsSuivante() {
  clearInterval(etatSeanceTendons.minuteurId);
  etatSeanceTendons.minuteurId = null;
  etatSeanceTendons.enPause = false;
  etatSeanceTendons.indexEtape++;
  if (etatSeanceTendons.indexEtape >= SEANCE_TENDONS.etapes.length) {
    terminerSeanceTendons();
    return;
  }
  if (navigator.vibrate) { try { navigator.vibrate(30); } catch (e) {} }
  demarrerEtapeTendons();
}

function terminerSeanceTendons() {
  etatSeanceTendons.enCours = false;
  var jour = obtenirDateJourReference();
  if (!etat.tendonsFaits) { etat.tendonsFaits = {}; }
  etat.tendonsFaits[jour] = true;

  var dureeMinutes = Math.max(1, Math.round((SEANCE_TENDONS.dureeEstimeeMin || 10)));
  var poids = (etat.profil && etat.profil.poidsCorporel) ? etat.profil.poidsCorporel : 75;
  var calories = (3.0 * 3.5 * poids / 200) * dureeMinutes;

  etat.agenda.push({
    id: genererId(),
    date: jour,
    seanceId: null,
    type: 'tendons',
    nomSeance: SEANCE_TENDONS.titre,
    statut: 'termine',
    dureeMinutes: dureeMinutes,
    caloriesEstimees: calories,
    decharge: false,
    resultat: { date: jour, exercices: [] }
  });

  sauvegarderEtat();
  if (typeof rendreHistoriqueSeances === 'function') { rendreHistoriqueSeances(); }
  if (typeof rendreCalendrier === 'function') { rendreCalendrier(); }
  afficherToast('Séance tendons terminée !');
  allerVersPage('seance');
}

function quitterSeanceTendons() {
  clearInterval(etatSeanceTendons.minuteurId);
  etatSeanceTendons.minuteurId = null;
  etatSeanceTendons.enCours = false;
  etatSeanceTendons.enPause = false;
  allerVersPage('seance');
}

function rendreEtapeTendons() {
  var conteneur = document.getElementById('page-tendons');
  if (!conteneur) { return; }
  var etape = SEANCE_TENDONS.etapes[etatSeanceTendons.indexEtape];
  var numero = etatSeanceTendons.indexEtape + 1;
  var total = SEANCE_TENDONS.etapes.length;

  var html = '';
  html += '<div class="etirement-conteneur">';
  html += '<div class="etirement-entete"><span class="etirement-progression">Étape ' + numero + ' / ' + total + '</span></div>';
  html += '<h2 class="etirement-titre-etape">' + echapperHtml(etape.titre) + '</h2>';
  html += '<p class="etirement-position">' + echapperHtml(etape.position) + '</p>';
  html += '<div class="etirement-chrono-zone">';
  html += '<span id="tendons-chrono" class="etirement-chrono" data-action="tendons-toggle-pause">' + etape.dureeSec + '</span>';
  html += '</div>';
  html += '<div class="etirement-barre-progression"><div id="tendons-barre-remplissage" class="etirement-barre-remplissage" style="width:100%;"></div></div>';
  html += '<details class="etirement-explications"' + (etape.id === 'repos' ? '' : ' open') + '>';
  html += '<summary>Explications</summary>';
  html += '<div class="etirement-explications-contenu"><ul>';
  for (var i = 0; i < etape.consignes.length; i++) {
    html += '<li>' + echapperHtml(etape.consignes[i]) + '</li>';
  }
  html += '</ul></div></details>';
  html += '<p class="texte-att">Douleur tolérée : 3/10 maximum, et elle ne doit pas augmenter. Sinon, arrête l\'exercice.</p>';
  html += '</div>';
  html += '<div class="etirement-actions">';
  html += '<button class="etirement-bouton-quitter" data-action="tendons-quitter">Quitter</button>';
  html += '<button class="etirement-bouton-passer" data-action="tendons-passer">Passer l\'étape</button>';
  html += '</div>';
  conteneur.innerHTML = html;
}

function rendreChronoTendons() {
  var chrono = document.getElementById('tendons-chrono');
  if (chrono) {
    chrono.textContent = etatSeanceTendons.chronoRestantSec;
    chrono.classList.toggle('etirement-chrono-pause', etatSeanceTendons.enPause);
  }
  var barre = document.getElementById('tendons-barre-remplissage');
  if (barre) {
    barre.style.width = ((etatSeanceTendons.chronoRestantSec / etatSeanceTendons.dureeTotaleSec) * 100) + '%';
    barre.classList.toggle('pause-active', etatSeanceTendons.enPause);
  }
}

/* Ligne de la page Séance : « Dernière il y a X jours » */
function rendreInfoTendons() {
  var el = document.getElementById('tendons-dernier');
  if (!el) { return; }
  var dates = Object.keys(etat.tendonsFaits || {}).sort();
  if (dates.length === 0) { el.innerHTML = 'Pas encore faite · 1 à 2 fois par semaine'; return; }
  var jours = Math.round((dateDepuisISO(obtenirDateJourReference()) - dateDepuisISO(dates[dates.length - 1])) / 86400000);
  el.innerHTML = (jours <= 0) ? 'Faite aujourd\'hui' : 'Dernière il y a ' + jours + ' jour' + (jours > 1 ? 's' : '');
}