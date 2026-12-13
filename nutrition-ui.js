/* ============================================================
   BLOC 8bis : ALIMENTS (bibliothèque nutrition)
   ============================================================ */

var groupesAlimentsDeplies = {};

function basculerGroupeAliments(nomCategorie) {
  groupesAlimentsDeplies[nomCategorie] = !groupesAlimentsDeplies[nomCategorie];
  rendreAliments();
}

function chargerAlimentsDeBase() {
  var ajoutes = 0;
  var ignores = 0;
  for (var i = 0; i < ALIMENTS_DE_BASE.length; i++) {
    var modele = ALIMENTS_DE_BASE[i];
    var dejaPresent = false;
    for (var j = 0; j < etat.aliments.length; j++) {
      if (etat.aliments[j].nom.toLowerCase() === modele.nom.toLowerCase()) { dejaPresent = true; break; }
    }
    if (dejaPresent) { ignores++; continue; }
    etat.aliments.push({
      id: genererId(),
      nom: modele.nom,
      categorie: modele.categorie,
      caloriesPour100g: modele.caloriesPour100g,
      proteinesPour100g: modele.proteinesPour100g,
      glucidesPour100g: modele.glucidesPour100g,
      lipidesPour100g: modele.lipidesPour100g
    });
    ajoutes++;
  }
  sauvegarderEtat();
  rendreAliments();
  var message = ajoutes + ' aliment(s) ajouté(s).';
  if (ignores > 0) { message += ' ' + ignores + ' déjà présent(s) ignoré(s).'; }
  afficherToast(message);
}

/* ============================================================
   ALIMENTS, PLATS ET JOURNAL : fenêtres refondues
   ============================================================ */

function arrondi1(v) { return String(Math.round((v || 0) * 10) / 10); }
function lireNombre(valeur) { var v = parseFloat(String(valeur).replace(',', '.')); return isNaN(v) ? 0 : v; }
function lireChampNombre(id) { var c = document.getElementById(id); return c ? lireNombre(c.value) : 0; }

function macrosAliment(aliment, grammes) {
  var f = (grammes || 0) / 100;
  return {
    calories: (aliment.caloriesPour100g || 0) * f,
    proteines: (aliment.proteinesPour100g || 0) * f,
    glucides: (aliment.glucidesPour100g || 0) * f,
    lipides: (aliment.lipidesPour100g || 0) * f
  };
}

function texteMacros(m) {
  return '<strong>' + Math.round(m.calories) + ' kcal</strong> · P ' + arrondi1(m.proteines) + ' g · G ' + arrondi1(m.glucides) + ' g · L ' + arrondi1(m.lipides) + ' g';
}

/* ---------- Fenêtre ALIMENT ---------- */

function champMacro(libelle, unite, id, valeur, couleur) {
  return '<div class="champ champ-macro" style="--m:' + couleur + ';"><label><i class="macro-pastille"></i>' + echapperHtml(libelle) + ' <span class="macro-unite">' + unite + '</span></label>' +
    '<input type="number" inputmode="decimal" step="0.1" min="0" id="' + id + '" data-role="macro-aliment" value="' + echapperHtml(valeur) + '" placeholder="0"></div>';
}

function quantiteParDefautAliment(id) {
  var al = trouverParId(etat.aliments, id);
  if (al && al.portionDefaut > 0) { return al.portionDefaut; }
  return derniereQuantiteAliment(id) || 100;
}

function ouvrirFormulaireAliment(idAliment) {
  var aliment = idAliment ? trouverParId(etat.aliments, idAliment) : null;
  var estModif = !!aliment;
  if (!aliment) {
    aliment = { id: null, nom: '', categorie: 'Autre', caloriesPour100g: '', proteinesPour100g: '', glucidesPour100g: '', lipidesPour100g: '' };
  }
  var html = '<div class="modal-entete"><h2>' + (estModif ? 'Modifier l\'aliment' : 'Nouvel aliment') + '</h2><button class="bouton-fermer" data-action="fermer-modal">&times;</button></div>';

  var base = '<div class="champ"><label>Nom</label><input type="text" id="champ-al-nom" value="' + echapperHtml(aliment.nom) + '" placeholder="ex. Tofu ferme" autocomplete="off"></div>';
  base += '<div class="champ"><label>Catégorie</label><select id="champ-al-categorie">';
  for (var i = 0; i < CATEGORIES_ALIMENTS.length; i++) {
    base += '<option value="' + echapperHtml(CATEGORIES_ALIMENTS[i]) + '"' + (CATEGORIES_ALIMENTS[i] === aliment.categorie ? ' selected' : '') + '>' + echapperHtml(CATEGORIES_ALIMENTS[i]) + '</option>';
  }
  base += '</select></div>';

  base += '<div class="champ"><label>Émoji</label>';
  base += '<div class="ligne" style="align-items:center;gap:10px;">';
  base += '<span id="al-emoji-apercu" style="display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;font-size:2rem;transform:scale(' + ((aliment.emojiTaille || 100) / 100) + ');transform-origin:center;filter:hue-rotate(' + (aliment.emojiTeinte || 0) + 'deg) saturate(' + ((aliment.emojiSaturation || 130) / 100) + ') brightness(' + ((aliment.emojiLuminosite || 100) / 100) + ');">' + echapperHtml(aliment.emoji || '🍴') + '</span>';
  base += '<input type="text" id="champ-al-emoji" data-role="emoji-aliment" value="' + echapperHtml(aliment.emoji || '🍴') + '" maxlength="8" placeholder="🍎" style="width:90px;">';
  base += '</div></div>';

  base += '<div class="champ"><label>Teinte <span id="al-teinte-valeur">' + (aliment.emojiTeinte || 0) + '°</span></label><input type="range" min="0" max="360" step="5" value="' + (aliment.emojiTeinte || 0) + '" id="champ-al-emoji-teinte" data-role="teinte-aliment"></div>';
  base += '<div class="champ"><label>Taille <span id="al-taille-valeur">' + (aliment.emojiTaille || 100) + '%</span></label><input type="range" min="50" max="200" step="5" value="' + (aliment.emojiTaille || 100) + '" data-role="taille-aliment"></div>';
  base += '<div class="champ"><label>Luminosité <span id="al-lum-valeur">' + (aliment.emojiLuminosite || 100) + '%</span></label><input type="range" min="0" max="200" step="5" value="' + (aliment.emojiLuminosite || 100) + '" data-role="lum-aliment"></div>';
  base += '<div class="champ"><label>Saturation <span id="al-sat-valeur">' + (aliment.emojiSaturation || 130) + '%</span></label><input type="range" min="0" max="200" step="5" value="' + (aliment.emojiSaturation || 130) + '" data-role="sat-aliment"></div>';
  
  html += sectionReglages('', base);

  var macros = '<div class="reglages-grille">';
  macros += champMacro('Calories', 'kcal', 'champ-al-calories', aliment.caloriesPour100g, 'var(--couleur-pevue)');
  macros += champMacro('Protéines', 'g', 'champ-al-proteines', aliment.proteinesPour100g, 'var(--couleur-turquoise)');
  macros += champMacro('Glucides', 'g', 'champ-al-glucides', aliment.glucidesPour100g, 'var(--couleur-avertissement)');
  macros += champMacro('Lipides', 'g', 'champ-al-lipides', aliment.lipidesPour100g, 'var(--couleur-nutrition)');
  macros += '</div><div id="al-hint-kcal" class="reglages-note"></div>';
  html += sectionReglages('Pour 100 g', macros);
  var portion = '<div class="champ"><label>Portion par défaut (g)</label><input type="number" inputmode="decimal" step="1" min="0" id="champ-al-portion" value="' + (aliment.portionDefaut || '') + '" placeholder="ex. 100 pour une banane"></div>';
  portion += '<p class="reglages-note">Quantité proposée quand tu touches l\'aliment. Vide = dernière quantité utilisée.</p>';
  html += sectionReglages('Portion', portion);

  if (estModif) {
    var nbPlats = etat.plats.filter(function (p) {
      return p.ingredients.some(function (l) { return l.alimentId === aliment.id; });
    }).length;
    if (nbPlats > 0) { html += '<p class="reglages-note" style="margin:0 2px 12px;">Utilisé dans ' + nbPlats + ' plat' + (nbPlats > 1 ? 's' : '') + '.</p>'; }
    html += '<button class="btn btn-alerte btn-bloc" data-action="supprimer-aliment" data-id="' + aliment.id + '">Supprimer cet aliment</button>';
  }
  html += '<div class="modal-pied"><button class="btn btn-plein btn-bloc" data-action="enregistrer-aliment" data-id="' + (aliment.id || '') + '">Enregistrer</button></div>';

  ouvrirModal(html);
  majHintKcalAliment();
  if (!estModif) {
    window.setTimeout(function () { var c = document.getElementById('champ-al-nom'); if (c) { c.focus(); } }, 450);
  }
}

/* Les calories se déduisent des macros : 4 · P + 4 · G + 9 · L */
function majHintKcalAliment() {
  var zone = document.getElementById('al-hint-kcal');
  if (!zone) { return; }
  var calcule = Math.round(4 * lireChampNombre('champ-al-proteines') + 4 * lireChampNombre('champ-al-glucides') + 9 * lireChampNombre('champ-al-lipides'));
  var saisi = Math.round(lireChampNombre('champ-al-calories'));
  if (calcule === 0) {
    zone.innerHTML = 'Les calories peuvent se déduire des macros (4 · P + 4 · G + 9 · L).';
  } else if (Math.abs(calcule - saisi) > Math.max(10, calcule * 0.12)) {
    zone.innerHTML = 'Les macros donnent environ <strong class="donnee-num">' + calcule + ' kcal</strong>. <button class="btn btn-petit btn-contour" data-action="appliquer-kcal-aliment" data-valeur="' + calcule + '">Utiliser</button>';
  } else {
    zone.innerHTML = 'Calories cohérentes avec les macros.';
  }
}

function appliquerKcalAliment(valeur) {
  var champ = document.getElementById('champ-al-calories');
  if (champ) { champ.value = valeur; }
  majHintKcalAliment();
}

/* ---------- Sélecteur d'aliment (recherche, récents, catégories) ---------- */

var selecteurAliment = { mode: 'plat-ajout', index: -1 };

function alimentsRecents(max) {
  var dates = Object.keys(etat.journalAlimentaire).sort().reverse();
  var ids = [], resultat = [];
  for (var d = 0; d < dates.length && resultat.length < max; d++) {
    var entrees = etat.journalAlimentaire[dates[d]] || [];
    for (var e = entrees.length - 1; e >= 0 && resultat.length < max; e--) {
      var id = entrees[e].alimentId;
      if (entrees[e].type === 'plat' || !id || ids.indexOf(id) !== -1) { continue; }
      var al = trouverParId(etat.aliments, id);
      if (al) { ids.push(id); resultat.push(al); }
    }
  }
  return resultat;
}

function derniereQuantiteAliment(id) {
  var dates = Object.keys(etat.journalAlimentaire).sort().reverse();
  for (var d = 0; d < dates.length; d++) {
    var entrees = etat.journalAlimentaire[dates[d]] || [];
    for (var e = entrees.length - 1; e >= 0; e--) {
      if (entrees[e].type !== 'plat' && entrees[e].alimentId === id && entrees[e].quantiteGrammes > 0) { return entrees[e].quantiteGrammes; }
    }
  }
  return null;
}

function alimentEstActifSelecteur(id) {
  var m = selecteurAliment.mode;
  if (m === 'plat-ajout') { return ingredientsPlatEnCours.some(function (l) { return l.alimentId === id; }); }
  if (m === 'plat-changer') { var l = ingredientsPlatEnCours[selecteurAliment.index]; return !!l && l.alimentId === id; }
  return journalEnConstruction.alimentId === id;
}

function ligneSelecteurAliment(al) {
  var meta = Math.round(al.caloriesPour100g || 0) + ' kcal · P ' + arrondi1(al.proteinesPour100g) + ' g (/100 g)';
  var marque = (selecteurAliment.mode === 'journal') ? '<span class="selecteur-fleche">&#8250;</span>' : '<span class="selecteur-coche">&#10003;</span>';
  return '<button class="selecteur-ligne' + (alimentEstActifSelecteur(al.id) ? ' selecteur-ligne-active' : '') + '" data-action="choisir-aliment-selecteur" data-id="' + al.id + '">' +
    '<span class="selecteur-ligne-textes"><span class="selecteur-ligne-nom">' + echapperHtml(al.nom) + '</span><span class="selecteur-ligne-meta donnee-num">' + meta + '</span></span>' + marque + '</button>';
}

var categorieSelecteurOuverte = '';   /* une seule catégorie ouverte à la fois */

function dessinerListeSelecteurAliment(filtre) {
  var zone = document.getElementById('selecteur-aliment-liste');
  if (!zone) { return; }
  if (etat.aliments.length === 0) { zone.innerHTML = '<div class="etat-vide">Aucun aliment dans la bibliothèque.</div>'; return; }
  var galerie = (selecteurAliment.mode !== 'plat-changer');
  var mots = normaliserTexteRecherche((filtre || '').trim()).split(/\s+/);
  var recherche = mots.join('') !== '';
  var html = '', i;

  if (recherche) {
    var trouves = etat.aliments.filter(function (al) {
      var texte = normaliserTexteRecherche(al.nom) + ' ' + normaliserTexteRecherche(al.categorie);
      return mots.every(function (m) { return texte.indexOf(m) !== -1; });
    });
    if (trouves.length === 0) { zone.innerHTML = '<div class="etat-vide">Aucun aliment ne correspond.</div>'; return; }
    trouves.sort(function (a, b) { return a.nom.localeCompare(b.nom); });
    var affiches = trouves.slice(0, 30);
    if (galerie) { html += htmlGalerie('aliment', affiches); }
    else { for (i = 0; i < affiches.length; i++) { html += ligneSelecteurAliment(affiches[i]); } }
    if (trouves.length > 30) { html += '<div class="texte-att selecteur-plus">' + (trouves.length - 30) + ' autres résultats : précise ta recherche.</div>'; }
    zone.innerHTML = html;
    return;
  }

  var recents = alimentsRecents(galerie ? 6 : 5);
  if (recents.length > 0) {
    html += '<div class="selecteur-groupe">Récents</div>';
    if (galerie) { html += htmlGalerie('aliment', recents); }
    else { for (i = 0; i < recents.length; i++) { html += ligneSelecteurAliment(recents[i]); } }
  }
  html += '<div class="selecteur-groupe">Catégories</div>';
  for (var c = 0; c < CATEGORIES_ALIMENTS.length; c++) {
    var cat = CATEGORIES_ALIMENTS[c];
    var sous = etat.aliments.filter(function (al) { return al.categorie === cat; });
    if (sous.length === 0) { continue; }
    var ouverte = (categorieSelecteurOuverte === cat);
    var choisis = galerie ? 0 : sous.filter(function (al) { return alimentEstActifSelecteur(al.id); }).length;
    html += '<button class="selecteur-cat' + (ouverte ? ' selecteur-cat-ouverte' : '') + '" data-action="basculer-categorie-selecteur" data-groupe="' + echapperHtml(cat) + '">' +
      '<span class="selecteur-cat-chevron">' + (ouverte ? '&#9662;' : '&#9656;') + '</span><span class="selecteur-cat-nom">' + echapperHtml(cat) + '</span>' +
      '<span class="selecteur-cat-nb donnee-num">' + (choisis > 0 ? '<i>' + choisis + ' choisi' + (choisis > 1 ? 's' : '') + '</i>' : '') + sous.length + '</span></button>';
    if (ouverte) {
      sous.sort(function (a, b) { return a.nom.localeCompare(b.nom); });
      if (galerie) { html += htmlGalerie('aliment', sous); }
      else { for (i = 0; i < sous.length; i++) { html += ligneSelecteurAliment(sous[i]); } }
    }
  }
  zone.innerHTML = html;
}

function basculerCategorieSelecteur(nom) {
  categorieSelecteurOuverte = (categorieSelecteurOuverte === nom) ? '' : nom;
  var champ = document.getElementById('champ-selecteur-aliment');
  dessinerListeSelecteurAliment(champ ? champ.value : '');
  if (categorieSelecteurOuverte) {   /* l'en-tête remonte juste sous la barre de recherche */
    var entete = document.querySelector('.selecteur-cat-ouverte');
    var modal = document.getElementById('modal-contenu');
    var barre = document.querySelector('.selecteur-recherche');
    if (entete && modal && barre) {
      modal.scrollTop += entete.getBoundingClientRect().top - barre.getBoundingClientRect().bottom - 4;
    }
  }
}

function brancherRechercheAliment() {
  var champ = document.getElementById('champ-selecteur-aliment');
  if (!champ) { return; }
  var minuteur = null;
  champ.addEventListener('input', function () {   /* attend la fin de la frappe */
    if (minuteur) { window.clearTimeout(minuteur); }
    minuteur = window.setTimeout(function () { dessinerListeSelecteurAliment(champ.value); }, 150);
  });
}

function majBoutonTermineSelecteur() {
  var b = document.getElementById('selecteur-aliment-termine');
  if (!b) { return; }
  var n = ajoutsSession.total;
  b.innerHTML = n === 0 ? 'Terminé' : 'Terminé · ' + n + ' ajouté' + (n > 1 ? 's' : '');
}

/* mode : 'plat-ajout' (plusieurs à la suite) ou 'plat-changer' (remplace l'ingrédient n° index) */
function ouvrirSelecteurAliment(mode, index, sens) {
  selecteurAliment = { mode: mode, index: (index === undefined ? -1 : index) };
  categorieSelecteurOuverte = '';
  if (mode === 'plat-changer' && ingredientsPlatEnCours[selecteurAliment.index]) {   /* ouvre la catégorie de l'aliment à remplacer */
    var actuel = trouverParId(etat.aliments, ingredientsPlatEnCours[selecteurAliment.index].alimentId);
    if (actuel) { categorieSelecteurOuverte = actuel.categorie; }
  }
  var multi = (mode === 'plat-ajout');
  var html = '<div class="modal-entete"><div class="modal-entete-gauche"><button class="bouton-retour" data-action="selecteur-aliment-retour">&#8249;</button><h2>' + (multi ? 'Ajouter des ingrédients' : 'Changer d\'aliment') + '</h2></div><button class="bouton-fermer" data-action="fermer-modal">&times;</button></div>';
  if (multi) { html += '<p class="reglages-note" style="margin:-6px 2px 12px;">Touche pour ajouter · maintiens pour choisir la quantité</p>'; }
  html += '<div class="selecteur-recherche"><input type="search" id="champ-selecteur-aliment" placeholder="Rechercher un aliment" autocomplete="off"></div>';
  html += '<div id="selecteur-aliment-liste"></div>';
  if (multi) { html += '<div class="modal-pied"><button class="btn btn-plein btn-bloc" id="selecteur-aliment-termine" data-action="selecteur-aliment-retour"></button></div>'; }
  ouvrirModal(html, sens || 'avant');
  dessinerListeSelecteurAliment('');
  brancherRechercheAliment();
  majBoutonTermineSelecteur();
}

function choisirAlimentSelecteur(id) {
  var mode = selecteurAliment.mode, i;
  if (mode === 'plat-ajout') {
    ingredientPlatEnConstruction = { alimentId: id, quantite: derniereQuantiteAliment(id) || 100 };
    rendreEtapeQuantitePlat('avant');
    return;
  }
  if (mode === 'plat-changer') {
    if (ingredientsPlatEnCours[selecteurAliment.index]) { ingredientsPlatEnCours[selecteurAliment.index].alimentId = id; }
    rendreFormulairePlat('arriere');
    return;
  }
  journalEnConstruction.alimentId = id;
  journalEnConstruction.quantite = quantiteParDefautAliment(id);
  rendreEtapeQuantiteJournal('avant');
}

/* ---------- Ingrédient de plat : ajout et quantité ---------- */

var ingredientPlatEnConstruction = { alimentId: null, quantite: 100 };

/* si l'aliment est déjà dans le plat, on augmente sa quantité */
function ajouterIngredientAuPlat(id, quantite) {
  for (var i = 0; i < ingredientsPlatEnCours.length; i++) {
    if (ingredientsPlatEnCours[i].alimentId === id) { ingredientsPlatEnCours[i].quantiteGrammes += quantite; return; }
  }
  ingredientsPlatEnCours.push({ alimentId: id, quantiteGrammes: quantite });
}

function htmlChipsPlatIng() {
  var valeurs = [50, 100, 150, 200, 250], h = '';
  for (var i = 0; i < valeurs.length; i++) {
    h += '<button class="chip-rapide' + (valeurs[i] === ingredientPlatEnConstruction.quantite ? ' chip-actif' : '') + '" data-action="plat-ing-chip" data-valeur="' + valeurs[i] + '">' + valeurs[i] + ' g</button>';
  }
  return h;
}

function majApercuPlatIng() {
  var zone = document.getElementById('plat-ing-apercu');
  var al = trouverParId(etat.aliments, ingredientPlatEnConstruction.alimentId);
  if (zone && al) { zone.innerHTML = 'Total · ' + texteMacros(macrosAliment(al, ingredientPlatEnConstruction.quantite)); }
}

function appliquerChipPlatIng(valeur) {
  ingredientPlatEnConstruction.quantite = valeur;
  var champ = document.getElementById('champ-plat-ing-valeur');
  if (champ) { champ.value = valeur; }
  var zone = document.getElementById('plat-ing-chips');
  if (zone) { zone.innerHTML = htmlChipsPlatIng(); }
  majApercuPlatIng();
}

function rendreEtapeQuantitePlat(sens) {
  var al = trouverParId(etat.aliments, ingredientPlatEnConstruction.alimentId);
  if (!al) { ouvrirSelecteurAliment('plat-ajout', -1, 'arriere'); return; }
  var html = '<div class="modal-entete"><div class="modal-entete-gauche"><button class="bouton-retour" data-action="plat-ing-retour-choix">&#8249;</button><h2>Quantité</h2></div><button class="bouton-fermer" data-action="fermer-modal">&times;</button></div>';
  html += '<div class="journal-resume"><span class="journal-resume-nom">' + echapperHtml(al.nom) + '</span><span class="journal-resume-sous donnee-num">' + texteMacros(macrosAliment(al, 100)) + ' / 100 g</span></div>';
  html += '<div class="champ champ-gros"><label>Quantité (grammes)</label><input type="number" inputmode="decimal" step="1" min="0" id="champ-plat-ing-valeur" data-role="plat-ing-valeur" value="' + ingredientPlatEnConstruction.quantite + '"></div>';
  html += '<div class="chips-rapides" id="plat-ing-chips">' + htmlChipsPlatIng() + '</div>';
  html += '<div class="journal-apercu donnee-num" id="plat-ing-apercu"></div>';
  html += '<div class="modal-pied"><button class="btn btn-plein btn-bloc" data-action="plat-ing-ajouter">Ajouter</button></div>';
  ouvrirModal(html, sens);
  majApercuPlatIng();
}

function validerIngredientPlat() {
  var q = ingredientPlatEnConstruction.quantite;
  if (!(q > 0)) { afficherToast('Choisis une quantité valide.'); return; }
  var id = ingredientPlatEnConstruction.alimentId;
  ajouterIngredientAuPlat(id, q);
  ajoutsSession.parCle['aliment_' + id] = (ajoutsSession.parCle['aliment_' + id] || 0) + 1;
  ajoutsSession.total++;
  ouvrirSelecteurAliment('plat-ajout', -1, 'arriere');
}

/* ---------- Fenêtre PLAT ---------- */

var ingredientsPlatEnCours = [];
var platEnConstruction = {
  id: null,
  nom: '',
  portions: 4,
  emoji: '🍲',
  emojiTeinte: 0,
  emojiTaille: 100,
  emojiLuminosite: 100,
  emojiSaturation: 130
};

/* Redessine seulement la liste : la fenêtre ne remonte pas, le clavier reste ouvert */
function rendreListeIngredientsPlat() {
  var zone = document.getElementById('plat-liste-ingredients');
  if (!zone) { return; }
  if (ingredientsPlatEnCours.length === 0) {
    zone.innerHTML = '<div class="texte-att plat-vide">Aucun ingrédient pour l\'instant.</div>';
  } else {
    var html = '';
    for (var i = 0; i < ingredientsPlatEnCours.length; i++) {
      var ligne = ingredientsPlatEnCours[i];
      var al = trouverParId(etat.aliments, ligne.alimentId);
      html += '<div class="plat-ing">';
      html += '<button class="plat-ing-nom" data-action="changer-ingredient-plat" data-index="' + i + '"><span class="plat-ing-titre">' + echapperHtml(al ? al.nom : '(aliment supprimé)') + '</span><span class="plat-ing-sous donnee-num" data-sous="' + i + '"></span></button>';
      html += '<input class="plat-ing-qte" type="number" inputmode="decimal" step="1" min="0" data-role="plat-qte" data-index="' + i + '" value="' + ligne.quantiteGrammes + '">';
      html += '<span class="plat-ing-unite">g</span>';
      html += '<button class="serie-suppr" data-action="retirer-ingredient-plat" data-index="' + i + '" aria-label="Retirer">&times;</button>';
      html += '</div>';
    }
    zone.innerHTML = html;
  }
  majApercuPlat();
}

function majApercuPlat() {
  var i;
  var sous = document.querySelectorAll('[data-sous]');
  for (i = 0; i < sous.length; i++) {
    var ligne = ingredientsPlatEnCours[parseInt(sous[i].getAttribute('data-sous'), 10)];
    var al = ligne ? trouverParId(etat.aliments, ligne.alimentId) : null;
    if (al) {
      var m = macrosAliment(al, ligne.quantiteGrammes);
      sous[i].innerHTML = Math.round(m.calories) + ' kcal · P ' + arrondi1(m.proteines) + ' g';
    }
  }
  var zone = document.getElementById('apercu-plat-macros');
  if (zone) {
    var portions = platEnConstruction.portions > 0 ? platEnConstruction.portions : 1;
    var mp = calculerMacrosPortionPlat({ ingredients: ingredientsPlatEnCours, portions: portions });
    zone.innerHTML = 'Par portion · ' + texteMacros(mp);
  }
}

function ajusterPortionsPlat(delta) {
  var champ = document.getElementById('champ-plat-portions');
  if (!champ) { return; }
  var v = Math.max(0.5, Math.round((lireNombre(champ.value) + delta) * 2) / 2);
  champ.value = v;
  platEnConstruction.portions = v;
  majApercuPlat();
}

function ajouterIngredientPlat() {
  ajoutsSession = { total: 0, parCle: {} };
  categorieSelecteurOuverte = '';
  ouvrirSelecteurAliment('plat-ajout', -1);
}

function retirerIngredientPlat(index) {
  ingredientsPlatEnCours.splice(index, 1);
  rendreListeIngredientsPlat();
}

function enregistrerPlat(idExistant) {
  var champNom = document.getElementById('champ-plat-nom');
  var nom = (champNom ? champNom.value : platEnConstruction.nom || '').trim();
  if (!nom) { afficherToast('Le nom du plat est obligatoire.'); return; }
  if (ingredientsPlatEnCours.length === 0) { afficherToast('Ajoute au moins un ingrédient.'); return; }
  for (var i = 0; i < ingredientsPlatEnCours.length; i++) {
    if (!(ingredientsPlatEnCours[i].quantiteGrammes > 0)) { afficherToast('Vérifie les quantités des ingrédients.'); return; }
  }

  var champPortions = document.getElementById('champ-plat-portions');
  var portionsVal = champPortions ? lireNombre(champPortions.value) : platEnConstruction.portions;
  var champEmoji = document.getElementById('champ-plat-emoji');
  var elTeinte = document.querySelector('[data-role="teinte-plat"]');
  var elTaille = document.querySelector('[data-role="taille-plat"]');
  var elLum = document.querySelector('[data-role="lum-plat"]');
  var elSat = document.querySelector('[data-role="sat-plat"]');

  var donnees = {
    nom: nom,
    portions: portionsVal > 0 ? portionsVal : 1,
    emoji: (champEmoji && champEmoji.value ? champEmoji.value : (platEnConstruction.emoji || '🍲')).trim(),
    emojiTeinte: elTeinte ? (parseInt(elTeinte.value, 10) || 0) : (platEnConstruction.emojiTeinte || 0),
    emojiTaille: elTaille ? (parseInt(elTaille.value, 10) || 100) : (platEnConstruction.emojiTaille || 100),
    emojiLuminosite: elLum ? (parseInt(elLum.value, 10) || 100) : (platEnConstruction.emojiLuminosite || 100),
    emojiSaturation: elSat ? (parseInt(elSat.value, 10) || 0) : (typeof platEnConstruction.emojiSaturation !== 'undefined' ? platEnConstruction.emojiSaturation : 130),
    ingredients: ingredientsPlatEnCours.map(function (l) {
      return {
        alimentId: l.alimentId,
        quantiteGrammes: l.quantiteGrammes
      };
    })
  };

  if (idExistant) {
    var plat = trouverParId(etat.plats, idExistant);
    if (plat) {
      plat.nom = donnees.nom;
      plat.portions = donnees.portions;
      plat.ingredients = donnees.ingredients;
      plat.emoji = donnees.emoji;
      plat.emojiTeinte = donnees.emojiTeinte;
      plat.emojiTaille = donnees.emojiTaille;
      plat.emojiLuminosite = donnees.emojiLuminosite;
      plat.emojiSaturation = donnees.emojiSaturation;
    }
  } else {
    donnees.id = genererId();
    etat.plats.push(donnees);
  }
  sauvegarderEtat();
  fermerModal();
  rendrePlats();
}

/* ---------- Fenêtre JOURNAL : choix, puis quantité ---------- */

var journalEnConstruction = { type: 'aliment', alimentId: null, platId: null, quantite: 100, portions: 1 };

function ouvrirFormulaireAjoutJournal(repasId) {
  if (etat.aliments.length === 0 && etat.plats.length === 0) {
    afficherToast('Ajoute d\'abord des aliments ou des plats dans Bibliothèque.');
    return;
  }
  journalEnConstruction = { type: etat.aliments.length > 0 ? 'aliment' : 'plat', alimentId: null, platId: null, quantite: 100, portions: 1, repasId: repasId || null };
  ajoutsSession = { total: 0, parCle: {} };
  categorieSelecteurOuverte = '';
  rendreEtapeChoixJournal();
}

function basculerTypeAjoutJournal(type) {
  journalEnConstruction.type = type;
  rendreEtapeChoixJournal();
}

function htmlListePlatsJournal() {
  if (etat.plats.length === 0) { return '<div class="etat-vide">Aucun plat. Crées-en dans Bibliothèque > Plats.</div>'; }
  var tries = etat.plats.slice().sort(function (a, b) { return a.nom.localeCompare(b.nom); });
  return htmlGalerie('plat', tries);
}

function rendreEtapeChoixJournal(sens) {
  selecteurAliment = { mode: 'journal', index: -1 };
  var j = journalEnConstruction;
  var repas = trouverRepas(j.repasId);
  var html = '<div class="modal-entete"><h2>' + echapperHtml(repas ? repas.nom : 'Ajouter au journal') + '</h2><button class="bouton-fermer" data-action="fermer-modal">&times;</button></div>';
  html += '<p class="reglages-note" style="margin:-6px 2px 12px;">Touche pour ajouter · maintiens pour choisir la quantité</p>';
  html += '<div class="sous-onglets" style="margin-bottom:12px;">';
  html += '<button class="sous-onglet' + (j.type === 'aliment' ? ' sous-onglet-actif' : '') + '" data-action="type-ajout-journal" data-type="aliment">Aliment</button>';
  html += '<button class="sous-onglet' + (j.type === 'plat' ? ' sous-onglet-actif' : '') + '" data-action="type-ajout-journal" data-type="plat">Plat</button>';
  html += '</div>';
  if (j.type === 'aliment') {
    html += '<div class="selecteur-recherche"><input type="search" id="champ-selecteur-aliment" placeholder="Rechercher un aliment" autocomplete="off"></div><div id="selecteur-aliment-liste"></div>';
  } else {
    html += htmlListePlatsJournal();
  }
  html += '<div class="modal-pied"><button class="btn btn-plein btn-bloc" id="journal-termine" data-action="fermer-modal"></button></div>';
  ouvrirModal(html, sens);
  if (j.type === 'aliment') { dessinerListeSelecteurAliment(''); brancherRechercheAliment(); }
  majBoutonTermineJournal();
}

function choisirPlatJournal(id) {
  journalEnConstruction.platId = id;
  journalEnConstruction.portions = 1;
  rendreEtapeQuantiteJournal('avant');
}

function htmlChipsJournal() {
  var estPlat = journalEnConstruction.type === 'plat';
  var valeurs = estPlat ? [0.5, 1, 1.5, 2, 3] : [50, 100, 150, 200, 250];
  var libelles = estPlat ? ['½', '1', '1½', '2', '3'] : ['50 g', '100 g', '150 g', '200 g', '250 g'];
  var courante = estPlat ? journalEnConstruction.portions : journalEnConstruction.quantite;
  var h = '';
  for (var i = 0; i < valeurs.length; i++) {
    h += '<button class="chip-rapide' + (valeurs[i] === courante ? ' chip-actif' : '') + '" data-action="journal-chip" data-valeur="' + valeurs[i] + '">' + libelles[i] + '</button>';
  }
  return h;
}

function rafraichirChipsJournal() {
  var zone = document.getElementById('journal-chips');
  if (zone) { zone.innerHTML = htmlChipsJournal(); }
}

function majApercuJournal() {
  var zone = document.getElementById('journal-apercu');
  if (!zone) { return; }
  var j = journalEnConstruction, m;
  if (j.type === 'plat') {
    var plat = trouverParId(etat.plats, j.platId);
    if (!plat) { return; }
    var mp = calculerMacrosPortionPlat(plat);
    m = { calories: mp.calories * j.portions, proteines: mp.proteines * j.portions, glucides: mp.glucides * j.portions, lipides: mp.lipides * j.portions };
  } else {
    var al = trouverParId(etat.aliments, j.alimentId);
    if (!al) { return; }
    m = macrosAliment(al, j.quantite);
  }
  zone.innerHTML = 'Total · ' + texteMacros(m);
}

function appliquerChipJournal(valeur) {
  if (journalEnConstruction.type === 'plat') { journalEnConstruction.portions = valeur; } else { journalEnConstruction.quantite = valeur; }
  var champ = document.getElementById('champ-journal-valeur');
  if (champ) { champ.value = valeur; }
  rafraichirChipsJournal();
  majApercuJournal();
}

function rendreEtapeQuantiteJournal(sens) {
  var j = journalEnConstruction;
  var estPlat = (j.type === 'plat');
  var item = estPlat ? trouverParId(etat.plats, j.platId) : trouverParId(etat.aliments, j.alimentId);
  if (!item) { rendreEtapeChoixJournal(); return; }

  var html = '<div class="modal-entete"><div class="modal-entete-gauche"><button class="bouton-retour" data-action="journal-retour-choix">&#8249;</button><h2>' + (estPlat ? 'Portions' : 'Quantité') + '</h2></div><button class="bouton-fermer" data-action="fermer-modal">&times;</button></div>';
  var sous = estPlat ? texteMacros(calculerMacrosPortionPlat(item)) + ' / portion' : texteMacros(macrosAliment(item, 100)) + ' / 100 g';
  html += '<div class="journal-resume"><span class="journal-resume-nom">' + echapperHtml(item.nom) + '</span><span class="journal-resume-sous donnee-num">' + sous + '</span></div>';
  html += '<div class="champ champ-gros"><label>' + (estPlat ? 'Nombre de portions' : 'Quantité (grammes)') + '</label>';
  html += '<input type="number" inputmode="decimal" step="' + (estPlat ? '0.5' : '1') + '" min="0" id="champ-journal-valeur" data-role="journal-valeur" value="' + (estPlat ? j.portions : j.quantite) + '"></div>';
  html += '<div class="chips-rapides" id="journal-chips">' + htmlChipsJournal() + '</div>';
  html += '<div class="journal-apercu donnee-num" id="journal-apercu"></div>';
  html += '<div class="modal-pied modal-pied-ligne"><button class="btn btn-contour" style="flex:1;" data-action="confirmer-ajout-journal-encore">+ Un autre</button><button class="btn btn-plein" style="flex:1.4;" data-action="confirmer-ajout-journal">Ajouter</button></div>';
  ouvrirModal(html, sens);
  majApercuJournal();
}

function confirmerAjoutJournal(encore) {
  var j = journalEnConstruction;
  if (!etat.journalAlimentaire[dateNutritionAffichee]) { etat.journalAlimentaire[dateNutritionAffichee] = []; }
  var nom, entree;
  if (j.type === 'aliment') {
    if (!j.alimentId || !(j.quantite > 0)) { afficherToast('Choisis une quantité valide.'); return; }
    entree = { id: genererId(), type: 'aliment', alimentId: j.alimentId, quantiteGrammes: j.quantite };
    nom = (trouverParId(etat.aliments, j.alimentId) || {}).nom;
  } else {
    if (!j.platId || !(j.portions > 0)) { afficherToast('Choisis un nombre de portions valide.'); return; }
    entree = { id: genererId(), type: 'plat', platId: j.platId, portions: j.portions };
    nom = (trouverParId(etat.plats, j.platId) || {}).nom;
  }
  if (j.repasId) { entree.repasId = j.repasId; }
  etat.journalAlimentaire[dateNutritionAffichee].push(entree);
  sauvegarderEtat();
  rendreNutrition();
  if (encore) {
    afficherToast((nom || 'Ajouté') + ' ajouté');
    journalEnConstruction.alimentId = null;
    journalEnConstruction.platId = null;
    rendreEtapeChoixJournal('arriere');
  } else {
    fermerModal();
  }
}

function enregistrerAliment(idExistant) {
  var nom = document.getElementById('champ-al-nom').value.trim();
  if (!nom) { afficherToast('Le nom de l\'aliment est obligatoire.'); return; }
  var donnees = {
    nom: nom,
    categorie: document.getElementById('champ-al-categorie').value,
    caloriesPour100g: parseFloat(document.getElementById('champ-al-calories').value) || 0,
    proteinesPour100g: parseFloat(document.getElementById('champ-al-proteines').value) || 0,
    glucidesPour100g: parseFloat(document.getElementById('champ-al-glucides').value) || 0,
    lipidesPour100g: parseFloat(document.getElementById('champ-al-lipides').value) || 0,
    portionDefaut: parseFloat(document.getElementById('champ-al-portion').value) || 0,
    emoji: (document.getElementById('champ-al-emoji').value || '🍴').trim(),
    emojiTeinte: parseInt(document.getElementById('champ-al-emoji-teinte').value, 10) || 0,
    emojiTaille: parseInt(document.querySelector('[data-role="taille-aliment"]').value, 10) || 100,
    emojiLuminosite: parseInt(document.querySelector('[data-role="lum-aliment"]').value, 10) || 100,
    emojiSaturation: parseInt(document.querySelector('[data-role="sat-aliment"]').value, 10) || 130
  };
  if (idExistant) {
    var aliment = trouverParId(etat.aliments, idExistant);
    aliment.nom = donnees.nom;
    aliment.categorie = donnees.categorie;
    aliment.caloriesPour100g = donnees.caloriesPour100g;
    aliment.proteinesPour100g = donnees.proteinesPour100g;
    aliment.glucidesPour100g = donnees.glucidesPour100g;
    aliment.lipidesPour100g = donnees.lipidesPour100g;
    aliment.portionDefaut = donnees.portionDefaut;
    aliment.emoji = donnees.emoji; 
    aliment.emojiTeinte = donnees.emojiTeinte;
    aliment.emojiTaille = donnees.emojiTaille;
    aliment.emojiLuminosite = donnees.emojiLuminosite;
    aliment.emojiSaturation = donnees.emojiSaturation;
  } else {
    donnees.id = genererId();
    etat.aliments.push(donnees);
  }
  sauvegarderEtat();
  fermerModal();
  rendreAliments();
}

function supprimerAliment(id) {
  demanderConfirmation('Supprimer définitivement cet aliment ?', function () {
    etat.aliments = retirerParId(etat.aliments, id);
    sauvegarderEtat();
    fermerModal();
    rendreAliments();
  }, function () {
    ouvrirFormulaireAliment(id);
  });
}

function rendreAliments() {
  var conteneur = document.getElementById('liste-aliments');
  if (etat.aliments.length === 0) {
    conteneur.innerHTML = '<li class="etat-vide">Aucun aliment pour l\'instant.</li>';
    return;
  }
  var html = '';
  for (var c = 0; c < CATEGORIES_ALIMENTS.length; c++) {
    var nomCategorie = CATEGORIES_ALIMENTS[c];
    var alimentsDuGroupe = etat.aliments.filter(function (al) { return al.categorie === nomCategorie; });
    if (alimentsDuGroupe.length === 0) { continue; }
    alimentsDuGroupe.sort(function (a, b) { return a.nom.localeCompare(b.nom); });
    var deplie = !!groupesAlimentsDeplies[nomCategorie];
    html += '<li class="groupe-entete" data-action="basculer-groupe-aliments" data-groupe="' + echapperHtml(nomCategorie) + '">';
    html += '<span class="groupe-entete-chevron">' + (deplie ? '▾' : '▸') + '</span>';
    html += echapperHtml(nomCategorie) + '&nbsp;<span class="groupe-entete-nb">(' + alimentsDuGroupe.length + ')</span>';
    html += '</li>';
    if (!deplie) { continue; }
    for (var i = 0; i < alimentsDuGroupe.length; i++) {
      var al = alimentsDuGroupe[i];
      html += '<li class="carte" data-action="editer-aliment" data-id="' + al.id + '">';
      
      var emojiAl = al.emoji || '🍴';
      var tailleAl = typeof al.emojiTaille !== 'undefined' ? al.emojiTaille : 100;
      var teinteAl = typeof al.emojiTeinte !== 'undefined' ? al.emojiTeinte : 0;
      var luminositeAl = typeof al.emojiLuminosite !== 'undefined' ? al.emojiLuminosite : 100;
      var saturationAl = typeof al.emojiSaturation !== 'undefined' ? al.emojiSaturation : 130;

      html += '<div class="ligne"><strong>';
      html += '<span style="display:inline-flex;align-items:center;justify-content:center;transform:scale(' + (tailleAl / 100) + ');transform-origin:center;filter:hue-rotate(' + teinteAl + 'deg) brightness(' + (luminositeAl / 100) + ') saturate(' + (saturationAl / 100) + ');">' + echapperHtml(emojiAl) + '</span> ';
      html += echapperHtml(al.nom);
      html += '</strong></div>';

      html += '<div class="texte-att donnee-num" style="margin-top:4px;">' + al.caloriesPour100g + ' kcal · P ' + al.proteinesPour100g + 'g · G ' + al.glucidesPour100g + 'g · L ' + al.lipidesPour100g + 'g (/100g)</div>';
      html += '</li>';
    }
  }
  conteneur.innerHTML = html;
}

/* ============================================================
   BLOC 8ter : JOURNAL ALIMENTAIRE (page Nutrition)
   ============================================================ */

var dateNutritionAffichee = formaterDateISO(new Date());

function changerJourNutrition(delta) {
  var d = dateDepuisISO(dateNutritionAffichee);
  d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + delta);
  dateNutritionAffichee = formaterDateISO(d);
  rendreNutrition();
}

function calculerTotauxJour(dateISO) {
  var entrees = etat.journalAlimentaire[dateISO] || [];
  var totaux = { calories: 0, proteines: 0, glucides: 0, lipides: 0 };
  for (var i = 0; i < entrees.length; i++) {
    var entree = entrees[i];
    if (entree.type === 'plat') {
      var plat = trouverParId(etat.plats, entree.platId);
      if (!plat) { continue; }
      var macrosPortion = calculerMacrosPortionPlat(plat);
      totaux.calories += macrosPortion.calories * entree.portions;
      totaux.proteines += macrosPortion.proteines * entree.portions;
      totaux.glucides += macrosPortion.glucides * entree.portions;
      totaux.lipides += macrosPortion.lipides * entree.portions;
    } else {
      var aliment = trouverParId(etat.aliments, entree.alimentId);
      if (!aliment) { continue; }
      var facteur = entree.quantiteGrammes / 100;
      totaux.calories += (aliment.caloriesPour100g || 0) * facteur;
      totaux.proteines += (aliment.proteinesPour100g || 0) * facteur;
      totaux.glucides += (aliment.glucidesPour100g || 0) * facteur;
      totaux.lipides += (aliment.lipidesPour100g || 0) * facteur;
    }
  }
  return totaux;
}

function retirerAlimentDuJournal(entreeId) {
  var liste = etat.journalAlimentaire[dateNutritionAffichee];
  if (!liste) { return; }
  etat.journalAlimentaire[dateNutritionAffichee] = liste.filter(function (e) { return e.id !== entreeId; });
  sauvegarderEtat();
  rendreNutrition();
}

function barreProgressionMacro(consomme, objectif) {
  if (!objectif || objectif <= 0) { return 0; }
  return Math.min(100, Math.round((consomme / objectif) * 100));
}

function rendreNutrition() {
  var zoneDate = document.getElementById('nutrition-libelle-jour');
  if (!zoneDate) { return; }
  zoneDate.innerHTML = formaterDateLisible(dateNutritionAffichee);
  rendreEau();

  var totaux = calculerTotauxJour(dateNutritionAffichee);
  var objCal = etat.profil.objectifCalories || 0;
  var objP = etat.profil.objectifProteines || 0;
  var objG = etat.profil.objectifGlucides || 0;
  var objL = etat.profil.objectifLipides || 0;

  var htmlMacros = '';
  htmlMacros += '<div class="macro-ligne"><div class="ligne"><span>Calories</span><span class="donnee-num">' + Math.round(totaux.calories) + ' / ' + objCal + ' kcal</span></div>';
  htmlMacros += '<div class="macro-barre-fond"><div class="macro-barre-remplie macro-barre-calories" style="width:' + barreProgressionMacro(totaux.calories, objCal) + '%;"></div></div></div>';
  htmlMacros += '<div class="macro-ligne"><div class="ligne"><span>Protéines</span><span class="donnee-num">' + totaux.proteines.toFixed(1) + ' / ' + objP + ' g</span></div>';
  htmlMacros += '<div class="macro-barre-fond"><div class="macro-barre-remplie macro-barre-proteines" style="width:' + barreProgressionMacro(totaux.proteines, objP) + '%;"></div></div></div>';
  htmlMacros += '<div class="macro-ligne"><div class="ligne"><span>Glucides</span><span class="donnee-num">' + totaux.glucides.toFixed(1) + ' / ' + objG + ' g</span></div>';
  htmlMacros += '<div class="macro-barre-fond"><div class="macro-barre-remplie macro-barre-glucides" style="width:' + barreProgressionMacro(totaux.glucides, objG) + '%;"></div></div></div>';
  htmlMacros += '<div class="macro-ligne" style="margin-bottom:0;"><div class="ligne"><span>Lipides</span><span class="donnee-num">' + totaux.lipides.toFixed(1) + ' / ' + objL + ' g</span></div>';
  htmlMacros += '<div class="macro-barre-fond"><div class="macro-barre-remplie macro-barre-lipides" style="width:' + barreProgressionMacro(totaux.lipides, objL) + '%;"></div></div></div>';
  document.getElementById('nutrition-zone-macros').innerHTML = htmlMacros;

  var conteneur = document.getElementById('nutrition-liste-journal');
  var entrees = etat.journalAlimentaire[dateNutritionAffichee] || [];
  var repasListe = repasTries(dateNutritionAffichee);
  if (repasListe.length === 0 && entrees.length === 0) {
    conteneur.innerHTML = '<div class="etat-vide">Aucun repas pour l\'instant. Touche « + Repas » pour commencer.</div>';
    return;
  }
  var ids = {}, html = '', r;
  for (r = 0; r < repasListe.length; r++) { ids[repasListe[r].id] = true; }
  for (r = 0; r < repasListe.length; r++) {
    var idRepas = repasListe[r].id;
    html += htmlBlocRepas(repasListe[r], entrees.filter(function (e) { return e.repasId === idRepas; }));
  }
  var orphelines = entrees.filter(function (e) { return !e.repasId || !ids[e.repasId]; });
  if (orphelines.length > 0) { html += htmlBlocRepas(null, orphelines); }
  conteneur.innerHTML = html;
}

/* ============================================================
   BLOC 8quater : PLATS (recettes composées d'ingrédients)
   ============================================================ */

function calculerMacrosPlat(plat) {
  var totaux = { calories: 0, proteines: 0, glucides: 0, lipides: 0 };
  for (var i = 0; i < plat.ingredients.length; i++) {
    var ligne = plat.ingredients[i];
    var aliment = trouverParId(etat.aliments, ligne.alimentId);
    if (!aliment) { continue; }
    var facteur = ligne.quantiteGrammes / 100;
    totaux.calories += (aliment.caloriesPour100g || 0) * facteur;
    totaux.proteines += (aliment.proteinesPour100g || 0) * facteur;
    totaux.glucides += (aliment.glucidesPour100g || 0) * facteur;
    totaux.lipides += (aliment.lipidesPour100g || 0) * facteur;
  }
  return totaux;
}

function calculerMacrosPortionPlat(plat) {
  var totaux = calculerMacrosPlat(plat);
  var nb = plat.portions > 0 ? plat.portions : 1;
  return {
    calories: totaux.calories / nb,
    proteines: totaux.proteines / nb,
    glucides: totaux.glucides / nb,
    lipides: totaux.lipides / nb
  };
}

function optionsAlimentsHtml(alimentIdSelectionne) {
  var alimentsTries = etat.aliments.slice().sort(function (a, b) { return a.nom.localeCompare(b.nom); });
  var html = '';
  for (var i = 0; i < alimentsTries.length; i++) {
    var selectionne = (String(alimentsTries[i].id) === String(alimentIdSelectionne)) ? ' selected' : '';
    html += '<option value="' + alimentsTries[i].id + '"' + selectionne + '>' + echapperHtml(alimentsTries[i].nom) + '</option>';
  }
  return html;
}

function ouvrirFormulairePlat(idPlat) {
  if (etat.aliments.length === 0) {
    afficherToast('Ajoute d\'abord des aliments dans Bibliothèque > Aliments.');
    return;
  }
  var plat = idPlat ? trouverParId(etat.plats, idPlat) : null;
  if (plat) {
    platEnConstruction = {
      id: plat.id,
      nom: plat.nom,
      portions: plat.portions,
      emoji: plat.emoji || '🍲',
      emojiTeinte: plat.emojiTeinte || 0,
      emojiTaille: plat.emojiTaille || 100,
      emojiLuminosite: plat.emojiLuminosite || 100,
      emojiSaturation: plat.emojiSaturation || 130
    };
    ingredientsPlatEnCours = plat.ingredients.map(function (l) {
      return { alimentId: l.alimentId, quantiteGrammes: l.quantiteGrammes };
    });
  } else {
    platEnConstruction = {
      id: null,
      nom: '',
      portions: 4,
      emoji: '🍲',
      emojiTeinte: 0,
      emojiTaille: 100,
      emojiLuminosite: 100,
      emojiSaturation: 130
    };
    ingredientsPlatEnCours = [];
  }
  rendreFormulairePlat();
}

function rendreFormulairePlat(sens) {
  var p = platEnConstruction;
  var estModif = !!p.id;
  var html = '<div class="modal-entete"><h2>' + (estModif ? 'Modifier le plat' : 'Nouveau plat') + '</h2><button class="bouton-fermer" data-action="fermer-modal">&times;</button></div>';

  var base = '<div class="champ"><label>Nom du plat</label><input type="text" id="champ-plat-nom" data-role="plat-nom" value="' + echapperHtml(p.nom) + '" placeholder="ex. Curry de lentilles"></div>';

  base += '<div class="champ"><label>Émoji</label><div class="ligne" style="align-items:center;gap:10px;">';
  base += '<span id="plat-emoji-apercu" style="display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;font-size:2rem;transform:scale(' + ((p.emojiTaille || 100) / 100) + ');transform-origin:center;filter:hue-rotate(' + (p.emojiTeinte || 0) + 'deg) saturate(' + ((p.emojiSaturation || 130) / 100) + ') brightness(' + ((p.emojiLuminosite || 100) / 100) + ');">' + echapperHtml(p.emoji || '🍲') + '</span>';
  base += '<input type="text" id="champ-plat-emoji" data-role="emoji-plat" value="' + echapperHtml(p.emoji || '🍲') + '" maxlength="8" style="width:90px;">';
  base += '</div></div>';

  base += '<div class="champ"><label>Teinte <span id="plat-teinte-valeur">' + (p.emojiTeinte || 0) + '°</span></label><input type="range" min="0" max="360" step="5" id="champ-plat-emoji-teinte" data-role="teinte-plat" value="' + (p.emojiTeinte || 0) + '"></div>';

  base += '<div class="champ"><label>Taille <span id="plat-taille-valeur">' + (p.emojiTaille || 100) + '%</span></label><input type="range" min="50" max="200" step="5" data-role="taille-plat" value="' + (p.emojiTaille || 100) + '"></div>';

  base += '<div class="champ"><label>Luminosité <span id="plat-lum-valeur">' + (p.emojiLuminosite || 100) + '%</span></label><input type="range" min="0" max="200" step="5" data-role="lum-plat" value="' + (p.emojiLuminosite || 100) + '"></div>';

  base += '<div class="champ"><label>Saturation <span id="plat-sat-valeur">' + (p.emojiSaturation || 130) + '%</span></label><input type="range" min="0" max="200" step="5" data-role="sat-plat" value="' + (p.emojiSaturation || 130) + '"></div>';

  base += '<div class="champ"><label>Nombre de portions</label><div class="stepper-ligne">';
  base += '<button class="stepper-btn" data-action="plat-portions-delta" data-delta="-0.5">&minus;</button>';
  base += '<input type="number" inputmode="decimal" step="0.5" min="0.5" id="champ-plat-portions" data-role="plat-portions" value="' + p.portions + '">';
  base += '<button class="stepper-btn" data-action="plat-portions-delta" data-delta="0.5">+</button>';
  base += '</div></div>';
  html += sectionReglages('', base);

  html += '<div class="selecteur-groupe">Ingrédients</div>';
  html += '<div id="plat-liste-ingredients"></div>';
  html += '<button class="btn btn-contour btn-bloc" data-action="ajouter-ingredient-plat" style="margin:8px 0 14px;">+ Ajouter des ingrédients</button>';
  html += '<div id="apercu-plat-macros" class="plat-apercu donnee-num"></div>';

  if (estModif) {
    html += '<button class="btn btn-alerte btn-bloc" data-action="supprimer-plat" data-id="' + p.id + '">Supprimer ce plat</button>';
  }
  html += '<div class="modal-pied"><button class="btn btn-plein btn-bloc" data-action="enregistrer-plat" data-id="' + (p.id || '') + '">Enregistrer</button></div>';

  ouvrirModal(html, sens);
  rendreListeIngredientsPlat();
}

function supprimerPlat(id) {
  demanderConfirmation('Supprimer définitivement ce plat ?', function () {
    etat.plats = retirerParId(etat.plats, id);
    sauvegarderEtat();
    fermerModal();
    rendrePlats();
  }, function () {
    ouvrirFormulairePlat(id);
  });
}

function rendrePlats() {
  var conteneur = document.getElementById('liste-plats');
  if (!conteneur) { return; }
  if (etat.plats.length === 0) {
    conteneur.innerHTML = '<li class="etat-vide">Aucun plat pour l\'instant.</li>';
    return;
  }
  var platsTries = etat.plats.slice().sort(function (a, b) { return a.nom.localeCompare(b.nom); });
  var html = '';
  for (var i = 0; i < platsTries.length; i++) {
    var plat = platsTries[i];
    var macrosPortion = calculerMacrosPortionPlat(plat);
    html += '<li class="carte" data-action="editer-plat" data-id="' + plat.id + '">';
    
    var emojiPlat = plat.emoji || '🍲';
    var taillePlat = typeof plat.emojiTaille !== 'undefined' ? plat.emojiTaille : 100;
    var teintePlat = typeof plat.emojiTeinte !== 'undefined' ? plat.emojiTeinte : 0;
    var luminositePlat = typeof plat.emojiLuminosite !== 'undefined' ? plat.emojiLuminosite : 100;
    var saturationPlat = typeof plat.emojiSaturation !== 'undefined' ? plat.emojiSaturation : 130;

    html += '<div class="ligne"><strong>';
    html += '<span style="display:inline-flex;align-items:center;justify-content:center;transform:scale(' + (taillePlat / 100) + ');transform-origin:center;filter:hue-rotate(' + teintePlat + 'deg) brightness(' + (luminositePlat / 100) + ') saturate(' + (saturationPlat / 100) + ');">' + echapperHtml(emojiPlat) + '</span> ';
    html += echapperHtml(plat.nom);
    html += '</strong><span class="texte-att">' + plat.portions + ' portion(s)</span></div>';

    html += '<div class="texte-att donnee-num" style="margin-top:4px;">Par portion : ' + Math.round(macrosPortion.calories) + ' kcal · P ' + macrosPortion.proteines.toFixed(1) + 'g · G ' + macrosPortion.glucides.toFixed(1) + 'g · L ' + macrosPortion.lipides.toFixed(1) + 'g</div>';
    html += '</li>';
  }
  conteneur.innerHTML = html;
}

/* ---------- Modifier une entrée du journal ---------- */

var entreeJournalEnEdition = null;

function trouverEntreeJournal(id) {
  var liste = etat.journalAlimentaire[dateNutritionAffichee] || [];
  for (var i = 0; i < liste.length; i++) {
    if (liste[i].id === id) { return liste[i]; }
  }
  return null;
}

function ouvrirEditionEntreeJournal(id) {
  var entree = trouverEntreeJournal(id);
  if (!entree) { return; }
  entreeJournalEnEdition = id;
  var estPlat = (entree.type === 'plat');
  var item = estPlat ? trouverParId(etat.plats, entree.platId) : trouverParId(etat.aliments, entree.alimentId);
  var nom = item ? item.nom : (estPlat ? '(plat supprimé)' : '(aliment supprimé)');
  var valeur = estPlat ? entree.portions : entree.quantiteGrammes;

  var html = '<div class="modal-entete"><h2>Modifier</h2><button class="bouton-fermer" data-action="fermer-modal">&times;</button></div>';
  html += '<div class="journal-resume"><span class="journal-resume-nom">' + echapperHtml(nom) + '</span></div>';
  html += '<div class="champ champ-gros"><label>' + (estPlat ? 'Nombre de portions' : 'Quantité (grammes)') + '</label>';
  html += '<input type="number" inputmode="decimal" step="' + (estPlat ? '0.5' : '1') + '" min="0" id="champ-edition-valeur" data-role="edition-valeur" value="' + valeur + '"></div>';
  html += '<div class="journal-apercu donnee-num" id="edition-apercu"></div>';
  html += '<button class="btn btn-alerte btn-bloc" data-action="supprimer-entree-journal" data-id="' + id + '" style="margin-top:10px;">Supprimer cette ligne</button>';
  html += '<div class="modal-pied"><button class="btn btn-plein btn-bloc" data-action="enregistrer-entree-journal">Enregistrer</button></div>';
  ouvrirModal(html);
  majApercuEdition();
}

function majApercuEdition() {
  var zone = document.getElementById('edition-apercu');
  var entree = trouverEntreeJournal(entreeJournalEnEdition);
  if (!zone || !entree) { return; }
  var v = lireChampNombre('champ-edition-valeur');
  var m = null;
  if (entree.type === 'plat') {
    var plat = trouverParId(etat.plats, entree.platId);
    if (plat) {
      var mp = calculerMacrosPortionPlat(plat);
      m = { calories: mp.calories * v, proteines: mp.proteines * v, glucides: mp.glucides * v, lipides: mp.lipides * v };
    }
  } else {
    var al = trouverParId(etat.aliments, entree.alimentId);
    if (al) { m = macrosAliment(al, v); }
  }
  zone.innerHTML = m ? 'Total · ' + texteMacros(m) : '';
}

function enregistrerEditionJournal() {
  var entree = trouverEntreeJournal(entreeJournalEnEdition);
  if (!entree) { fermerModal(); return; }
  var v = lireChampNombre('champ-edition-valeur');
  if (!(v > 0)) { afficherToast('Choisis une valeur supérieure à zéro.'); return; }
  if (entree.type === 'plat') { entree.portions = v; } else { entree.quantiteGrammes = v; }
  sauvegarderEtat();
  fermerModal();
  rendreNutrition();
}

/* ============================================================
   REPAS DU JOURNAL, GALERIES, GLISSER-DÉPOSER
   ============================================================ */

var TYPES_REPAS = ['Petit déjeuner', 'Encas', 'Déjeuner', 'Goûter', 'Dîner'];
var ajoutsSession = { total: 0, parCle: {} };
var ICONES_CAT = {
  'Protéines végétales': '🌱', 'Céréales et féculents': '🌾', 'Fruits': '🍎', 'Légumes': '🍅',
  'Matières grasses': '🌰', 'Produits laitiers végétal': '🍼', 'Autre': '🍴'
};

function repasDuJour(dateISO) {
  if (!etat.repasJournal) { etat.repasJournal = {}; }
  if (!etat.repasJournal[dateISO]) { etat.repasJournal[dateISO] = []; }
  return etat.repasJournal[dateISO];
}

function repasTries(dateISO) {
  var liste = (etat.repasJournal && etat.repasJournal[dateISO]) || [];
  return liste.map(function (r, i) { return { r: r, i: i }; })
    .sort(function (a, b) { return (a.r.ordre - b.r.ordre) || (a.i - b.i); })
    .map(function (o) { return o.r; });
}

function trouverRepas(id) {
  if (!id) { return null; }
  return trouverParId((etat.repasJournal && etat.repasJournal[dateNutritionAffichee]) || [], id);
}

function ouvrirChoixRepas() {
  var html = '<div class="modal-entete"><h2>Ajouter un repas</h2><button class="bouton-fermer" data-action="fermer-modal">&times;</button></div>';
  html += '<p class="reglages-note" style="margin:-6px 2px 12px;">' + echapperHtml(formaterDateLisible(dateNutritionAffichee)) + '</p>';
  for (var i = 0; i < TYPES_REPAS.length; i++) {
    html += '<button class="selecteur-ligne" data-action="creer-repas" data-ordre="' + i + '"><span class="selecteur-ligne-textes"><span class="selecteur-ligne-nom">' + TYPES_REPAS[i] + '</span></span><span class="selecteur-fleche">&#8250;</span></button>';
  }
  html += '<div class="champ" style="margin-top:14px;"><label>Autre</label><input type="text" id="champ-repas-nom" placeholder="ex. Après l\'entraînement" autocomplete="off"></div>';
  html += '<div class="modal-pied"><button class="btn btn-plein btn-bloc" data-action="creer-repas" data-ordre="-1">Créer ce repas</button></div>';
  ouvrirModal(html);
}

function creerRepas(ordre) {
  var o = parseInt(ordre, 10), nom;
  if (o >= 0) { nom = TYPES_REPAS[o]; }
  else {
    var champ = document.getElementById('champ-repas-nom');
    nom = champ ? champ.value.trim() : '';
    if (!nom) { afficherToast('Écris un nom, ou choisis un repas ci-dessus.'); return; }
    o = 50;
  }
  var repas = { id: genererId(), nom: nom, ordre: o };
  repasDuJour(dateNutritionAffichee).push(repas);
  sauvegarderEtat();
  rendreNutrition();
  ouvrirFormulaireAjoutJournal(repas.id);
}

function supprimerRepas(id) {
  var date = dateNutritionAffichee;
  var nb = (etat.journalAlimentaire[date] || []).filter(function (e) { return e.repasId === id; }).length;
  var executer = function () {
    etat.repasJournal[date] = repasDuJour(date).filter(function (r) { return r.id !== id; });
    etat.journalAlimentaire[date] = (etat.journalAlimentaire[date] || []).filter(function (e) { return e.repasId !== id; });
    sauvegarderEtat();
    fermerModal();
    rendreNutrition();
  };
  if (nb === 0) { executer(); }
  else { demanderConfirmation('Supprimer ce repas et ses ' + nb + ' élément(s) ?', executer); }
}

function macrosEntreeJournal(entree) {
  if (entree.type === 'plat') {
    var plat = trouverParId(etat.plats, entree.platId);
    if (!plat) { return null; }
    var mp = calculerMacrosPortionPlat(plat);
    return { calories: mp.calories * entree.portions, proteines: mp.proteines * entree.portions };
  }
  var al = trouverParId(etat.aliments, entree.alimentId);
  return al ? macrosAliment(al, entree.quantiteGrammes) : null;
}

function htmlLigneJournal(entree) {
  var libelle, details;
  if (entree.type === 'plat') {
    var plat = trouverParId(etat.plats, entree.platId);
    libelle = plat ? plat.nom : '(plat supprimé)';
    details = entree.portions + ' portion(s)';
  } else {
    var aliment = trouverParId(etat.aliments, entree.alimentId);
    libelle = aliment ? aliment.nom : '(aliment supprimé)';
    details = entree.quantiteGrammes + ' g';
  }
  return '<li class="carte repas-ligne" data-action="editer-entree-journal" data-id="' + entree.id + '" style="cursor:pointer;">' +
    '<div class="ligne"><span><strong>' + echapperHtml(libelle) + '</strong> — ' + details + '</span>' +
    '<button class="serie-suppr" data-action="retirer-aliment-journal" data-id="' + entree.id + '">&times;</button></div></li>';
}

function htmlBlocRepas(repas, lignes) {
  var cal = 0, prot = 0, i, h = '';
  for (i = 0; i < lignes.length; i++) {
    var m = macrosEntreeJournal(lignes[i]);
    if (m) { cal += m.calories; prot += m.proteines; }
  }
  var id = repas ? repas.id : '';
  h += '<div class="repas-bloc"><div class="repas-entete"><div class="repas-titres"><span class="repas-nom titre-affichage">' + echapperHtml(repas ? repas.nom : 'Sans repas') + '</span>';
  if (lignes.length > 0) { h += '<span class="repas-total donnee-num">' + Math.round(cal) + ' kcal · P ' + arrondi1(prot) + ' g</span>'; }
  h += '</div>';
  if (repas) {
    h += '<button class="btn btn-plein btn-petit" data-action="ajouter-au-repas" data-id="' + id + '">+ Ajouter</button>';
    h += '<button class="hist-ligne-suppr" data-action="supprimer-repas" data-id="' + id + '" aria-label="Supprimer le repas">&times;</button>';
  }
  h += '</div><ul class="repas-liste" data-repas="' + id + '">';
  for (i = 0; i < lignes.length; i++) { h += htmlLigneJournal(lignes[i]); }
  h += '<li class="repas-vide"' + (lignes.length > 0 ? ' style="display:none;"' : '') + '>Maintiens un élément et glisse-le ici</li></ul></div>';
  return h;
}

/* Enregistre l'ordre et les repas tels qu'ils sont affichés après un glisser-déposer */
function enregistrerOrdreJournal() {
  var date = dateNutritionAffichee;
  var anciennes = etat.journalAlimentaire[date] || [];
  var parId = {}, deja = {}, nouvelles = [], i, l, k;
  for (i = 0; i < anciennes.length; i++) { parId[anciennes[i].id] = anciennes[i]; }
  var listes = document.querySelectorAll('#nutrition-liste-journal .repas-liste');
  for (l = 0; l < listes.length; l++) {
    var rid = listes[l].getAttribute('data-repas');
    var lignes = listes[l].querySelectorAll('.repas-ligne');
    for (k = 0; k < lignes.length; k++) {
      var e = parId[lignes[k].getAttribute('data-id')];
      if (!e || deja[e.id]) { continue; }
      if (rid) { e.repasId = rid; } else { delete e.repasId; }
      nouvelles.push(e);
      deja[e.id] = true;
    }
  }
  for (i = 0; i < anciennes.length; i++) { if (!deja[anciennes[i].id]) { nouvelles.push(anciennes[i]); } }
  etat.journalAlimentaire[date] = nouvelles;
  sauvegarderEtat();
  rendreNutrition();
}

/* ---------- Galeries ---------- */

function tuileGalerie(type, item) {
  var icone = item.emoji || (type === 'plat' ? '🍲' : '🍴');
  var teinte = item.emojiTeinte || 0;
  var taille = item.emojiTaille || 100;
  var luminosite = item.emojiLuminosite || 100;
  var saturation = item.emojiSaturation || 130;
  var n = ajoutsSession.parCle[type + '_' + item.id] || 0;

  return '<button type="button" class="galerie-tuile" data-gal-type="' + type + '" data-gal-id="' + item.id + '">' +
    '<span class="galerie-carre">' +
      '<span class="galerie-icone" style="display:inline-flex;align-items:center;justify-content:center;transform:scale(' + (taille / 100) + ');transform-origin:center;filter:hue-rotate(' + teinte + 'deg) saturate(' + (saturation / 100) + ') brightness(' + (luminosite / 100) + ');">' +
        echapperHtml(icone) +
      '</span>' +
      '<span class="galerie-nom">' + echapperHtml(item.nom) + '</span>' +
      '<i class="galerie-badge"' + (n ? '' : ' style="display:none;"') + '>×' + n + '</i>' +
    '</span></button>';
}

function htmlGalerie(type, liste) {
  var h = '<div class="galerie">';
  for (var i = 0; i < liste.length; i++) { h += tuileGalerie(type, liste[i]); }
  return h + '</div>';
}

function majBoutonTermineJournal() {
  var b = document.getElementById('journal-termine');
  if (!b) { return; }
  var n = ajoutsSession.total;
  b.innerHTML = n === 0 ? 'Terminé' : 'Terminé · ' + n + ' ajouté' + (n > 1 ? 's' : '');
}

function ajoutRapideGalerie(el) {
  var type = el.getAttribute('data-gal-type'), id = el.getAttribute('data-gal-id');
  if (selecteurAliment.mode === 'plat-ajout') {
    ajouterIngredientAuPlat(id, derniereQuantiteAliment(id) || 100);
  } else {
    var date = dateNutritionAffichee;
    if (!etat.journalAlimentaire[date]) { etat.journalAlimentaire[date] = []; }
    var entree;
    if (type === 'plat') { entree = { id: genererId(), type: 'plat', platId: id, portions: 1 }; }
    else { entree = { id: genererId(), type: 'aliment', alimentId: id, quantiteGrammes: quantiteParDefautAliment(id) }; }
    if (journalEnConstruction.repasId) { entree.repasId = journalEnConstruction.repasId; }
    etat.journalAlimentaire[date].push(entree);
    sauvegarderEtat();
    rendreNutrition();
  }

  var cle = type + '_' + id;
  ajoutsSession.parCle[cle] = (ajoutsSession.parCle[cle] || 0) + 1;
  ajoutsSession.total++;
  var badge = el.querySelector('.galerie-badge');
  if (badge) { badge.textContent = '×' + ajoutsSession.parCle[cle]; badge.style.display = ''; }
  el.classList.add('galerie-pop');
  window.setTimeout(function () { el.classList.remove('galerie-pop'); }, 350);
  if (selecteurAliment.mode === 'plat-ajout') { majBoutonTermineSelecteur(); } else { majBoutonTermineJournal(); }
  if (navigator.vibrate) { try { navigator.vibrate(10); } catch (e) {} }
}

/* Tap = ajout immédiat ; appui long = fenêtre de quantité */
(function () {
  var p = { el: null, minuteur: null, long: false, x: 0, y: 0, bouge: false };

  function tuileDepuis(el) { return (el && el.closest) ? el.closest('.galerie-tuile') : null; }
  function stop() { if (p.minuteur) { window.clearTimeout(p.minuteur); p.minuteur = null; } }

  function debut(el, x, y) {
    stop();
    p.el = el; p.long = false; p.bouge = false; p.x = x; p.y = y;
    p.minuteur = window.setTimeout(function () {
      p.minuteur = null;
      p.long = true;
      if (navigator.vibrate) { try { navigator.vibrate(15); } catch (e) {} }
      var type = p.el.getAttribute('data-gal-type'), id = p.el.getAttribute('data-gal-id');
      if (type === 'plat') { choisirPlatJournal(id); } else { choisirAlimentSelecteur(id); }
    }, 450);
  }
  function bouge(x, y) {
    if (!p.el || p.bouge) { return; }
    if (Math.abs(x - p.x) > 10 || Math.abs(y - p.y) > 10) { p.bouge = true; stop(); }
  }
  function fin(e) {
    if (!p.el) { return; }
    var el = p.el, estLong = p.long, aBouge = p.bouge;
    stop();
    p.el = null;
    if (estLong || aBouge) { return; }
    if (e && e.type === 'touchend' && e.cancelable) { e.preventDefault(); }
    ajoutRapideGalerie(el);
  }
  function annuler() { stop(); p.el = null; }

  document.addEventListener('touchstart', function (e) {
    var el = tuileDepuis(e.target);
    if (el && e.touches.length === 1) { debut(el, e.touches[0].clientX, e.touches[0].clientY); }
  }, false);
  document.addEventListener('touchmove', function (e) { if (p.el) { bouge(e.touches[0].clientX, e.touches[0].clientY); } }, false);
  document.addEventListener('touchend', fin, false);
  document.addEventListener('touchcancel', annuler, false);
  document.addEventListener('mousedown', function (e) {
    if (e.button) { return; }
    var el = tuileDepuis(e.target);
    if (el) { debut(el, e.clientX, e.clientY); }
  }, false);
  document.addEventListener('mousemove', function (e) { if (p.el) { bouge(e.clientX, e.clientY); } }, false);
  document.addEventListener('mouseup', fin, false);
})();

/* ---------- Glisser-déposer des lignes du journal (appui long, puis on glisse) ---------- */
(function () {
  var cand = null, minuteur = null, drag = null, auto = null, bloqueJusqua = 0, pos = { x: 0, y: 0 };

  function racine() { return document.getElementById('nutrition-liste-journal'); }

  function ligneDepuis(el) {
    if (!el || !el.closest || el.closest('.serie-suppr')) { return null; }
    var l = el.closest('.repas-ligne');
    var r = racine();
    return (l && r && r.contains(l) && !l.classList.contains('repas-trou')) ? l : null;
  }

  function majVides() {
    var listes = racine().querySelectorAll('.repas-liste');
    for (var i = 0; i < listes.length; i++) {
      var n = 0, f = listes[i].children;
      for (var k = 0; k < f.length; k++) {
        if (f[k].classList.contains('repas-ligne') && f[k] !== drag.ligne) { n++; }
      }
      var vide = listes[i].querySelector('.repas-vide');
      if (vide) { vide.style.display = n ? 'none' : ''; }
    }
  }

  /* déplace la place vide (pointillés) à l'endroit survolé : les autres lignes s'écartent */
  function placer(x, y) {
    var sous = document.elementFromPoint(x, y);
    var bloc = (sous && sous.closest) ? sous.closest('.repas-bloc') : null;
    if (!bloc || !racine().contains(bloc)) { return; }
    var liste = bloc.querySelector('.repas-liste');
    var lignes = liste.querySelectorAll('.repas-ligne:not(.repas-trou)');
    var ref = null;
    for (var i = 0; i < lignes.length; i++) {
      if (lignes[i] === drag.ligne) { continue; }
      var r = lignes[i].getBoundingClientRect();
      if (y < r.top + r.height / 2) { ref = lignes[i]; break; }
    }
    var cible = ref || liste.querySelector('.repas-vide');
    if (drag.trou.parentNode === liste && drag.trou.nextSibling === cible) { return; }
    liste.insertBefore(drag.trou, cible);
    majVides();
  }

  function defiler() {
    if (!drag) { return; }
    var dy = 0;
    if (pos.y < 110) { dy = -14; } else if (pos.y > window.innerHeight - 130) { dy = 14; }
    if (dy) { window.scrollBy(0, dy); placer(pos.x, pos.y); }
  }

  function annulerCand() {
    if (minuteur) { window.clearTimeout(minuteur); minuteur = null; }
    cand = null;
  }

  function demarrer() {
    minuteur = null;
    if (!cand) { return; }
    var l = cand.ligne, r = l.getBoundingClientRect();
    var clone = l.cloneNode(true);
    clone.removeAttribute('data-action');
    clone.removeAttribute('data-id');
    clone.className += ' repas-clone';
    clone.style.width = r.width + 'px';
    clone.style.left = r.left + 'px';
    clone.style.top = r.top + 'px';
    document.body.appendChild(clone);
    var trou = document.createElement('li');
    trou.className = 'repas-ligne repas-trou';
    trou.style.height = r.height + 'px';
    l.parentNode.insertBefore(trou, l);
    l.style.display = 'none';   /* on la garde dans la page : le doigt reste « attaché » à elle */
    drag = { ligne: l, clone: clone, trou: trou, dx: cand.x - r.left, dy: cand.y - r.top };
    pos = { x: cand.x, y: cand.y };
    cand = null;
    majVides();
    if (navigator.vibrate) { try { navigator.vibrate(15); } catch (e) {} }
    auto = window.setInterval(defiler, 30);
  }

  function debut(l, x, y) {
    annulerCand();
    cand = { ligne: l, x: x, y: y };
    minuteur = window.setTimeout(demarrer, 450);
  }

  function bouger(x, y) {
    if (drag) {
      pos = { x: x, y: y };
      drag.clone.style.left = (x - drag.dx) + 'px';
      drag.clone.style.top = (y - drag.dy) + 'px';
      placer(x, y);
      return true;
    }
    if (cand && (Math.abs(x - cand.x) > 10 || Math.abs(y - cand.y) > 10)) { annulerCand(); }
    return false;
  }

  function terminer() {
    annulerCand();
    if (!drag) { return false; }
    var d = drag;
    drag = null;
    window.clearInterval(auto);
    auto = null;
    d.trou.parentNode.insertBefore(d.ligne, d.trou);
    d.trou.parentNode.removeChild(d.trou);
    d.ligne.style.display = '';
    if (d.clone.parentNode) { d.clone.parentNode.removeChild(d.clone); }
    bloqueJusqua = Date.now() + 600;
    enregistrerOrdreJournal();
    return true;
  }

  document.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) { return; }
    var l = ligneDepuis(e.target);
    if (l) { debut(l, e.touches[0].clientX, e.touches[0].clientY); }
  }, false);
  document.addEventListener('touchmove', function (e) {
    if (e.touches.length === 0) { return; }
    if (bouger(e.touches[0].clientX, e.touches[0].clientY) && e.cancelable) { e.preventDefault(); }
  }, { passive: false });
  document.addEventListener('touchend', function (e) {
    if (terminer() && e.cancelable) { e.preventDefault(); }
  }, false);
  document.addEventListener('touchcancel', terminer, false);
  document.addEventListener('mousedown', function (e) {
    if (e.button) { return; }
    var l = ligneDepuis(e.target);
    if (l) { debut(l, e.clientX, e.clientY); }
  }, false);
  document.addEventListener('mousemove', function (e) { bouger(e.clientX, e.clientY); }, false);
  document.addEventListener('mouseup', terminer, false);
  /* évite que le clic qui suit un glisser-déposer ouvre la fenêtre de modification */
  document.addEventListener('click', function (e) {
    if (Date.now() < bloqueJusqua) { e.stopPropagation(); e.preventDefault(); }
  }, true);
})();

/* ============================================================
   EAU : jauge quotidienne + ajout rapide
   ============================================================ */

function litresTexte(ml) {
  return String(Math.round(ml / 10) / 100).replace('.', ',');
}

function eauDuJour(dateISO) {
  return (etat.eauJournal && etat.eauJournal[dateISO]) || 0;
}

function rendreEau() {
  var zone = document.getElementById('nutrition-zone-eau');
  if (!zone) { return; }
  var objectif = etat.profil.objectifEau || 2000;
  var bu = eauDuJour(dateNutritionAffichee);
  var html = '<div class="macro-ligne" style="margin-bottom:12px;">';
  html += '<div class="ligne"><span>💧 Eau</span><span class="donnee-num">' + litresTexte(bu) + ' / ' + litresTexte(objectif) + ' L</span></div>';
  html += '<div class="macro-barre-fond"><div class="macro-barre-remplie macro-barre-eau" style="width:' + barreProgressionMacro(bu, objectif) + '%;"></div></div></div>';
  html += '<div class="eau-boutons">';
  html += '<button class="btn btn-plein eau-gros" data-action="eau-ajouter" data-ml="250">+ 250 ml</button>';
  html += '<button class="btn btn-contour eau-petit" data-action="eau-ajouter" data-ml="500">+ 500</button>';
  html += '<button class="btn btn-contour eau-petit" data-action="eau-ajouter" data-ml="-250" aria-label="Retirer 250 ml">&minus;</button>';
  html += '<button class="btn btn-contour eau-petit" data-action="eau-autre" aria-label="Autre quantité">&hellip;</button>';
  html += '</div>';
  zone.innerHTML = html;
}

function ajouterEau(ml) {
  if (!etat.eauJournal) { etat.eauJournal = {}; }
  var v = (etat.eauJournal[dateNutritionAffichee] || 0) + ml;
  if (v < 0) { v = 0; }
  etat.eauJournal[dateNutritionAffichee] = v;
  sauvegarderEtat();
  rendreEau();
  if (ml > 0 && navigator.vibrate) { try { navigator.vibrate(10); } catch (e) {} }
}

function ouvrirEauAutre() {
  var html = '<div class="modal-entete"><h2>Ajouter de l\'eau</h2><button class="bouton-fermer" data-action="fermer-modal">&times;</button></div>';
  html += '<div class="champ champ-gros"><label>Quantité (ml)</label><input type="number" inputmode="numeric" step="10" min="0" id="champ-eau-ml" value="330"></div>';
  html += '<button class="btn btn-plein btn-bloc" data-action="eau-autre-valider">Ajouter</button>';
  ouvrirModal(html);
}

function validerEauAutre() {
  var champ = document.getElementById('champ-eau-ml');
  var ml = champ ? parseFloat(champ.value) : 0;
  if (!(ml > 0)) { afficherToast('Saisis une quantité supérieure à zéro.'); return; }
  fermerModal();
  ajouterEau(ml);
}