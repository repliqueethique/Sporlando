/* ============================================================
   MODULE TIPS QUOTIDIENS SOURCÉS (VÉGANE, SCIENTIFIQUE)
   ============================================================ */

var TIPS_QUOTIDIENS = [
  {
    id: 'tip-01',
    numero: 1,
    domaine: 'Sommeil & Récupération',
    titre: 'Régularité du sommeil et synthèse protéique',
    texte: 'La privation de sommeil aiguë réduit la synthèse protéique musculaire et oriente vers un profil plus catabolique. Maintenir des horaires réguliers de coucher et de réveil favorise la stabilité de l’architecture du sommeil et la récupération globale.',
    sourceLabel: 'Lamon et al., 2021 — Physiological Reports (DOI)',
    sourceUrl: 'https://doi.org/10.14814/phy2.14660'
  },
  {
    id: 'tip-02',
    numero: 2,
    domaine: 'Hypertrophie',
    titre: 'Proximité de l’échec plutôt qu’une plage de charge rigide',
    texte: 'Des charges variées (du léger au lourd, menées près de l’échec volitionnel, environ 0 à 3 répétitions en réserve) peuvent stimuler une hypertrophie musculaire comparable, à condition que l’effort soit réel et l’adaptation articulaire/technique respectée.',
    sourceLabel: 'Morton et al., 2016 — Journal of Applied Physiology (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/27330038/'
  },
  {
    id: 'tip-03',
    numero: 3,
    domaine: 'Efficacité & Force',
    titre: 'Temps de repos suffisants entre séries',
    texte: 'Accorder environ 2 à 3 minutes de repos sur les mouvements sollicitant de grands groupes musculaires permet une meilleure resynthèse de la phosphocréatine et maintient davantage le volume de travail efficace qu’un repos très court.',
    sourceLabel: 'Schoenfeld et al., 2016 — Sports Medicine (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/26605807/'
  },
  {
    id: 'tip-04',
    numero: 4,
    domaine: 'Nutrition végétale',
    titre: 'Protéines végétales et seuil de leucine',
    texte: 'Les sources végétales (soja, tofu, tempeh, légumineuses, céréales, graines) couvrent très bien les besoins en acides aminés lorsqu’elles sont suffisamment abondantes et variées. Veiller à un apport suffisant en leucine par prise aide à déclencher efficacement la synthèse protéique.',
    sourceLabel: 'Gorissen et al., 2018 — Amino Acids (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/29799016/'
  },
  {
    id: 'tip-05',
    numero: 5,
    domaine: 'Prise de masse',
    titre: 'Le total protéique journalier comme repère principal',
    texte: 'Pour le maintien ou le gain de masse maigre chez les personnes pratiquant la musculation, l’apport protéique quotidien total (souvent visé autour de 1,6 à 2,2 g/kg/jour selon le contexte) et sa répartition régulière priment sur le timing étroit.',
    sourceLabel: 'Morton et al., 2018 — British Journal of Sports Medicine (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/28698222/'
  },
  {
    id: 'tip-06',
    numero: 6,
    domaine: 'Supplémentation',
    titre: 'Créatine monohydrate : intérêt marqué en alimentation végétale',
    texte: 'La créatine monohydrate (d’origine non animale) augmente les réserves musculaires de phosphocréatine et soutient la performance sur les efforts intenses répétés. Les personnes véganes partent souvent avec des stocks initiaux plus bas, rendant la supplémentation particulièrement pertinente.',
    sourceLabel: 'Kreider et al., 2017 — JISSN (BioMed Central)',
    sourceUrl: 'https://jissn.biomedcentral.com/articles/10.1186/s12970-017-0173-z'
  },
  {
    id: 'tip-07',
    numero: 7,
    domaine: 'Énergie & Nutrition',
    titre: 'Glycogène et capacité à soutenir l’effort',
    texte: 'Les glucides issus d’aliments végétaux (céréales complètes, avoine, légumineuses, fruits, tubercules) alimentent les réserves de glycogène musculaire et hépatique, essentielles pour maintenir l’intensité et la qualité du mouvement.',
    sourceLabel: 'Burke et al., 2011 — Journal of Sports Sciences (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/21475137/'
  },
  {
    id: 'tip-08',
    numero: 8,
    domaine: 'Prévention blessures',
    titre: 'Progression graduelle et adaptation des tendons',
    texte: 'Les tendons s’adaptent plus lentement que les muscles aux hausses de charge ou de volume. Augmenter progressivement les contraintes mécaniques réduit le risque de surcharge tendineuse.',
    sourceLabel: 'Bohm et al., 2015 — Sports Medicine (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/25182256/'
  },
  {
    id: 'tip-09',
    numero: 9,
    domaine: 'Préparation séance',
    titre: 'Échauffement progressif et conduction neuromusculaire',
    texte: 'Un échauffement gradué augmente la température tissulaire, la vélocité de conduction nerveuse et la cinétique de l’oxygène, préparant les articulations et la coordination sans épuiser la séance.',
    sourceLabel: 'Bishop, 2003 — Sports Medicine (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/12744600/'
  },
  {
    id: 'tip-10',
    numero: 10,
    domaine: 'Mobilité & Force',
    titre: 'Étirements statiques longs juste avant l’effort maximal',
    texte: 'De longs étirements statiques immédiatement avant une tâche de force maximale ou de puissance peuvent réduire temporairement la performance ; préférer la mobilité active en préparation et garder les étirements statiques à d’autres moments.',
    sourceLabel: 'Simic et al., 2013 — Scandinavian Journal of Medicine & Science in Sports (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/22316148/'
  },
  {
    id: 'tip-11',
    numero: 11,
    domaine: 'Neurosciences & Récupération',
    titre: 'Variabilité de la fréquence cardiaque (VFC) et fatigue autonome',
    texte: 'La VFC renseigne sur l’activité autonome et la récupération. Observer ses tendances sur plusieurs jours — plutôt qu’une valeur isolée — aide à ajuster l’intensité quand la fatigue s’accumule.',
    sourceLabel: 'Plews et al., 2013 — International Journal of Sports Physiology and Performance (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/23876192/'
  },
  {
    id: 'tip-12',
    numero: 12,
    domaine: 'Autorégulation',
    titre: 'Charge externe et charge interne perçue',
    texte: 'Le stress psychologique, un sommeil court ou une fatigue latente modifient la charge interne ressentie pour une même charge externe. Ajuster les répétitions ou charges selon l’état réel du jour protège la progression sur la durée.',
    sourceLabel: 'Impellizzeri et al., 2019 — Frontiers in Physiology (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/31332730/'
  },
  {
    id: 'tip-13',
    numero: 13,
    domaine: 'Planification',
    titre: 'L’intérêt des semaines de décharge (deload)',
    texte: 'Réduire ponctuellement le volume ou l’intensité permet de dissiper la fatigue neuromusculaire et articulaire accumulée, favorisant la récupération et la poursuite des progrès.',
    sourceLabel: 'Bell et al., 2023 — Sports Medicine (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/37163078/'
  },
  {
    id: 'tip-14',
    numero: 14,
    domaine: 'Psychologie & Motricité',
    titre: 'Focus attentionnel externe vs contrôle interne excessif',
    texte: 'Orienter l’attention vers l’effet du mouvement ou la trajectoire de la charge (focus externe) favorise souvent l’automatisation et l’efficacité du geste par rapport à une surveillance constante de chaque muscle.',
    sourceLabel: 'Wulf, 2013 — International Review of Sport and Exercise Psychology (DOI)',
    sourceUrl: 'https://doi.org/10.1080/1750984X.2012.723728'
  },
  {
    id: 'tip-15',
    numero: 15,
    domaine: 'Hydratation',
    titre: 'Déshydratation, thermorégulation et perception de l’effort',
    texte: 'Perdre plus d’environ 2 % de sa masse corporelle en eau peut nuire à l’endurance, à la régulation thermique et augmenter la pénibilité perçue. Boire régulièrement selon la soif et la sudation reste un réflexe de base.',
    sourceLabel: 'Sawka et al., 2007 — Medicine & Science in Sports & Exercise (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/17277604/'
  },
  {
    id: 'tip-16',
    numero: 16,
    domaine: 'Hydratation & Électrolytes',
    titre: 'Le rôle du sodium lors des sudations importantes',
    texte: 'La sueur contient principalement de l’eau et du sodium. Lors de séances longues ou chaudes avec forte sudation, l’apport hydrique et sodique contribue au maintien du volume plasmatique et à la réhydratation.',
    sourceLabel: 'Shirreffs & Sawka, 2011 — Journal of Sports Sciences (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/22150427/'
  },
  {
    id: 'tip-17',
    numero: 17,
    domaine: 'Nutrition végétale',
    titre: 'Optimiser l’absorption du fer végétal avec la vitamine C',
    texte: 'Le fer non héminique des végétaux (légumineuses, tofu, graines, céréales complètes) voit son absorption augmentée en présence de vitamine C lors du repas, tandis que le thé ou café pris au même moment peut la réduire.',
    sourceLabel: 'Hurrell & Egli, 2010 — American Journal of Clinical Nutrition (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/20410097/'
  },
  {
    id: 'tip-18',
    numero: 18,
    domaine: 'Santé & Biologie',
    titre: 'Vitamine B12 : pilier neurologique et hématologique',
    texte: 'La vitamine B12 est indispensable au fonctionnement du système nerveux et à l’érythropoïèse. En alimentation végane, un apport régulier par complémentation ou aliments enrichis est indispensable pour prévenir toute carence.',
    sourceLabel: 'Allen, 2009 — American Journal of Clinical Nutrition (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/19116323/'
  },
  {
    id: 'tip-19',
    numero: 19,
    domaine: 'Nutrition végétale',
    titre: 'EPA et DHA via les microalgues',
    texte: 'Les huiles de microalgues apportent directement l’EPA et le DHA sans dépendre de produits animaux ni de la pêche, soutenant les fonctions cellulaires et la régulation inflammatoire.',
    sourceLabel: 'Arterburn et al., 2008 — Journal of the American Dietetic Association (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/18505804/'
  },
  {
    id: 'tip-20',
    numero: 20,
    domaine: 'Adaptation cellulaire',
    titre: 'Prudence avec les antioxydants isolés à très haute dose',
    texte: 'Des suppléments antioxydants très dosés autour des séances peuvent interférer avec certains signaux redox utiles à l’adaptation musculaire et mitochondriale. L’alimentation végétale riche en micronutriments reste la base.',
    sourceLabel: 'Paulsen et al., 2014 — Journal of Physiology (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/24798551/'
  },
  {
    id: 'tip-21',
    numero: 21,
    domaine: 'Sommeil & Circadien',
    titre: 'Lumière matinale et synchronisation circadienne',
    texte: 'S’exposer à la lumière extérieure dès le matin renforce le rythme veille-sommeil et aide la sécrétion nocturne de mélatonine à se caler plus naturellement le soir.',
    sourceLabel: 'Duffy & Czeisler, 2009 — Sleep Medicine Clinics (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/19403706/'
  },
  {
    id: 'tip-22',
    numero: 22,
    domaine: 'Sommeil & Thermorégulation',
    titre: 'Baisse de température corporelle et qualité du sommeil',
    texte: 'La diminution de la température centrale accompagne l’endormissement et le maintien du sommeil. Un environnement tempéré et un sas de décompression avant le coucher soutiennent ce processus.',
    sourceLabel: 'Harding et al., 2019 — Nature and Science of Sleep (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/31480775/'
  },
  {
    id: 'tip-23',
    numero: 23,
    domaine: 'Technique & Hypertrophie',
    titre: 'Amplitude de mouvement et travail en étirement',
    texte: 'Travailler sur une amplitude complète ou en étirement marqué favorise souvent de meilleurs gains d’hypertrophie qu’une amplitude réduite, sous réserve d’un contrôle technique et d’une charge adaptés.',
    sourceLabel: 'Bloomquist et al., 2013 — European Journal of Applied Physiology (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/23629583/'
  },
  {
    id: 'tip-24',
    numero: 24,
    domaine: 'Neurosciences & Rééducation',
    titre: 'L’effet d’éducation croisée (cross-education)',
    texte: 'Entraîner un membre peut induire un gain de force modéré dans le membre opposé via des adaptations nerveuses centrales. Une piste concrète pour préserver la force lors d’une blessure unilatérale.',
    sourceLabel: 'Manca et al., 2017 — European Journal of Applied Physiology (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/28218020/'
  },
  {
    id: 'tip-25',
    numero: 25,
    domaine: 'Sociologie & Régularité',
    titre: 'L’environnement et les conditions matérielles avant la volonté',
    texte: 'La régularité sportive dépend fortement de facteurs concrets : proximité du lieu d’entraînement, temps disponible, organisation, coût et soutien collectif. Réduire les frictions logistiques est souvent plus efficace que compter sur l’élan seul.',
    sourceLabel: 'Bauman et al., 2012 — The Lancet (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/22818936/'
  },
  {
    id: 'tip-26',
    numero: 26,
    domaine: 'Psychologie comportementale',
    titre: 'Plans d’action « Si… alors… » pour les jours chargés',
    texte: 'Définir à l’avance des règles simples du type « Si j’ai peu de temps, alors je fais une séance courte ciblée » aide à transformer l’intention en action sans avoir à renégocier chaque décision.',
    sourceLabel: 'Gollwitzer & Sheeran, 2006 — Advances in Experimental Social Psychology (DOI)',
    sourceUrl: 'https://doi.org/10.1016/S0065-2601(06)38002-1'
  },
  {
    id: 'tip-27',
    numero: 27,
    domaine: 'Fatigue mentale & Coordination',
    titre: 'La fatigue cognitive pèse aussi sur l’effort physique',
    texte: 'Une forte charge mentale préalable peut accroître la perception d’effort et altérer la régulation motrice. S’accorder de courtes pauses de récupération cognitive améliore la disponibilité attentionnelle.',
    sourceLabel: 'Marcora et al., 2009 — Journal of Applied Physiology (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/18948527/'
  },
  {
    id: 'tip-28',
    numero: 28,
    domaine: 'Équilibre & Prévention',
    titre: 'Varier les angles et plans de mouvement',
    texte: 'Alterner des exercices complémentaires et des variantes de prise ou d’appui répartit mieux les contraintes mécaniques sur les structures articulaires qu’un schéma répétitif unique.',
    sourceLabel: 'Fonseca et al., 2012 — European Journal of Applied Physiology (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/22160191/'
  },
  {
    id: 'tip-29',
    numero: 29,
    domaine: 'Sommeil & Vigilance',
    titre: 'Éviter la dette de sommeil chronique sur la semaine',
    texte: 'Accumuler de courtes nuits en semaine crée une dette de sommeil que deux grasse matinées ne compensent que partiellement sur le plan cognitif et métabolique.',
    sourceLabel: 'Belenky et al., 2003 — Journal of Sleep Research (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/12603781/'
  },
  {
    id: 'tip-30',
    numero: 30,
    domaine: 'Constance & Long terme',
    titre: 'La constance prime sur la perfection ponctuelle',
    texte: 'Une séance moyenne réalisée régulièrement contribue davantage aux adaptations physiologiques et à la pérennité de la pratique qu’une séance isolée parfaite suivie d’un abandon.',
    sourceLabel: 'Garber et al., 2011 — ACSM Position Stand (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/21694556/'
  },
  {
    id: 'tip-31',
    numero: 31,
    domaine: 'Tendons & Douleur',
    titre: 'Isométriques : un effet antalgique sur le tendon rotulien',
    texte: 'Chez des sportifs atteints de tendinopathie rotulienne, une série de contractions isométriques maintenues (5 × 45 s à environ 70 % de l’effort maximal) a réduit la douleur à l’effort juste après la séance. Une piste utile pour préparer un genou sensible, tant que l’effort reste sous un seuil de douleur supportable.',
    sourceLabel: 'Rio et al., 2015 — British Journal of Sports Medicine (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/25979840/'
  },
  {
    id: 'tip-32',
    numero: 32,
    domaine: 'Tendons & Douleur',
    titre: 'Continuer à charger le tendon, avec la douleur comme guide',
    texte: 'Dans un essai randomisé sur la tendinopathie d’Achille, des patients ont pu continuer des activités sollicitant le tendon (course, sauts) en suivant un modèle de suivi de la douleur, sans effet négatif par rapport à l’arrêt. Principe : douleur modérée pendant l’effort, retour à la normale le lendemain ; sinon, on réduit la charge plutôt que de tout arrêter.',
    sourceLabel: 'Silbernagel et al., 2007 — American Journal of Sports Medicine (DOI)',
    sourceUrl: 'https://doi.org/10.1177/0363546506298279'
  },
  {
    id: 'tip-33',
    numero: 33,
    domaine: 'Volume & Hypertrophie',
    titre: 'Relation dose-réponse du volume hebdomadaire',
    texte: 'Les revues systématiques montrent une relation dose-réponse graduée entre le volume d’entraînement en résistance et l’hypertrophie musculaire, tout en rappelant que l’efficacité dépend de la capacité de récupération réelle.',
    sourceLabel: 'Schoenfeld et al., 2017 — Journal of Sports Sciences (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/27433992/'
  },
  {
    id: 'tip-34',
    numero: 34,
    domaine: 'Fréquence d’entraînement',
    titre: 'Fréquence par groupe musculaire et répartition du volume',
    texte: 'À volume hebdomadaire équivalent, répartir le travail d’un groupe musculaire sur plusieurs séances (souvent 2 fois par semaine ou plus) aide à maintenir la qualité technique et la stimulation répétée.',
    sourceLabel: 'Schoenfeld et al., 2016 — Sports Medicine (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/27102172/'
  },
  {
    id: 'tip-35',
    numero: 35,
    domaine: 'Familiarité motrice',
    titre: 'Stabiliser les mouvements clés pour progresser',
    texte: 'La familiarité avec un exercice pèse lourd dans les adaptations de force. Garder un socle de mouvements stables avant d’empiler des variations complexes limite les pertes de coordination.',
    sourceLabel: 'Front Physiol., 2022 — Equal-Volume Strength Training (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/35069251/'
  },
  {
    id: 'tip-36',
    numero: 36,
    domaine: 'Déficit énergétique',
    titre: 'Déficit calorique modéré pour préserver la masse maigre',
    texte: 'Un déficit énergétique marqué et prolongé freine les gains de masse maigre liés à la musculation. En période de sèche, conserver l’entraînement de résistance et éviter les déficits trop agressifs protège mieux le muscle.',
    sourceLabel: 'Murphy & Koehler, 2022 — Scand J Med Sci Sports (Ovid)',
    sourceUrl: 'https://www.ovid.com/journals/sjmss/fulltext/10.1111/sms.14075~energy-deficiency-impairs-resistance-training-gains-in-lean'
  },
  {
    id: 'tip-37',
    numero: 37,
    domaine: 'Récupération & Froid',
    titre: 'Immersion froide : attention au timing en hypertrophie',
    texte: 'L’immersion en eau froide juste après une séance de musculation peut atténuer certains signaux d’adaptation cellulaire et de remodelage musculaire. Réservez-la plutôt aux périodes de récupération aiguë ou de compétition.',
    sourceLabel: 'Peake et al., 2017 — Journal of Physiology (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/27704555/'
  },
  {
    id: 'tip-38',
    numero: 38,
    domaine: 'Mobilité & Étirements',
    titre: 'Étirements statiques longs : éviter juste avant la puissance',
    texte: 'Maintenir des étirements statiques prolongés juste avant un effort de force maximale ou de puissance peut réduire temporairement la production de force. Privilégiez la mobilité dynamique avant de charger.',
    sourceLabel: 'Behm et al., 2016 — Appl Physiol Nutr Metab (NRC)',
    sourceUrl: 'https://cdnsciencepub.com/doi/10.1139/apnm-2015-0235'
  },
  {
    id: 'tip-39',
    numero: 39,
    domaine: 'Tendons & Articulations',
    titre: 'Le continuum d’adaptation des tendons',
    texte: 'Un tendon réagit à la charge mécanique par des adaptations matricielles et cellulaires progressives. La douleur tendineuse ne correspond pas toujours à une rupture : le dosage de la contrainte reste central.',
    sourceLabel: 'Cook & Purdam, 2016 — PMC Review',
    sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5118437/'
  },
  {
    id: 'tip-40',
    numero: 40,
    domaine: 'Tendons & Biologie',
    titre: 'Au-delà de la simple réponse inflammatoire du tendon',
    texte: 'Les adaptations tendineuses dépassent le cadre d’une inflammation aiguë classique. Des charges contrôlées et régulières orientent mieux le remodelage du collagène qu’un repos complet prolongé.',
    sourceLabel: 'Docking et al., 2019 — PubMed',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/31475937/'
  },
  {
    id: 'tip-41',
    numero: 41,
    domaine: 'Nutrition sportive',
    titre: 'Besoins protéiques et cadre énergétique global',
    texte: 'Les repères de protéines pour sportifs s’évaluent toujours avec l’apport énergétique total et l’origine des aliments. Des associations végétales complètes (légumineuses, céréales, soja, oléagineux) soutiennent la réparation tissulaire.',
    sourceLabel: 'Phillips & Van Loon, 2011 — J Sports Sci (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/17213878/'
  },
  {
    id: 'tip-42',
    numero: 42,
    domaine: 'Supplémentation & Preuves',
    titre: 'Évaluer les compléments selon leur niveau de preuve',
    texte: 'Peu de compléments ont un effet robuste sur la performance. En contexte végan, priorisez d’abord la base (énergie, protéines, B12, fer, iode, vitamine D si besoin) avant les aides ergogéniques ciblées.',
    sourceLabel: 'Kerksick et al., 2018 — JISSN (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/30068354/'
  },
  {
    id: 'tip-43',
    numero: 43,
    domaine: 'Volume & Sécurité',
    titre: 'Plages de séries hebdomadaires et signaux de fatigue',
    texte: 'Monter au-delà de 12 à 20 séries hebdomadaires par groupe musculaire n’apporte pas toujours un gain proportionnel. Si vos performances chutent sur 2 séances d’affilée, le volume dépasse votre récupération du moment.',
    sourceLabel: 'PMC Systematic Review, 2022 — Resistance Training Volume',
    sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8884877/'
  },
  {
    id: 'tip-44',
    numero: 44,
    domaine: 'Déficit & Performance',
    titre: 'Maintenir la force en période de sèche',
    texte: 'Même lorsque la prise de masse maigre est ralentie par un déficit calorique, la force peut se maintenir si l’intensité des charges reste élevée et que le volume inutile est taillé.',
    sourceLabel: 'Murphy & Koehler, 2022 — Scand J Med Sci Sports',
    sourceUrl: 'https://www.ovid.com/journals/sjmss/fulltext/10.1111/sms.14075~energy-deficiency-impairs-resistance-training-gains-in-lean'
  },
  {
    id: 'tip-45',
    numero: 45,
    domaine: 'Mobilité & Amplitude',
    titre: 'Gain aigu d’amplitude : régularité plutôt que douleur',
    texte: 'Une séance d’étirements produit surtout un gain aigu modeste d’amplitude articulaire. C’est la répétition dans la semaine (et non l’intensité douloureuse) qui construit la souplesse durable.',
    sourceLabel: 'PMC Meta-Analysis, 2023 — Acute Effects of Stretching',
    sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10645614/'
  },
  {
    id: 'tip-46',
    numero: 46,
    domaine: 'Horaires & Chronobiologie',
    titre: 'Adapter l’intensité à votre pic circadien',
    texte: 'La force maximale, la température corporelle et la coordination sont souvent plus élevées en fin d’après-midi ou début de soirée. Si vous vous entraînez le matin, allongez l’échauffement progressif.',
    sourceLabel: 'Teo et al., 2011 — Chronobiology & Exercise Performance',
    sourceUrl: ''
  },
  {
    id: 'tip-47',
    numero: 47,
    domaine: 'Horaires & Sommeil',
    titre: 'Séances tardives : surveiller la latence d’endormissement',
    texte: 'Une séance très intense tard le soir peut retarder l’endormissement chez les personnes sensibles. Si vous n’avez pas d’autre créneau, terminez par 5 à 10 minutes de respiration lente et lumière tamisée.',
    sourceLabel: 'Stutz et al., 2019 — Sleep Medicine Reviews',
    sourceUrl: ''
  },
  {
    id: 'tip-48',
    numero: 48,
    domaine: 'Sommeil & Architecture',
    titre: 'Caféine et qualité du sommeil profond',
    texte: 'La demi-vie de la caféine varie fortement d’une personne à l’autre. Même si vous vous endormez facilement, une prise tardive peut réduire le sommeil lent profond et la récupération perçue.',
    sourceLabel: 'Drake et al., 2013 — Journal of Clinical Sleep Medicine',
    sourceUrl: ''
  },
  {
    id: 'tip-49',
    numero: 49,
    domaine: 'Fatigue & Système nerveux',
    titre: 'Distinguer courbatures périphériques et fatigue centrale',
    texte: 'Des courbatures locales n’interdisent pas toujours une séance légère, mais une baisse de motivation, une irritabilité et une chute de vitesse sur les barres signalent plutôt une fatigue nerveuse à alléger.',
    sourceLabel: 'Taylor et al., 2016 — Sports Medicine',
    sourceUrl: ''
  },
  {
    id: 'tip-50',
    numero: 50,
    domaine: 'Gestion du stress',
    titre: 'Respiration physiologique après l’effort',
    texte: 'Prolonger l’expiration (par exemple inspirer par le nez, expirer lentement plus longtemps) aide à réactiver le tonus parasympathique et à faire redescendre la fréquence cardiaque plus sereinement.',
    sourceLabel: 'Jerath et al., 2006 — Medical Hypotheses',
    sourceUrl: ''
  },
  {
    id: 'tip-51',
    numero: 51,
    domaine: 'Stress & Récupération',
    titre: 'Cumuler stress pro/perso et volume d’entraînement',
    texte: 'Le système nerveux ne cloisonne pas totalement le stress mental et la charge physique. Lors d’une semaine très tendue, garder la fréquence des mouvements mais réduire 1 à 2 séries par exercice préserve l’adhérence.',
    sourceLabel: 'Stults-Kolehmainen & Sinha, 2014 — Sports Medicine',
    sourceUrl: ''
  },
  {
    id: 'tip-52',
    numero: 52,
    domaine: 'Technique & Contrôle',
    titre: 'Maîtriser la phase excentrique sans rebond',
    texte: 'Contrôler la descente (2 à 3 secondes en général) évite les rebonds articulaires en fin de course et répartit mieux la tension sur le muscle cible plutôt que sur les capsules et ligaments.',
    sourceLabel: 'Schoenfeld et al., 2015 — Sports Medicine',
    sourceUrl: ''
  },
  {
    id: 'tip-53',
    numero: 53,
    domaine: 'Postures à éviter',
    titre: 'Arrondir les lombaires sous charge axiale',
    texte: 'Sur les tirages lourds, squats ou ramassages de charges, une flexion lombaire répétée sous contrainte augmente le cisaillement des disques. Gainez le tronc et gardez la colonne neutre dès le décollement.',
    sourceLabel: 'McGill, 2016 — Low Back Disorders',
    sourceUrl: ''
  },
  {
    id: 'tip-54',
    numero: 54,
    domaine: 'Postures à éviter',
    titre: 'Valgus dynamique du genou en poussée ou réception',
    texte: 'L’affaissement du genou vers l’intérieur pendant un squat, une fente ou une réception traduit souvent un contrôle fessier ou un appui plantaire insuffisant. Alignez genou et axe du pied.',
    sourceLabel: 'Hewett et al., 2005 — American Journal of Sports Medicine',
    sourceUrl: ''
  },
  {
    id: 'tip-55',
    numero: 55,
    domaine: 'Postures à éviter',
    titre: 'Hausser les épaules et projeter la tête en développé',
    texte: 'Avancer la tête vers l’avant ou hausser excessivement les trapèzes supérieurs sur les presses limite l’espace sous-acromial. Abaissez légèrement les omoplates et gardez le regard neutre.',
    sourceLabel: 'Ludewig & Reynolds, 2009 — JOSPT',
    sourceUrl: ''
  },
  {
    id: 'tip-56',
    numero: 56,
    domaine: 'Postures à éviter',
    titre: 'Cassure du poignet sur les poussées et tractions',
    texte: 'Un poignet fortement cassé en extension sous charge surcharge les fléchisseurs et l’avant-bras. Alignez l’avant-bras avec la barre ou utilisez des prises neutres quand le poignet tire.',
    sourceLabel: 'Kibler et al., 2013 — British Journal of Sports Medicine',
    sourceUrl: ''
  },
  {
    id: 'tip-57',
    numero: 57,
    domaine: 'Articulations & Épaule',
    titre: 'Équilibrer poussées horizontales, verticales et tirages',
    texte: 'Un ratio très déséquilibré en faveur des poussées pectorales et de la posture assise favorise l’enroulement antérieur de l’épaule. Intégrez des tirages horizontaux et un travail de coiffe/scapula.',
    sourceLabel: 'Cools et al., 2015 — British Journal of Sports Medicine',
    sourceUrl: ''
  },
  {
    id: 'tip-58',
    numero: 58,
    domaine: 'Articulations & Hanche',
    titre: 'Rompre la position assise prolongée',
    texte: 'Rester assis de longues heures maintient les fléchisseurs de hanche en raccourcissement et réduit l’activation glutéale perçue. Levez-vous et marchez quelques minutes toutes les 45 à 60 minutes.',
    sourceLabel: 'Owen et al., 2010 — Exercise and Sport Sciences Reviews',
    sourceUrl: ''
  },
  {
    id: 'tip-59',
    numero: 59,
    domaine: 'Articulations & Cartilage',
    titre: 'Le cartilage se nourrit par alternance de charge et décharge',
    texte: 'Avascularisé, le cartilage articulaire dépend des variations de pression du mouvement et du liquide synovial pour ses échanges. L’inactivité totale ne le protège pas mieux qu’un dosage raisonnable.',
    sourceLabel: 'Eckstein et al., 2006 — Arthritis & Rheumatism',
    sourceUrl: ''
  },
  {
    id: 'tip-60',
    numero: 60,
    domaine: 'Prévention blessures',
    titre: 'Règle des 24 heures sur les douleurs tendineuses',
    texte: 'Une gêne légère (≤ 3/10) qui reste stable pendant l’effort et disparaît sous 24 heures est souvent gérable. Si la douleur grimpe le lendemain ou modifie votre boiterie, réduisez la charge.',
    sourceLabel: 'Silbernagel et al., 2007 — Tendinopathy Load Monitoring',
    sourceUrl: ''
  },
  {
    id: 'tip-61',
    numero: 61,
    domaine: 'Prévention blessures',
    titre: 'Échauffement spécifique : monter en charge par paliers',
    texte: 'Avant votre première série de travail, faites 2 à 4 séries d’approche courtes (sans aller près de l’échec) pour caler le recrutement moteur, la trajectoire et la mise en tension des tendons.',
    sourceLabel: 'McGowan et al., 2015 — Sports Medicine',
    sourceUrl: ''
  },
  {
    id: 'tip-62',
    numero: 62,
    domaine: 'Muscles & Anatomie',
    titre: 'Muscles bi-articulaires et longueur de travail',
    texte: 'Les ischio-jambiers, le droit fémoral ou le chef long du triceps réagissent fortement à la position des deux articulations qu’ils traversent. Varier jambes tendues et fléchies sollicite des régions complémentaires.',
    sourceLabel: 'Maeo et al., 2021 — Medicine & Science in Sports & Exercise',
    sourceUrl: ''
  },
  {
    id: 'tip-63',
    numero: 63,
    domaine: 'Nutrition végétale',
    titre: 'Calcium végétal et biodisponibilité',
    texte: 'Les légumes crucifères (brocoli, chou kale, pak-choï), le tofu coagulé au sulfate de calcium et les boissons végétales enrichies apportent du calcium bien assimilé. Pensez à bien secouer les briques enrichies.',
    sourceLabel: 'Weaver et al., 2012 — Nutrients',
    sourceUrl: ''
  },
  {
    id: 'tip-64',
    numero: 64,
    domaine: 'Nutrition végétale',
    titre: 'Zinc et phytates : trempage, germination, fermentation',
    texte: 'Les légumineuses et céréales complètes contiennent des phytates qui freinent l’absorption du zinc. Le trempage, la germination ou le levain améliorent la biodisponibilité des minéraux.',
    sourceLabel: 'Gibson et al., 2018 — Nutrition Reviews',
    sourceUrl: ''
  },
  {
    id: 'tip-65',
    numero: 65,
    domaine: 'Nutrition végétale',
    titre: 'Iode : sel iodé ou algues dosées avec prudence',
    texte: 'L’iode soutient la fonction thyroïdienne et le métabolisme de base. En cuisine végane sans produits laitiers ni poissons, un sel iodé régulier est plus fiable que des algues à teneur très variable.',
    sourceLabel: 'Zimmermann, 2009 — Endocrine Reviews',
    sourceUrl: ''
  },
  {
    id: 'tip-66',
    numero: 66,
    domaine: 'Santé & Biologie',
    titre: 'Vitamine D et solidité osseuse / fonction musculaire',
    texte: 'Selon l’ensoleillement, la latitude et la saison, un statut bas en vitamine D est fréquent. Un bilan sanguin permet d’ajuster une supplémentation végane (D3 issue de lichen) sans surdosage.',
    sourceLabel: 'Holick, 2007 — New England Journal of Medicine',
    sourceUrl: ''
  },
  {
    id: 'tip-67',
    numero: 67,
    domaine: 'Nutrition & Effort',
    titre: 'Fibres en pré-séance : éviter l’inconfort digestif',
    texte: 'Les fibres sont précieuses pour la santé métabolique, mais une grosse ration de légumineuses juste avant une séance intense peut provoquer ballonnements. Rapprochez plutôt les glucides simples ou digestes de l’effort.',
    sourceLabel: 'Jeukendrup, 2017 — Sports Medicine',
    sourceUrl: ''
  },
  {
    id: 'tip-68',
    numero: 68,
    domaine: 'Nutrition & Effort',
    titre: 'Repas pré-entraînement : viser la tolérance individuelle',
    texte: 'Un repas contenant des glucides et une part modérée de protéines 1 à 3 heures avant l’entraînement aide à stabiliser la glycémie sans alourdir l’estomac. Testez vos enchaînements hors compétition.',
    sourceLabel: 'Kerksick et al., 2017 — JISSN Position Stand',
    sourceUrl: ''
  },
  {
    id: 'tip-69',
    numero: 69,
    domaine: 'Énergie & Métabolisme',
    titre: 'NEAT : l’activité hors entraînement compte énormément',
    texte: 'La marche quotidienne, les escaliers et les mouvements spontanés (NEAT) représentent souvent une part majeure de la dépense énergétique journalière et aident à réguler l’appétit et la glycémie.',
    sourceLabel: 'Levine, 2004 — Arteriosclerosis, Thrombosis, and Vascular Biology',
    sourceUrl: ''
  },
  {
    id: 'tip-70',
    numero: 70,
    domaine: 'Cardio & Endurance',
    titre: 'Base aérobie (zone 2) et récupération entre séries',
    texte: 'Développer votre endurance fondamentale améliore la capillarisation et la clairance métabolique, ce qui aide aussi à récupérer plus vite entre les séries d’une séance de musculation.',
    sourceLabel: 'Milanović et al., 2015 — Sports Medicine',
    sourceUrl: ''
  },
  {
    id: 'tip-71',
    numero: 71,
    domaine: 'Entraînement concurrent',
    titre: 'Espacer cardio intense et renforcement lourd',
    texte: 'Si vous combinez course/HIIT et musculation, séparer les séances (ou placer la priorité du jour en premier) limite l’interférence neuromusculaire et la fatigue accumulée sur les jambes.',
    sourceLabel: 'Wilson et al., 2012 — Journal of Strength and Conditioning Research',
    sourceUrl: ''
  },
  {
    id: 'tip-72',
    numero: 72,
    domaine: 'Respiration & Gainage',
    titre: 'Bracing abdominal vs rentrée du ventre en charge',
    texte: 'Sur les efforts lourds, un gainage circonférentiel (pression intra-abdominale contrôlée) stabilise mieux le rachis qu’une simple aspiration du nombril. Expirez en fin de phase difficile si la charge le permet.',
    sourceLabel: 'Cholewicki et al., 1999 — Spine',
    sourceUrl: ''
  },
  {
    id: 'tip-73',
    numero: 73,
    domaine: 'Échauffement & Activation',
    titre: 'Mobiliser la cheville pour protéger le genou et le dos',
    texte: 'Une dorsiflexion de cheville limitée force souvent le buste à s’incliner davantage ou le talon à décoller en squat. Ajoutez quelques mobilisations contrôlées en charge légère.',
    sourceLabel: 'Malliaras et al., 2006 — Physical Therapy in Sport',
    sourceUrl: ''
  },
  {
    id: 'tip-74',
    numero: 74,
    domaine: 'Sommeil & Régularité',
    titre: 'Écrans, luminosité et sas de décompression',
    texte: 'Réduire la luminosité vive et les stimulations anxiogènes dans les 30 à 60 minutes précédant le coucher facilite la transition vers le sommeil, surtout après une soirée d’entraînement.',
    sourceLabel: 'Chang et al., 2015 — PNAS',
    sourceUrl: ''
  },
  {
    id: 'tip-75',
    numero: 75,
    domaine: 'Fatigue & Surcharge',
    titre: 'Ne pas confondre baisse de forme et manque de motivation',
    texte: 'Avant de doubler le volume par culpabilité, vérifiez 3 indicateurs : sommeil des 5 derniers jours, apport calorique/protéique et douleurs articulaires. Parfois, la meilleure séance est une séance allégée.',
    sourceLabel: 'Meeusen et al., 2013 — Overtraining Consensus Statement',
    sourceUrl: ''
  },
  {
    id: 'tip-76',
    numero: 76,
    domaine: 'Récupération active',
    titre: 'Marche légère post-séance et retour veineux',
    texte: 'Quelques minutes de marche calme après une séance sollicitant le bas du corps favorisent le retour veineux et la transition mentale sans ajouter de contrainte mécanique.',
    sourceLabel: 'Dupuy et al., 2018 — Frontiers in Physiology',
    sourceUrl: ''
  },
  {
    id: 'tip-77',
    numero: 77,
    domaine: 'Technique & Sécurité',
    titre: 'Choisir la variante selon votre morphologie',
    texte: 'La longueur des fémurs, du buste et des bras modifie naturellement l’inclinaison du tronc en squat ou en rowing. Adapter la hauteur, l’angle ou l’outil vaut mieux que forcer un alignement artificiel.',
    sourceLabel: 'Escamilla et al., 2001 — Medicine & Science in Sports & Exercise',
    sourceUrl: ''
  },
  {
    id: 'tip-78',
    numero: 78,
    domaine: 'Sécurité & Matériel',
    titre: 'Sécuriser les barres libres et les fins de série',
    texte: 'Réglez toujours les barres de sécurité à la bonne hauteur avant la première série lourde et évitez l’échec technique absolu sur les mouvements au-dessus de la tête ou sans parade.',
    sourceLabel: 'ACSM Guidelines for Exercise Testing and Prescription',
    sourceUrl: ''
  },
  {
    id: 'tip-79',
    numero: 79,
    domaine: 'Progression & Force',
    titre: 'Double progression : reps d’abord, charge ensuite',
    texte: 'Valider le haut d’une fourchette de répétitions avec une technique propre avant d’ajouter du poids sécurise l’adaptation tendineuse et évite les sauts de charge trop brusques.',
    sourceLabel: 'Haff & Triplett, 2016 — Essentials of Strength Training',
    sourceUrl: ''
  },
  {
    id: 'tip-80',
    numero: 80,
    domaine: 'Tendons & Charge',
    titre: 'Le tempo lent contrôlé en rééducation tendineuse',
    texte: 'Les protocoles de charge lente et lourde (ou isométriques) donnent des résultats solides sur certaines tendinopathies lorsqu’ils sont dosés sous le seuil de douleur aggravante.',
    sourceLabel: 'Beyer et al., 2015 — American Journal of Sports Medicine',
    sourceUrl: ''
  },
  {
    id: 'tip-81',
    numero: 81,
    domaine: 'Articulations & Coude',
    titre: 'Prévenir l’épicondylalgie liée aux tirages et prises',
    texte: 'L’enchaînement de tirages lourds, de travail de prise et d’extensions de coude irritantes peut sensibiliser l’épicondyle. Alternez les prises neutres et surveillez le volume de travail direct des bras.',
    sourceLabel: 'Smidt et al., 2006 — Lancet',
    sourceUrl: ''
  },
  {
    id: 'tip-82',
    numero: 82,
    domaine: 'Articulations & Genou',
    titre: 'Contrôle excentrique du quadriceps et rotule',
    texte: 'Renforcer progressivement les extenseurs du genou et les abducteurs de hanche aide à mieux répartir les contraintes fémoro-patellaires lors des descentes et des changements de direction.',
    sourceLabel: 'Crossley et al., 2016 — British Journal of Sports Medicine',
    sourceUrl: ''
  },
  {
    id: 'tip-83',
    numero: 83,
    domaine: 'Nutrition végétale',
    titre: 'Acide alpha-linolénique (ALA) : graines de lin, chia, noix',
    texte: 'Les graines de lin moulues, graines de chia et noix apportent des oméga-3 d’origine végétale (ALA). Leur conversion en EPA/DHA étant limitée, l’association avec des microalgues reste pertinente si besoin.',
    sourceLabel: 'Davis & Kris-Etherton, 2003 — American Journal of Clinical Nutrition',
    sourceUrl: ''
  },
  {
    id: 'tip-84',
    numero: 84,
    domaine: 'Nutrition végétale',
    titre: 'Densité énergétique et prise de masse végétale',
    texte: 'Les aliments végétaux bruts sont très rassasiants grâce aux fibres. Pour atteindre un léger surplus calorique sans inconfort, ajoutez huile d’olive, purées d’oléagineux, avocat, tofu soyeux ou jus/fruits riches.',
    sourceLabel: 'Melina et al., 2016 — Academy of Nutrition and Dietetics',
    sourceUrl: ''
  },
  {
    id: 'tip-85',
    numero: 85,
    domaine: 'Hydratation & Santé',
    titre: 'Couleur des urines et contexte thermique',
    texte: 'Une hydratation régulière au fil de la journée (plutôt qu’un rattrapage massif juste avant la séance) limite les inconforts digestifs et maintient la vigilance.',
    sourceLabel: 'Armstrong, 2007 — Nutrition Reviews',
    sourceUrl: ''
  },
  {
    id: 'tip-86',
    numero: 86,
    domaine: 'Chaleur & Performance',
    titre: 'Acclimatation progressive à la chaleur',
    texte: 'En période de canicule, la dérive cardiaque augmente plus vite pour une même allure ou charge. Réduisez l’intensité, prolongez les pauses et priorisez l’hydratation et les électrolytes.',
    sourceLabel: 'Périard et al., 2015 — Scandinavian Journal of Medicine & Science in Sports',
    sourceUrl: ''
  },
  {
    id: 'tip-87',
    numero: 87,
    domaine: 'Sommeil & Sieste',
    titre: 'Sieste courte : attention à l’inertie du sommeil',
    texte: 'Si vous manquez de sommeil, une sieste courte (15 à 25 minutes) en début d’après-midi peut restaurer la vigilance sans trop alourdir le réveil ni compromettre la nuit suivante.',
    sourceLabel: 'Lovato & Lack, 2010 — Progress in Brain Research',
    sourceUrl: ''
  },
  {
    id: 'tip-88',
    numero: 88,
    domaine: 'Stress & Système nerveux',
    titre: 'Exposition à la nature et récupération mentale',
    texte: 'Marcher dans un parc ou un environnement végétalisé diminue souvent la rumination mentale et la perception de stress plus efficacement qu’une pause sur écran.',
    sourceLabel: 'Bratman et al., 2015 — PNAS',
    sourceUrl: ''
  },
  {
    id: 'tip-89',
    numero: 89,
    domaine: 'Motivation & Habitudes',
    titre: 'Suivre les tendances plutôt que le bruit quotidien',
    texte: 'Le poids corporel, le sommeil et les performances fluctuent d’un jour à l’autre (eau, glycogène, digestion, cycle). Appuyez-vous sur des moyennes hebdomadaires pour décider d’un ajustement.',
    sourceLabel: 'Hall et al., 2012 — Obesity Reviews',
    sourceUrl: ''
  },
  {
    id: 'tip-90',
    numero: 90,
    domaine: 'Technique & Amplitude',
    titre: 'Ne sacrifiez pas l’amplitude pour charger l’ego',
    texte: 'Ajouter 10 kg en raccourcissant fortement la course diminue souvent le stimulus mécanique réel sur le muscle tout en augmentant le pic de contrainte articulaire.',
    sourceLabel: 'Pallarés et al., 2020 — Journal of Strength and Conditioning Research',
    sourceUrl: ''
  },
  {
    id: 'tip-91',
    numero: 91,
    domaine: 'Équilibre musculaire',
    titre: 'Travail unilatéral pour corriger les asymétries fonctionnelles',
    texte: 'Intégrer des exercices unilatéraux (fentes, rowing un bras, développé unilatéral) sollicite davantage la stabilité du tronc et révèle les écarts marqués entre gauche et droite.',
    sourceLabel: 'McCurdy et al., 2005 — Journal of Strength and Conditioning Research',
    sourceUrl: ''
  },
  {
    id: 'tip-92',
    numero: 92,
    domaine: 'Postures à éviter',
    titre: 'Hyperextension lombaire en fin de développé ou tirage',
    texte: 'Cambrer excessivement le bas du dos pour finir une répétition déplace la contrainte des cibles musculaires vers les facettes articulaires. Baissez légèrement la charge si le bassin bascule.',
    sourceLabel: 'McGill, 2016 — Low Back Disorders',
    sourceUrl: ''
  },
  {
    id: 'tip-93',
    numero: 93,
    domaine: 'Postures à éviter',
    titre: 'Rebondir en bas de squat ou de développé couché',
    texte: 'Utiliser l’élasticité tissulaire en fin de course à haute vitesse augmente le risque de frottement articulaire ou de lésion musculaire. Marquez un contrôle franc sur la transition.',
    sourceLabel: 'Schoenfeld, 2010 — Journal of Strength and Conditioning Research',
    sourceUrl: ''
  },
  {
    id: 'tip-94',
    numero: 94,
    domaine: 'Récupération & Douleur',
    titre: 'Les anti-inflammatoires ne remplacent pas l’ajustement de charge',
    texte: 'Masquer une douleur articulaire ou tendineuse par des anti-inflammatoires pour forcer davantage expose à l’aggravation. Adaptez d’abord le mouvement et demandez un avis médical si la gêne persiste.',
    sourceLabel: ' Warden, 2010 — Physician and Sportsmedicine',
    sourceUrl: ''
  },
  {
    id: 'tip-95',
    numero: 95,
    domaine: 'Santé cardiométabolique',
    titre: 'Coupler renforcement et activité aérobie pour la santé globale',
    texte: 'La musculation renforce les muscles, les tendons et la densité minérale osseuse ; l’endurance soutient le système cardiovasculaire et métabolique. Leur complémentarité est un socle de longévité.',
    sourceLabel: 'WHO Guidelines on Physical Activity and Sedentary Behaviour, 2020',
    sourceUrl: ''
  },
  {
    id: 'tip-96',
    numero: 96,
    domaine: 'Nutrition & Récupération',
    titre: 'Polyphénols végétaux et récupération fonctionnelle',
    texte: 'Baies, cerises acidulées, légumes colorés, cacao brut et épices apportent des polyphénols utiles à la santé vasculaire. Évitez d’en abuser en extraits concentrés juste après une séance de force.',
    sourceLabel: 'Bowtell & Kelly, 2019 — Nutrients',
    sourceUrl: ''
  },
  {
    id: 'tip-97',
    numero: 97,
    domaine: 'Nutrition végétale',
    titre: 'Répartir les apports protéiques sur la journée',
    texte: 'Plutôt que de concentrer la quasi-totalité de vos protéines sur un seul repas, répartir tofu, tempeh, seitan, légumineuses ou protéines végétales sur 3 à 5 prises facilite la digestion et la régularité.',
    sourceLabel: 'Areta et al., 2013 — Journal of Physiology',
    sourceUrl: ''
  },
  {
    id: 'tip-98',
    numero: 98,
    domaine: 'Fatigue & Maladie',
    titre: 'Adapter la séance en cas d’infection ou de fièvre',
    texte: 'En présence de fièvre, d’atteinte systémique ou d’épuisement marqué, le repos est prioritaire : reprendre trop tôt allonge souvent la convalescence.',
    sourceLabel: ' Weidner et al., 1998 — Medicine & Science in Sports & Exercise',
    sourceUrl: ''
  },
  {
    id: 'tip-99',
    numero: 99,
    domaine: 'Biomécanique & Stabilité',
    titre: 'La stabilité du tronc comme relais de force',
    texte: 'Un transfert de force efficace entre le bas et le haut du corps dépend d’un gainage dynamique cohérent, pas uniquement d’exercices d’abdominaux isolés en fin de séance.',
    sourceLabel: 'Kibler et al., 2006 — Sports Medicine',
    sourceUrl: ''
  },
  {
    id: 'tip-100',
    numero: 100,
    domaine: 'Longévité & Pratique',
    titre: 'Planifier la progression sur des mois, pas sur une semaine',
    texte: 'Les adaptations tendineuses, osseuses et musculaires s’inscrivent dans la durée. Garder une marge de sécurité technique et une alimentation végane complète protège votre pratique sur des années.',
    sourceLabel: 'Kraemer & Ratamess, 2004 — Medicine & Science in Sports & Exercise',
    sourceUrl: ''
  }
];

var filtreArchiveTips = 'tous'; // 'tous' | 'non_lus' | 'lus'

function initialiserEtatTips() {
  if (!etat.tipsLus || typeof etat.tipsLus !== 'object') {
    etat.tipsLus = {};
  }
  if (!etat.tipsCycle || typeof etat.tipsCycle !== 'object') {
    etat.tipsCycle = { cycle: 1, restants: [], jour: null, id: null };
  }
  if (!Array.isArray(etat.tipsCycle.restants)) {
    etat.tipsCycle.restants = [];
  }
}

function melangerListe(liste) {
  var copie = liste.slice();
  for (var i = copie.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = copie[i];
    copie[i] = copie[j];
    copie[j] = tmp;
  }
  return copie;
}

function trouverTipParId(tipId) {
  for (var i = 0; i < TIPS_QUOTIDIENS.length; i++) {
    if (TIPS_QUOTIDIENS[i].id === tipId) { return TIPS_QUOTIDIENS[i]; }
  }
  return null;
}

function obtenirTipDuJour(dateISO) {
  if (!TIPS_QUOTIDIENS.length) { return null; }
  initialiserEtatTips();

  var ref = dateISO || (typeof obtenirDateJourReference === 'function' ? obtenirDateJourReference() : formaterDateISO(new Date()));
  var idsValides = TIPS_QUOTIDIENS.map(function (t) { return t.id; });
  var cycle = etat.tipsCycle;

  // Garde le même tip pour la journée de référence déjà tirée
  if (cycle.jour === ref && cycle.id && idsValides.indexOf(cycle.id) !== -1) {
    return trouverTipParId(cycle.id);
  }

  // Nettoie les IDs supprimés et récupère les tips non encore vus dans le cycle en cours
  var restants = cycle.restants.filter(function (id) { return idsValides.indexOf(id) !== -1; });
  var connus = restants.concat(Object.keys(etat.tipsLus).filter(function (id) {
    return etat.tipsLus[id] && idsValides.indexOf(id) !== -1;
  }));

  // Si de nouveaux tips ont été ajoutés au catalogue, on les ajoute au pot
  var nouveaux = idsValides.filter(function (id) { return connus.indexOf(id) === -1; });
  if (nouveaux.length > 0) {
    restants = melangerListe(restants.concat(nouveaux));
  }

  // Si tout a déjà été lu/tiré, on démarre un nouveau cycle mélangé
  if (restants.length === 0) {
    var pool = idsValides.slice();
    if (cycle.id && pool.length > 1) {
      pool = pool.filter(function (id) { return id !== cycle.id; });
      pool = melangerListe(pool);
      pool.push(cycle.id);
      restants = pool;
    } else {
      restants = melangerListe(pool);
    }
    cycle.cycle = (cycle.cycle || 0) + 1;
  }

  var choisiId = restants.shift();
  cycle.restants = restants;
  cycle.jour = ref;
  cycle.id = choisiId;

  if (typeof sauvegarderEtat === 'function') { sauvegarderEtat(); }
  return trouverTipParId(choisiId) || TIPS_QUOTIDIENS[0];
}

function estTipLu(tipId) {
  initialiserEtatTips();
  return !!etat.tipsLus[tipId];
}

function marquerTipLu(tipId, marquerRoutine) {
  initialiserEtatTips();
  etat.tipsLus[tipId] = true;
  if (marquerRoutine && typeof obtenirDateJourReference === 'function' && typeof checklistDuJour === 'function') {
    var c = checklistDuJour(obtenirDateJourReference());
    c.tip = true;
  }
  sauvegarderEtat();
}

function basculerLectureTip(tipId) {
  initialiserEtatTips();
  etat.tipsLus[tipId] = !etat.tipsLus[tipId];
  sauvegarderEtat();
}

function injecterBoutonTipDansRoutine() {
  var zoneIcones = document.querySelector('#carte-checklist-quotidienne .todo-icones');
  if (!zoneIcones) { return; }
  if (zoneIcones.querySelector('.todo-bouton[data-tache="tip"]')) { return; }

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'todo-bouton';
  btn.setAttribute('data-action', 'ouvrir-tip-du-jour');
  btn.setAttribute('data-tache', 'tip');
  btn.setAttribute('title', 'Tip scientifique du jour');
  btn.setAttribute('aria-label', 'Tip scientifique du jour');
  btn.innerHTML = '<span class="todo-rond"><span class="todo-emoji">💡</span></span>';
  zoneIcones.appendChild(btn);
}

function synchroniserEtatBoutonTipRoutine() {
  injecterBoutonTipDansRoutine();
  initialiserEtatTips();
  var btn = document.querySelector('#carte-checklist-quotidienne .todo-bouton[data-tache="tip"]');
  if (!btn) { return; }
  var tipJour = obtenirTipDuJour();
  if (estTipLu(tipJour.id)) {
    btn.classList.add('todo-fait');
  } else {
    btn.classList.remove('todo-fait');
  }
}

function construireHtmlCarteTip(tip, options) {
  var opts = options || {};
  var lu = estTipLu(tip.id);
  var html = '<div class="tip-carte-modal">';
  html += '<div class="tip-meta-ligne">';
  html += '<span class="tip-numero">#' + tip.numero + '</span>';
  html += '<span class="tip-domaine">' + echapperHtml(tip.domaine) + '</span>';
  html += lu
    ? '<span class="tip-statut-lu" title="Déjà lu">✓ Lu</span>'
    : '<span class="tip-statut-nonlu" title="Non lu">○ Non lu</span>';
  html += '</div>';

  html += '<h3 class="tip-titre">' + echapperHtml(tip.titre) + '</h3>';
  html += '<p class="tip-corps">' + echapperHtml(tip.texte) + '</p>';

  html += '<div class="tip-sources">';
  html += '<div class="tip-sources-titre">Source scientifique</div>';
  if (tip.sourceUrl) {
    html += '<a class="tip-source-lien" href="' + echapperHtml(tip.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' + echapperHtml(tip.sourceLabel || tip.sourceUrl) + ' ↗</a>';
  } else {
    html += '<div class="tip-source-texte">' + echapperHtml(tip.sourceLabel || '') + '</div>';
  }
  html += '</div>';

  html += '<div style="display:flex; gap:8px; flex-wrap:wrap;">';
  if (opts.afficherBoutonArchive) {
    html += '<button type="button" class="btn btn-contour btn-bloc" style="flex:1;" data-action="ouvrir-archive-tips">Tous les tips (' + TIPS_QUOTIDIENS.length + ')</button>';
  } else if (opts.afficherRetourArchive) {
    html += '<button type="button" class="btn btn-contour btn-bloc" style="flex:1;" data-action="ouvrir-archive-tips">← Retour à la liste</button>';
  }
  html += '<button type="button" class="btn btn-contour" data-action="basculer-lecture-tip" data-tip-id="' + tip.id + '">' + (lu ? 'Marquer non lu' : 'Marquer lu') + '</button>';
  html += '</div>';
  html += '</div>';
  return html;
}

function ouvrirTipDuJour() {
  var tip = obtenirTipDuJour();
  marquerTipLu(tip.id, true);
  synchroniserEtatBoutonTipRoutine();

  var html = '';
  html += '<div class="modal-entete"><h2>Tip du jour</h2>';
  html += '<button class="bouton-fermer" data-action="fermer-modal">&times;</button></div>';
  html += construireHtmlCarteTip(tip, { afficherBoutonArchive: true });
  ouvrirModal(html);
}

function ouvrirDetailTipArchive(tipId) {
  var tip = null;
  for (var i = 0; i < TIPS_QUOTIDIENS.length; i++) {
    if (TIPS_QUOTIDIENS[i].id === tipId) { tip = TIPS_QUOTIDIENS[i]; break; }
  }
  if (!tip) { return; }
  marquerTipLu(tip.id, false);
  synchroniserEtatBoutonTipRoutine();

  var html = '';
  html += '<div class="modal-entete">';
  html += '<div class="modal-entete-gauche"><button type="button" class="bouton-retour" data-action="ouvrir-archive-tips" aria-label="Retour">‹</button><h2>Tip #' + tip.numero + '</h2></div>';
  html += '<button class="bouton-fermer" data-action="fermer-modal">&times;</button></div>';
  html += construireHtmlCarteTip(tip, { afficherRetourArchive: true });
  ouvrirModal(html, 'avant');
}

function ouvrirArchiveTips(nouveauFiltre) {
  if (nouveauFiltre) { filtreArchiveTips = nouveauFiltre; }
  initialiserEtatTips();

  var nbLus = 0;
  for (var i = 0; i < TIPS_QUOTIDIENS.length; i++) {
    if (etat.tipsLus[TIPS_QUOTIDIENS[i].id]) { nbLus++; }
  }

  var listeAffichee = TIPS_QUOTIDIENS.filter(function (t) {
    var lu = !!etat.tipsLus[t.id];
    if (filtreArchiveTips === 'lus') { return lu; }
    if (filtreArchiveTips === 'non_lus') { return !lu; }
    return true;
  });

  var html = '';
  html += '<div class="modal-entete"><h2>Bibliothèque de tips</h2>';
  html += '<button class="bouton-fermer" data-action="fermer-modal">&times;</button></div>';

  html += '<div class="tip-resume-lecture donnee-num">Lus : ' + nbLus + ' / ' + TIPS_QUOTIDIENS.length + '</div>';

  html += '<div class="tip-filtres">';
  html += '<button type="button" class="chip-rapide' + (filtreArchiveTips === 'tous' ? ' chip-actif' : '') + '" data-action="filtrer-archive-tips" data-filtre="tous">Tous</button>';
  html += '<button type="button" class="chip-rapide' + (filtreArchiveTips === 'non_lus' ? ' chip-actif' : '') + '" data-action="filtrer-archive-tips" data-filtre="non_lus">Non lus</button>';
  html += '<button type="button" class="chip-rapide' + (filtreArchiveTips === 'lus' ? ' chip-actif' : '') + '" data-action="filtrer-archive-tips" data-filtre="lus">Lus</button>';
  html += '</div>';

  if (listeAffichee.length === 0) {
    html += '<div class="etat-vide">Aucun tip dans ce filtre pour le moment.</div>';
  } else {
    html += '<div class="tip-archive-liste">';
    for (var j = 0; j < listeAffichee.length; j++) {
      var tip = listeAffichee[j];
      var estLu = !!etat.tipsLus[tip.id];
      html += '<button type="button" class="tip-archive-item' + (estLu ? ' est-lu' : '') + '" data-action="ouvrir-detail-tip" data-tip-id="' + tip.id + '">';
      html += '<span class="tip-icone-etat" aria-label="' + (estLu ? 'Lu' : 'Non lu') + '">' + (estLu ? '✓' : '○') + '</span>';
      html += '<span class="tip-archive-corps">';
      html += '<span class="tip-archive-titre">#' + tip.numero + ' · ' + echapperHtml(tip.titre) + '</span>';
      html += '<span class="tip-archive-sous">' + echapperHtml(tip.domaine) + ' · ' + (estLu ? 'Lu' : 'À lire') + '</span>';
      html += '</span>';
      html += '</button>';
    }
    html += '</div>';
  }

  ouvrirModal(html);
}

window.addEventListener('DOMContentLoaded', function () {
  injecterBoutonTipDansRoutine();
  synchroniserEtatBoutonTipRoutine();
});