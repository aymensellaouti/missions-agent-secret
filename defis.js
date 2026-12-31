/*
 * « Mes défis » de l'Agent Skander : le niveau supérieur, ouvert quand les 10 premières missions sont finies.
 * Les exercices sont ceux des défis de Baya, habillés à son univers à l'assemblage (habillage-defis.mjs, qui écrit
 * missions-defis.js) : une correction faite chez elle profite aux deux jeux. Sont écrits ici les textes de lecture,
 * le titre et la consigne de chaque mission, et le rattachement aux objectifs de Skander.
 */
(function () {
  'use strict';
  const compte = l => l.split(/[\s']+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  const texte = (titre, lignes) => { let c = 0; return { titre, lignes: lignes.map(l => [l, (c += compte(l))]) }; };

  const TEXTES = {
    F: texte('Alerte à la patinoire', [
      "Ce matin, une alerte arrive au quartier général des agents.",
      "La patinoire du quartier fond, et personne ne comprend pourquoi.",
      "Skander met son badge, prend sa loupe et appelle son amie Nour.",
      "Sur place, une grande flaque d'eau brille devant la porte d'entrée.",
      "Le gardien explique que la machine à froid s'est arrêtée pendant la nuit.",
      "Skander examine le sol et découvre des traces de pas toutes fraîches.",
      "Elles mènent jusqu'à un placard fermé, au fond du couloir.",
      "Derrière la porte, on entend un petit bruit, puis un éternuement.",
      "Nour ouvre doucement et éclate de rire.",
      "Un gros chat roux dort sur la prise débranchée de la machine !",
      "Le gardien remet le courant, et la glace recommence à durcir.",
      "Le soir, les enfants du quartier peuvent enfin patiner.",
      "Le chat, lui, a reçu une couverture bien chaude dans le bureau.",
      "Skander note dans son carnet : mission réussie avant le dîner."]),
    G: texte('Le match de la nuit', [
      "Ce soir, le stade est éclairé par de grands projecteurs blancs.",
      "Aziz descend du bus avec ses gants de gardien tout neufs.",
      "Ses crampons font un petit bruit sec sur les marches.",
      "Dans les tribunes, les supporters agitent des drapeaux de toutes les couleurs.",
      "L'arbitre siffle, et les deux équipes courent sur la pelouse.",
      "Pendant la première mi-temps, personne ne réussit à marquer.",
      "Soudain, la grande horloge du stade affiche les dernières minutes.",
      "Skander se souvient alors du conseil de son entraîneur :",
      "regarde d'abord où se place ton coéquipier, puis fais la passe !",
      "Il lève la tête, voit Youssef seul devant et lui envoie le ballon.",
      "Youssef contrôle, tourne sur lui-même et frappe de toutes ses forces.",
      "Le ballon passe sous la barre et fait trembler le filet.",
      "Tout le stade se lève en criant de joie.",
      "Skander n'a pas marqué, mais tout le monde applaudit sa passe."]),
    H: texte('La traversée du lac', [
      "Depuis longtemps, Hela rêve de traverser le grand lac en pirogue.",
      "Son grand-père lui a appris à lire le vent et les nuages.",
      "Un matin, elle invite Skander à partir avec elle.",
      "Ils emportent une carte, une boussole, de l'eau et quelques dattes.",
      "Au début, l'eau est calme et les rames avancent sans effort.",
      "Mais vers midi, le vent change et les vagues grossissent.",
      "La carte s'envole et tombe au milieu des roseaux.",
      "Skander veut faire demi-tour, car il ne sait plus où aller.",
      "Hela lui montre alors un arbre très haut, sur la rive d'en face.",
      "Tant qu'ils voient cet arbre, ils gardent la bonne direction.",
      "Ils rament ensemble, chacun d'un côté, sans jamais s'arrêter.",
      "Au coucher du soleil, la pirogue touche enfin le sable.",
      "Le grand-père les attend avec une lampe et un grand sourire.",
      "Il leur dit que les bons équipiers arrivent toujours ensemble."]),
    I: texte('Zico le robot', [
      "Zico est un petit robot bleu construit par Yassine dans son garage.",
      "Il a deux grandes antennes, quatre bras et une batterie énorme.",
      "Yassine lui apprend à ranger ses outils et à compter les boulons.",
      "Un après-midi, Zico décide de fabriquer une fusée dans le jardin.",
      "Il rassemble une vieille porte, trois casseroles et un grille-pain.",
      "Yassine l'aide à tout attacher avec de la ficelle et de la colle.",
      "« Tu crois que ça va vraiment voler ? » demande Skander, inquiet.",
      "Zico hoche la tête et appuie fièrement sur un gros bouton rouge.",
      "La fusée tremble, crache un nuage de fumée, puis s'effondre.",
      "Les casseroles roulent jusqu'au portail et réveillent le chien du voisin.",
      "La maman de Yassine arrive en courant, les mains sur les hanches.",
      "Mais en voyant les trois ingénieurs couverts de suie, elle éclate de rire.",
      "Le soir, ils mangent des glaces devant le coucher du soleil.",
      "Zico a compris qu'une bonne fusée demande un bon plan."]),
    J: texte('La lettre de Youssef', [
      "Cher Papi, je t'écris depuis la bibliothèque de l'école.",
      "Elle est si grande qu'il faut un escabeau pour atteindre les derniers livres.",
      "Hier, j'ai lu une histoire de pirates qui naviguaient vers des îles lointaines.",
      "Notre maîtresse nous a laissés lire jusqu'à la sonnerie.",
      "Ce matin, j'ai préparé un exposé sur les animaux de la mer.",
      "Skander m'a aidé à dessiner une tortue et un dauphin.",
      "Il m'a même demandé de lui apprendre à lire à voix haute !",
      "Nous commençons par des contes courts, et il fait déjà des progrès.",
      "Dans la cour, les amandiers commencent à fleurir malgré le froid.",
      "J'aimerais tant que tu viennes voir mon exposé.",
      "Prends soin de toi et n'oublie pas de m'envoyer une photo du jardin.",
      "Je t'embrasse très fort. Ton petit-fils qui pense à toi, Youssef."])
  };

  // [titre, lieu, guide (équipe de Skander), gadget, consigne de départ], dans l'ordre des missions 11 à 20.
  const MISSIONS = [
    ['La patinoire de glace', '❄️', 'sandra', ['❄️', 'Cristal d\'agent'], "Agent Skander, la patinoire de Nour fond à vue d'œil ! Pour la sauver, il me faut des calculs parfaits… et vérifiés. Ce sont tes défis : montre ce que tu sais faire."],
    ['La tour d\'observation', '🗼', 'youssef', ['🔭', 'Longue-vue'], "Skander, je suis tout en haut de la tour d'observation. Pour me rejoindre, il faut mesurer au centimètre près. Attention aux pièges !"],
    ['La mission sous-marine', '🐚', 'youssef', ['🤿', 'Masque de plongée'], "Plonge avec moi, Skander ! Les problèmes du lagon sont pleins de pièges. Parfois, il faut même remonter le temps pour trouver le départ."],
    ['Le match de minuit', '⏰', 'aziz', ['⌚', 'Montre de précision'], "Le match commence, Skander ! Nous devons rentrer avant minuit, pas une minute de plus. Aide-moi à calculer les heures sans te tromper."],
    ['Cap sur l\'océan', '🌊', 'sandra', ['🧭', 'Boussole'], "Cap sur l'océan, Skander ! Les distances sont longues et les problèmes ont plusieurs étapes. Un bon capitaine garde le cap jusqu'à la dernière question."],
    ['La bibliothèque secrète', '📚', 'baya', ['🔑', 'Clé des archives'], "Bienvenue aux archives, Skander ! Ici, on lit entre les lignes : les réponses ne sont pas écrites telles quelles, il faut réfléchir comme un détective."],
    ['La planète du robot Zico', '🛸', 'yassine', ['🛸', 'Mini-soucoupe'], "Skander, le robot Zico a mélangé tous les nombres de mon vaisseau ! Retrouve les règles cachées et résous mes énigmes sans te faire piéger."],
    ['Le restaurant de Lina', '🍲', 'baya', ['🥄', 'Cuillère en or'], "Ce soir, Lina ouvre son restaurant, Skander ! Il faut peser, compter l'argent et écrire la recette. Un bon agent vérifie tout deux fois."],
    ['La grande ville', '🕌', 'sandra', ['🪔', 'Lampe magique'], "Monte sur le tapis volant, Skander ! Dans la grande ville, les nombres sont immenses et les pièges se cachent partout. Ouvre grand les yeux."],
    ['La grande finale', '🏆', 'aziz', ['🏆', 'Coupe des champions'], "La grande finale, Skander ! Toute l'équipe compte sur toi. Montre que tu mérites la coupe des champions."]
  ];

  // Objectif des défis de Baya → objectif de Skander (17 à 19 : ajoutés pour ce niveau).
  const VERS = { 1: 17, 2: 1, 3: 18, 4: 3, 5: 2, 6: 12, 7: 19, 8: 4, 9: 10, 10: 9, 11: 5, 12: 11, 13: 7, 14: 15, 15: 14, 16: 6, 17: 16 };
  const OBJECTIFS = [
    { id: 17, domaine: 'Maths', nature: 'C',   priorite: 'haute',   titre: 'Nombres jusqu\'à 9 999 : valeur des chiffres, décomposer, comparer', routine: 'Pièges : centaines ou dizaines « en trop » (14 centaines, 23 dizaines).' },
    { id: 18, domaine: 'Maths', nature: 'C+R', priorite: 'moyenne', titre: 'Calcul réfléchi : nombre manquant, multiplication, partage', routine: 'Opérations à trous et petits problèmes de multiplication.' },
    { id: 19, domaine: 'Maths', nature: 'R',   priorite: 'moyenne', titre: 'Logique : suites de nombres et énigmes', routine: 'Trouver la règle cachée et la vérifier sur chaque terme.' }
  ];
  const COMPETENCES_OBJ = { 17: ['ma.nombres', 'Lire, écrire et décomposer un nombre à 4 chiffres'], 18: ['ma.mental', 'Trouver un nombre manquant, multiplier, partager'], 19: ['ma.logique', 'Trouver une règle cachée'] };

  window.AGENT_DEFIS = { TEXTES, MISSIONS, VERS, OBJECTIFS, COMPETENCES_OBJ, defis: window.AGENT_DATA };
  delete window.AGENT_DATA;
})();
