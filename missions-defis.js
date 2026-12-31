/*
 * Données du jeu « Les missions de la Capitaine Sandra » (pack du moteur moteur-missions/).
 * Public : une élève de 3e année, première de sa classe. Son parcours est d'abord celui de la
 * classe (missions 1 à 10, prises dans le pack de Skander : missions-classe.js, voir la fin de ce
 * fichier). Les 10 missions écrites ici viennent ensuite : elles sont volontairement plus
 * difficiles (pièges, problèmes à plusieurs étapes ou à l'envers, énigmes) et vérifient que ce
 * niveau repose sur des connaissances solides. Programme : maths, arabe et éveil tunisiens (3e année), français CE2 (programme
 * français), anglais Bright Ideas. Univers : les capitaines Disney et Zico (noms cités
 * dans les énoncés ; aucune image des personnages, seulement des emojis et des dessins
 * originaux dans le cahier).
 * Le cahier papier (cahier/) est généré à partir de ce fichier : toute modification d'un
 * exercice passe donc ici, puis on régénère le cahier (moteur-missions/outils/cahier.mjs).
 *
 * Notation dans les textes : {4805} affiche un nombre avec espace fine insécable,
 * **gras**, « … » marque la case à remplir d'un choix, « __ » la place d'une saisie.
 * Types d'exercices : voir le moteur (number, choice, text, vertical, select, classify,
 * order, repair, reading, paper). obj : objectifs (compétences) travaillés, voir OBJECTIFS.
 */
(function () {
  'use strict';

  // Textes de lecture chronométrée : le nombre cumulé de mots de chaque ligne est calculé
  // ici (mots séparés par les espaces et les apostrophes), comme le vérifie l'autotest.
  const compte = l => l.split(/[\s']+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  const texte = (titre, lignes) => { let c = 0; return { titre, lignes: lignes.map(l => [l, (c += compte(l))]) }; };

  const TEXTES = {
    F: texte('Le stade de glace', [
      "Au sommet de la montagne, Nour a construit un stade de glace.",
      "Ses murs brillent comme des diamants quand le soleil se lève.",
      "Chaque matin, la coach ouvre les mains et fait danser les flocons.",
      "Ils tournent dans l'air, puis se posent doucement sur les escaliers.",
      "Un jour, Maya grimpe jusqu'au stade avec Rami, le bonhomme de neige.",
      "Le vent souffle si fort que Rami perd son nez de carotte !",
      "Maya le rattrape juste avant qu'il ne tombe dans le vide.",
      "Quand ils arrivent enfin, Nour les accueille avec un grand sourire.",
      "« Entrez vite, vous êtes gelés ! » dit-elle en riant.",
      "Elle fait apparaître une table de glace couverte de gâteaux.",
      "Rami s'assoit le premier et goûte à tout sans attendre.",
      "Les deux sœurs parlent pendant des heures, près de la fenêtre.",
      "Le soir, la neige tombe à nouveau sur le quartier d'Arendelle.",
      "Nour sait maintenant que sa magie peut rendre les gens heureux."]),
    G: texte('Le match de minuit', [
      "Ce soir, le stade du directeur est illuminé de mille bougies.",
      "Nadia descend de son bus, vêtue d'une tenue bleu ciel.",
      "Ses chaussures de verre font un petit bruit sur les marches.",
      "Tous les invités se retournent pour admirer la jeune inconnue.",
      "Le gardien traverse la salle et l'invite à danser.",
      "Ils valsent longtemps, si légers qu'ils semblent voler.",
      "Soudain, la grande horloge commence à sonner les douze coups.",
      "Nadia se souvient alors des paroles de sa marraine :",
      "à minuit, toute la magie disparaîtra !",
      "Elle s'enfuit en courant, sans même dire au revoir.",
      "Dans l'escalier, une de ses chaussures glisse et reste derrière elle.",
      "Le gardien la ramasse avec précaution, comme un trésor fragile.",
      "Le lendemain, il parcourt tout le quartier pour retrouver la danseuse.",
      "Il essaie la chaussure à toutes les jeunes filles, mais elle ne va à personne."]),
    H: texte('Le voyage de Hela', [
      "Depuis toute petite, Hela rêve de naviguer au-delà du récif.",
      "Sa grand-mère lui raconte que leurs ancêtres étaient de grands voyageurs.",
      "Ils traversaient l'océan en lisant les étoiles et les courants.",
      "Un matin, Hela prépare une pirogue et quitte son île.",
      "Les vagues sont énormes et le vent change sans arrêt de direction.",
      "Coco, le coq un peu étourdi, s'est caché dans un panier.",
      "Après trois jours, Hela aperçoit enfin une île inconnue.",
      "Elle y rencontre Youssef, un demi-dieu très fier de ses exploits.",
      "D'abord, il refuse de l'aider et se moque de son courage.",
      "Mais Hela ne renonce jamais : elle apprend seule à diriger la voile.",
      "Ensemble, ils affrontent un crabe géant et une terrible tempête.",
      "À la fin, Hela rend à la déesse Tanit le cœur qu'on lui avait volé.",
      "Les îles reverdissent et les poissons reviennent dans le lagon.",
      "Hela rentre chez elle, fière d'avoir sauvé son peuple."]),
    I: texte('Zico et la fusée', [
      "Zico est une petite créature bleue venue d'une autre planète.",
      "Il a de grandes oreilles, quatre bras et un appétit énorme.",
      "Sarra l'a adopté au refuge, persuadée que c'était un chien.",
      "Un après-midi, Zico décide de construire une fusée dans le jardin.",
      "Il rassemble une planche de surf, trois casseroles et un vieux grille-pain.",
      "Sarra l'aide à tout attacher avec des rubans et beaucoup de colle.",
      "« Tu crois que ça va vraiment voler ? » demande-t-elle, inquiète.",
      "Zico hoche la tête et appuie fièrement sur un gros bouton rouge.",
      "La fusée tremble, crache un nuage de fumée, puis s'effondre.",
      "Les casseroles roulent jusqu'à la plage et effraient les mouettes.",
      "Rania arrive en courant et découvre le désastre, les mains sur les hanches.",
      "Mais en voyant Sarra et Zico couverts de suie, elle éclate de rire.",
      "Le soir, tous les trois mangent des glaces devant le coucher du soleil.",
      "Zico a compris que sa vraie famille se trouve ici, sur la Terre."]),
    J: texte('La lettre de Dorra', [
      "Cher Papa, je t'écris depuis la bibliothèque du stade.",
      "Elle est si grande qu'il faut une échelle pour atteindre les derniers livres.",
      "Hier, j'ai lu une histoire de pirates qui naviguaient vers des îles lointaines.",
      "Lumière, le chandelier, m'a éclairée jusqu'à minuit sans se plaindre.",
      "Ce matin, Madame Samovar m'a servi un thé à la cannelle délicieux.",
      "La petite Farah devient chaque jour plus douce et plus patiente.",
      "Elle m'a même demandé de lui apprendre à lire à voix haute !",
      "Nous commençons par des contes courts, et elle fait déjà des progrès.",
      "Dans le jardin, les roses commencent à fleurir malgré le froid.",
      "J'aimerais tant que tu viennes voir toutes ces merveilles.",
      "Prends soin de toi et n'oublie pas de terminer ton invention.",
      "Je t'embrasse très fort. Ta fille qui pense à toi, Dorra."])
  };

  const EQUIPE = {};

  const REGLES = [];

  const GRADES = [];

  const THEME = {};

  // Mini-question « Qu'est-ce qu'on te demande ? » posée après la lecture d'un problème.
  // Les mauvais choix sont des données déjà fournies par l'énoncé.
  const D_ABORD = 'ماذا يُطلَب منّي أن أجد أوّلًا؟';
  const COMPARER = { '>': '> أكبر', '<': '< أصغر', '=': '= يساوي' };
  const AIDE_MAPA = "Je relis avec **MAPA** : Majuscule · Accords · Point · Avant de rendre, je relis mot par mot.";
  const MAPA = ['M : majuscule au début', 'A : accords', 'P : point à la fin', 'A : relu mot par mot'];

  const HISTOIRE_BELLE = "Ce matin-là, Dorra entre dans la grande bibliothèque du stade. Des milliers de livres montent jusqu'au plafond. La petite Farah reste près de la porte, les mains derrière le dos, et attend sans rien dire. « Tout cela est à toi », murmure-t-elle enfin. Dorra ouvre de grands yeux et court vers les étagères. Elle choisit un vieux livre de contes et s'installe près de la cheminée. Pendant qu'elle lit, la petite Farah essaie de tourner les pages d'un autre livre, mais ses petits doigts déchirent le papier. La petite Farah soupire et repose le livre. Le soir, Dorra propose : « Viens, je vais te lire une histoire. » La petite Farah s'assoit à côté d'elle, pour la première fois sans grogner.";

  const MISSIONS = [
    /* ===================== MISSION 1 ===================== */
    {
      id: 1,
      exercices: [
        { type: 'vertical', kind: 'maths', rtl: true, obj: [2], titre: 'الحساب : أحسب ثمّ أتثبّت',
          consigne: 'أحسب كلّ عمليّة، ثمّ أتثبّت من الطّرح بالجمع (قاعدة القائدة 2).',
          note: 'Pièges : les zéros au milieu (7 002, 9 000, 8 105) obligent à enchaîner plusieurs retenues.',
          items: [ { a: 7002, b: 2486, op: '-', r: 4516 }, { a: 9000, b: 4637, op: '-', r: 4363 },
                   { a: 8105, b: 3968, op: '-', r: 4137 }, { a: 3789, b: 4876, op: '+', r: 8665 } ] },
        { type: 'number', kind: 'maths', rtl: true, obj: [4], titre: 'مسألة : ندف الثّلج',
          consigne: 'في ملعب الثّلج {5250} ندفة ثلج. صنعت نور يوم الإثنين {2875} ندفة جديدة، ثمّ ذابت يوم الثّلاثاء {3690} ندفة. للملعب {24} نافذة.',
          question: { q: D_ABORD, opts: ['عدد نوافذ الملعب', 'عدد النّدف مساء الإثنين', 'عدد النّدف التي ذابت'], a: 'عدد النّدف مساء الإثنين' },
          note: 'Piège : le nombre de fenêtres (24) est une donnée inutile. La question ③ se résout « à l\'envers ».',
          items: [ { q: '① كم ندفة في الملعب مساء الإثنين؟', a: 8125, suffix: 'ندفة' },
                   { q: '② كم ندفة بقيت بعد يوم الثّلاثاء؟', a: 4435, suffix: 'ندفة' },
                   { q: '③ كم ندفة يجب أن تصنع نور بعد ذلك ليصبح في الملعب {6000} ندفة؟', a: 1565, suffix: 'ندفة' } ],
          solution: '{5250} + {2875} = {8125} ثمّ {8125} − {3690} = {4435} ثمّ {6000} − {4435} = {1565}. عدد النّوافذ لا فائدة منه.' },
        { type: 'reading', kind: 'flu', obj: [8], texte: 'F', titre: 'Lecture chrono (1 minute)' },
        { type: 'number', kind: 'maths', rtl: true, obj: [1], titre: 'الأعداد المخفيّة', consigne: 'أكتب العدد بالأرقام.',
          note: 'Pièges : 15 unités font 1 dizaine et 5 unités ; 23 dizaines font 230 ; « chiffres différents » interdit 9 999 et 1 000.',
          items: [ { q: 'العدد الذي فيه {7} آلاف و{4} عشرات و{15} وحدة : __', a: 7055 },
                   { q: 'أكبر عدد من أربعة أرقام مختلفة : __', a: 9876 },
                   { q: 'أصغر عدد من أربعة أرقام مختلفة : __', a: 1023 },
                   { q: 'العدد الذي يأتي مباشرة قبل {6000} : __', a: 5999 },
                   { q: '{4} آلاف و{23} عشرة : __', a: 4230 } ] },
        { type: 'choice', kind: 'fr', obj: [11], titre: 'Les accords du stade',
          consigne: 'Choisis la bonne forme. Cherche bien **avec quel mot** chaque mot s\'accorde.',
          items: [ { q: 'Les tours du stade sont …', opts: ['brillant', 'brillants', 'brillantes'], a: 'brillantes', note: '« tour » (d\'un stade) est féminin.' },
                   { q: 'Maya et Kristoff sont …', opts: ['fatigué', 'fatigués', 'fatiguées'], a: 'fatigués', note: 'Un nom masculin et un nom féminin : accord au masculin pluriel.' },
                   { q: 'La coupe et le collier sont …', opts: ['doré', 'dorés', 'dorées'], a: 'dorés' },
                   { q: 'La neige … sur les toits du quartier.', opts: ['tombe', 'tombent'], a: 'tombe' },
                   { q: 'Les cristaux de la coach …', opts: ['brille', 'brillent'], a: 'brillent', note: 'Le sujet est « les cristaux », pas « la coach ».' },
                   { q: 'Rami, le bonhomme de neige, … tout le monde.', opts: ['amuse', 'amusent'], a: 'amuse' } ] },
        { type: 'select', kind: 'defi', obj: [16], titre: 'Défi consigne',
          consigne: 'Touche les mots qui font penser **au froid**, **SAUF** ceux qui contiennent la lettre **g**.',
          words: ['neige', 'flocon', 'soleil', 'glaçon', 'banquise', 'hiver', 'igloo', 'cheminée', 'pingouin', 'sorbet'],
          a: ['flocon', 'banquise', 'hiver', 'sorbet'],
          note: 'Piège : neige, glaçon, igloo et pingouin sont froids mais contiennent un g.' },
        { type: 'choice', kind: 'en', obj: [15], titre: 'English : Nour\'s castle', consigne: 'Choose the right word.',
          items: [ { q: 'There … a big ice castle.', opts: ['is', 'are'], a: 'is', car: 'Il y a **un seul** stade : There **is**.' },
                   { q: 'There … three snowmen.', opts: ['is', 'are'], a: 'are', car: 'Il y en a **plusieurs** (three) : There **are**.' },
                   { q: 'Nour … got blue eyes.', opts: ['has', 'have'], a: 'has' },
                   { q: 'Maya and Kristoff … got a reindeer.', opts: ['has', 'have'], a: 'have' },
                   { q: 'Rami … very funny.', opts: ['am', 'is', 'are'], a: 'is' } ] }
      ]
    },
    /* ===================== MISSION 2 ===================== */
    {
      id: 2,
      exercices: [
        { type: 'number', kind: 'maths', rtl: true, obj: [5], titre: 'قيس الأطوال : أحوّل', consigne: 'أحوّل إلى الصّنتمتر.',
          note: 'Pièges : 2 m 5 cm = 205 cm (pas 25) ; 4 dm 12 cm = 52 cm ; 80 dm = 800 cm.',
          items: [ { q: '{3} م و{4} دسم = __', a: 340, suffix: 'صم' },
                   { q: '{2} م و{5} صم = __', a: 205, suffix: 'صم' },
                   { q: '{80} دسم = __', a: 800, suffix: 'صم' },
                   { q: '{1} م − {35} صم = __', a: 65, suffix: 'صم' },
                   { q: 'نصف متر + ربع متر = __', a: 75, suffix: 'صم' },
                   { q: '{4} دسم و{12} صم = __', a: 52, suffix: 'صم' } ] },
        { type: 'order', kind: 'maths', rtl: true, obj: [5], titre: 'سباق الضّفائر 🎀', puce: '🎀', vide: 'Range toutes les tresses.',
          consigne: 'أرتّب ضفائر القائدات من الأطول إلى الأقصر (ألمس بالتّرتيب).',
          items: ['نور : 250 صم', 'سلمى : 3 م', 'آريال : 2 م و 5 صم', 'مايا : 29 دسم', 'مريم : 25 دسم و 2 صم'],
          a: ['سلمى : 3 م', 'مايا : 29 دسم', 'مريم : 25 دسم و 2 صم', 'نور : 250 صم', 'آريال : 2 م و 5 صم'],
          solution: 'سلمى ({300} صم) ثمّ مايا ({290} صم) ثمّ مريم ({252} صم) ثمّ نور ({250} صم) ثمّ آريال ({205} صم).' },
        { type: 'reading', kind: 'flu', obj: [8], texte: 'F', relire: true, titre: 'Lecture chrono : relis le texte F et bats ton record !' },
        { type: 'number', kind: 'maths', rtl: true, obj: [4, 5], titre: 'مسألة : شعر سلمى',
          consigne: 'طول شعر سلمى {21} م. قصّت منه {6} م و{50} صم، ثمّ نما {1} م و{80} صم. أجيب بالصّنتمتر.',
          question: { q: D_ABORD, opts: ['طول الشّعر في البداية', 'طول الشّعر بعد القصّ', 'الطّول الذي نما'], a: 'طول الشّعر بعد القصّ' },
          note: 'Il faut tout convertir en centimètres avant de calculer : 21 m = 2 100 cm.',
          items: [ { q: '① كم أصبح طول الشّعر بعد القصّ؟', a: 1450, suffix: 'صم' },
                   { q: '② كم أصبح طوله في النّهاية؟', a: 1630, suffix: 'صم' },
                   { q: '③ تريد سلمى شعرًا طوله {20} م. كم صم يجب أن ينمو بعد؟', a: 370, suffix: 'صم' } ],
          solution: '{2100} − {650} = {1450} صم ثمّ {1450} + {180} = {1630} صم ثمّ {2000} − {1630} = {370} صم.' },
        { type: 'choice', kind: 'fr', obj: [11], titre: 'Les homophones de la tour',
          consigne: 'Choisis le bon mot : **a / à**, **et / est**, **son / sont**, **on / ont**.',
          items: [ { q: 'Salma … de très longs cheveux.', opts: ['a', 'à'], a: 'a' },
                   { q: 'Elle regarde les lanternes … la fenêtre.', opts: ['a', 'à'], a: 'à' },
                   { q: 'Mehdi … Salma partent ensemble.', opts: ['et', 'est'], a: 'et' },
                   { q: 'La tour … très haute.', opts: ['et', 'est'], a: 'est' },
                   { q: 'Ses cheveux … magiques.', opts: ['son', 'sont'], a: 'sont' },
                   { q: '… caméléon s\'appelle Pipo.', opts: ['Son', 'Sont'], a: 'Son' },
                   { q: 'Les gardes … perdu la trace de Mehdi.', opts: ['on', 'ont'], a: 'ont' },
                   { q: '… entend une chanson dans la forêt.', opts: ['On', 'Ont'], a: 'On' } ] },
        { type: 'text', kind: 'fr', obj: [12], titre: 'Familles de mots', consigne: 'Écris le **nom** de la même famille.',
          note: 'L\'orthographe compte (accents compris).',
          items: [ { q: 'long → la __', a: ['longueur'], mode: 'nocase', court: true },
                   { q: 'haut → la __', a: ['hauteur', 'hausse'], mode: 'nocase', court: true },
                   { q: 'peindre → la __', a: ['peinture', 'peintre'], mode: 'nocase', court: true },
                   { q: 'coiffer → la __', a: ['coiffure', 'coiffeuse', 'coiffe'], mode: 'nocase', court: true },
                   { q: 'libre → la __', a: ['liberté', 'libération'], mode: 'nocase', court: true } ] },
        { type: 'choice', kind: 'defi', obj: [16, 7], titre: 'Défi : lis jusqu\'au bout',
          consigne: 'Pipo le caméléon change de couleur : il est **vert**, puis **rose**, puis **jaune**, puis il reprend **sa première couleur**.',
          items: [ { q: 'À la fin, Pipo est : …', opts: ['vert', 'rose', 'jaune'], a: 'vert' },
                   { q: 'Combien de fois a-t-il changé de couleur ? …', opts: ['2', '3', '4'], a: '3', note: 'Vert → rose, rose → jaune, jaune → vert : 3 changements. Le vert du début ne compte pas : c\'est la couleur de départ.' } ] }
      ]
    },
    /* ===================== MISSION 3 ===================== */
    {
      id: 3,
      exercices: [
        { type: 'number', kind: 'maths', rtl: true, obj: [4], titre: 'مسائل بالمقلوب',
          consigne: 'أقرأ كلّ مسألة جيّدًا : أحيانًا يجب أن أبحث عن البداية.',
          items: [ { q: 'اشترت آريال مشطًا، فبقي لها {1350} مي. كان معها {5000} مي. ما ثمن المشط؟', a: 3650, suffix: 'مي' },
                   { q: 'بعد أن أعطاها المدرّب تريتون {2500} مي، أصبح مع آريال {4120} مي. كم كان معها قبل ذلك؟', a: 1620, suffix: 'مي' },
                   { q: 'جمعت آريال {2385} صدفة، وجمع فلاوندر عددًا أقلّ منها بـ{640} صدفة. كم صدفة جمعا معًا؟', a: 4130, suffix: 'صدفة', note: 'Piège : Flounder a 2 385 − 640 = 1 745 coquillages ; il faut encore additionner les deux.' } ],
          solution: '{5000} − {1350} = {3650} · {4120} − {2500} = {1620} · {2385} − {640} = {1745} ثمّ {2385} + {1745} = {4130}.' },
        { type: 'number', kind: 'maths', rtl: true, obj: [4, 5], titre: 'مسألة : سوق اللّؤلؤ',
          consigne: 'مع آريال {3} د و{250} مي. اشترت قلادة بـ{1} د و{875} مي، وصدفة بـ{650} مي. ({1} د = {1000} مي)',
          question: { q: 'ماذا يُطلَب منّي في السّؤال ①؟', opts: ['ما بقي لآريال', 'ثمن القلادة والصّدفة معًا', 'ثمن القلادة وحدها'], a: 'ثمن القلادة والصّدفة معًا' },
          items: [ { q: '① كم دفعت آريال في الجملة؟', a: 2525, suffix: 'مي' },
                   { q: '② كم بقي لها؟', a: 725, suffix: 'مي' },
                   { q: '③ تريد أن تشتري مشطًا بـ{800} مي. كم ينقصها؟', a: 75, suffix: 'مي' } ],
          solution: '{1875} + {650} = {2525} مي ثمّ {3250} − {2525} = {725} مي ثمّ {800} − {725} = {75} مي.' },
        { type: 'reading', kind: 'flu', obj: [8], texte: 'G', titre: 'Lecture chrono (1 minute)' },
        { type: 'classify', kind: 'fr', obj: [10], titre: 'Nom, verbe ou adjectif ?', consigne: 'Touche un mot, puis la bonne colonne.',
          cats: ['Nom', 'Verbe', 'Adjectif'],
          items: [ { w: 'sirène', c: 0 }, { w: 'nagent', c: 1 }, { w: 'brillante', c: 2 }, { w: 'coquillage', c: 0 }, { w: 'chantent', c: 1 },
                   { w: 'profond', c: 2 }, { w: 'océan', c: 0 }, { w: 'découvre', c: 1 }, { w: 'curieuse', c: 2 } ] },
        { type: 'choice', kind: 'fr', obj: [10], titre: 'Quelle sorte de phrase ?', consigne: 'Choisis ce qui convient à chaque phrase.',
          items: [ { q: 'Rim rêve de marcher sur la terre. → …', opts: ['déclarative', 'interrogative', 'exclamative', 'impérative'], a: 'déclarative' },
                   { q: 'Où as-tu trouvé cette fourchette ? → …', opts: ['déclarative', 'interrogative', 'exclamative', 'impérative'], a: 'interrogative' },
                   { q: 'Quelle voix magnifique tu as ! → …', opts: ['déclarative', 'interrogative', 'exclamative', 'impérative'], a: 'exclamative' },
                   { q: 'Rentre au stade avant la nuit. → …', opts: ['déclarative', 'interrogative', 'exclamative', 'impérative'], a: 'impérative' },
                   { q: 'Sébastien, ne chante pas si fort. → …', opts: ['déclarative', 'interrogative', 'exclamative', 'impérative'], a: 'impérative', note: 'Piège : c\'est un ordre (impératif), même s\'il finit par un simple point.' } ] },
        { type: 'order', kind: 'fr', obj: [13, 9], titre: 'Remets l\'histoire dans l\'ordre', puce: '📜', vide: 'Range toutes les phrases.',
          consigne: 'Ces phrases racontent une histoire, mais elles sont mélangées. **Touche-les dans le bon ordre.** Les mots « D\'abord, Ensuite, Puis, Enfin » t\'aident.',
          items: ['Ensuite, elle a échangé sa voix contre deux jambes.', 'Il était une fois une petite sirène qui rêvait de la terre.',
                  'Enfin, le gardien a reconnu sa voix et ils sont devenus amis.', 'D\'abord, elle a sauvé un gardien pendant une tempête.',
                  'Puis la sorcière Zahra a pris cette voix pour tromper le gardien.'],
          a: ['Il était une fois une petite sirène qui rêvait de la terre.', 'D\'abord, elle a sauvé un gardien pendant une tempête.',
              'Ensuite, elle a échangé sa voix contre deux jambes.', 'Puis la sorcière Zahra a pris cette voix pour tromper le gardien.',
              'Enfin, le gardien a reconnu sa voix et ils sont devenus amis.'] },
        { type: 'choice', kind: 'en', obj: [15], titre: 'English : under the sea', consigne: 'Choose the right word.',
          items: [ { q: 'Rim lives … the sea.', opts: ['under', 'on'], a: 'under' },
                   { q: 'Fish … swim.', opts: ['can', 'can\'t'], a: 'can' },
                   { q: 'A crab … fly.', opts: ['can', 'can\'t'], a: 'can\'t' },
                   { q: 'Rim\'s hair … red.', opts: ['is', 'are'], a: 'is', car: 'En français, on dit « les cheveux sont ». En anglais, **hair** est au singulier : hair **is**.' },
                   { q: 'Flounder and Sebastian … her friends.', opts: ['is', 'are'], a: 'are' } ] },
        { type: 'paper', kind: 'fr', obj: [13], titre: 'Le message de Rim',
          taches: ['Rim ne peut plus parler ! Sur ton cahier, écris pour elle un message au gardien en **5 phrases** : qui elle est, d\'où elle vient, ce qui lui est arrivé, ce qu\'elle souhaite, et **une question** pour finir.'],
          checklist: ['5 phrases', 'Les 5 idées dans l\'ordre', 'Une vraie question avec « ? »'].concat(MAPA),
          solution: 'Vérifier les 5 idées dans l\'ordre, une vraie question (« Est-ce que… ? » ou sujet inversé), la ponctuation et les accords.' }
      ]
    },
    /* ===================== MISSION 4 ===================== */
    {
      id: 4,
      exercices: [
        { type: 'vertical', kind: 'maths', rtl: true, obj: [2], titre: 'أجمع بالاحتفاظ', consigne: 'أحسب كلّ عمليّة، ثمّ أتثبّت من الطّرح بالجمع.',
          note: 'Pièges : 4 986 + 2 014 = 7 000 et 1 999 + 5 876 enchaînent une retenue dans chaque colonne.',
          items: [ { a: 2758, b: 3469, op: '+', r: 6227 }, { a: 4986, b: 2014, op: '+', r: 7000 },
                   { a: 1999, b: 5876, op: '+', r: 7875 }, { a: 6010, b: 2758, op: '-', r: 3252 } ] },
        { type: 'number', kind: 'maths', rtl: true, obj: [6], titre: '⏰ الوقت', consigne: 'أحوّل إلى الدّقائق.',
          items: [ { q: 'ساعة وربع = __', a: 75, suffix: 'دقيقة' },
                   { q: 'ساعتان إلّا ربعًا = __', a: 105, suffix: 'دقيقة' },
                   { q: 'ثلاثة أرباع السّاعة + نصف ساعة = __', a: 75, suffix: 'دقيقة' },
                   { q: '{90} دقيقة = ساعة و __', a: 30, suffix: 'دقيقة' } ] },
        { type: 'number', kind: 'maths', rtl: true, obj: [6, 4], titre: '⏰ مسألة : قبل منتصف اللّيل',
          consigne: 'بدأ الحفل النّهائيّ على السّاعة {8} مساءً. وصلت نادية بعد ساعة وربع من بداية الحفل، ويجب أن تغادر قبل منتصف اللّيل (السّاعة {12}).',
          question: { q: D_ABORD, opts: ['ساعة بداية الحفل', 'ساعة وصول نادية', 'ساعة منتصف اللّيل'], a: 'ساعة وصول نادية' },
          note: 'De 9 h 15 à minuit : 45 minutes jusqu\'à 10 h, puis 2 heures, soit 165 minutes.',
          items: [ { q: '① وصلت نادية على السّاعة {9} و __ دقيقة.', a: 15 },
                   { q: '② كم دقيقة بقيت لها قبل منتصف اللّيل؟', a: 165, suffix: 'دقيقة' },
                   { q: '③ رقصت مع القائد {3} رقصات، تدوم كلّ رقصة {20} دقيقة. كم دقيقة رقصت؟', a: 60, suffix: 'دقيقة' } ],
          solution: '{8} + ساعة وربع = {9} و{15} دقيقة · من {9} و{15} دقيقة إلى {12} : {165} دقيقة · {20} + {20} + {20} = {60} دقيقة.' },
        { type: 'choice', kind: 'ar', rtl: true, obj: [14], titre: 'العربيّة : أصرّف الفعل « رَقَصَ » في الماضي', consigne: 'أختار الشّكل الصّحيح.',
          items: [ { q: 'أَنَا …', opts: ['رَقَصْتُ', 'رَقَصْتَ', 'رَقَصْنا'], a: 'رَقَصْتُ' },
                   { q: 'هِيَ …', opts: ['رَقَصَ', 'رَقَصَتْ', 'رَقَصْتِ'], a: 'رَقَصَتْ' },
                   { q: 'نَحْنُ …', opts: ['رَقَصْنا', 'رَقَصُوا', 'رَقَصْتُمْ'], a: 'رَقَصْنا' },
                   { q: 'هُمَا (نادية والقائد) …', opts: ['رَقَصا', 'رَقَصَتا', 'رَقَصُوا'], a: 'رَقَصا', note: 'Duel mixte (un garçon et une fille) : forme masculine.' },
                   { q: 'هُنَّ (القائدات) …', opts: ['رَقَصُوا', 'رَقَصْنَ', 'رَقَصَتْ'], a: 'رَقَصْنَ' },
                   { q: 'أَنْتُمْ …', opts: ['رَقَصْتُمْ', 'رَقَصْتُنَّ', 'رَقَصُوا'], a: 'رَقَصْتُمْ' } ] },
        { type: 'choice', kind: 'ar', rtl: true, obj: [14], titre: 'العربيّة : هذا، هذه أم هؤلاء؟', consigne: 'أختار اسم الإشارة المناسب.',
          note: 'هؤلاء s\'emploie pour un pluriel de personnes.',
          items: [ { q: '… الحذاءُ من زجاج.', opts: ['هذا', 'هذه', 'هؤلاء'], a: 'هذا' },
                   { q: '… العربةُ يقطينةٌ سحريّة.', opts: ['هذا', 'هذه', 'هؤلاء'], a: 'هذه' },
                   { q: '… القائداتُ صديقاتُ نادية.', opts: ['هذا', 'هذه', 'هؤلاء'], a: 'هؤلاء' },
                   { q: '… القائدُ يبحثُ عن نادية.', opts: ['هذا', 'هذه', 'هؤلاء'], a: 'هذا' },
                   { q: '… السّاعةُ تدقّ اثنتي عشرة دقّة.', opts: ['هذا', 'هذه', 'هؤلاء'], a: 'هذه' } ] },
        { type: 'reading', kind: 'flu', obj: [8], texte: 'G', relire: true, titre: 'Lecture chrono : relis le texte G et bats ton record !' },
        { type: 'choice', kind: 'fr', obj: [10], titre: 'Le bon temps', consigne: 'Regarde bien **quand** se passe l\'action, puis choisis.',
          items: [ { q: 'Hier, Nadia … au match.', opts: ['va', 'est allée', 'ira'], a: 'est allée' },
                   { q: 'Demain, le gardien … la chaussure à toutes les filles.', opts: ['essayait', 'essaiera', 'a essayé'], a: 'essaiera' },
                   { q: 'Autrefois, Nadia … le ménage tous les jours.', opts: ['faisait', 'fera', 'fais'], a: 'faisait' },
                   { q: 'Maintenant, nous … la fin de l\'histoire.', opts: ['connaissons', 'connaissions', 'connaîtrons'], a: 'connaissons' },
                   { q: 'Minuit sonne en ce moment : les chevaux … des souris.', opts: ['redeviennent', 'redevenaient', 'redeviendront'], a: 'redeviennent' } ] }
      ]
    },
    /* ===================== MISSION 5 ===================== */
    {
      id: 5,
      exercices: [
        { type: 'number', kind: 'maths', rtl: true, obj: [4], titre: 'مسألة على مراحل : رحلة هالة',
          consigne: 'أبحرت هالة في الصّباح {2450} م، وأبحرت في المساء ضِعْفَ ما أبحرته في الصّباح. المسافة من جزيرتها إلى جزيرة يوسف {9000} م.',
          question: { q: D_ABORD, opts: ['المسافة إلى جزيرة يوسف', 'ما أبحرته في المساء', 'ما أبحرته في الصّباح'], a: 'ما أبحرته في المساء' },
          note: 'Piège : « ضِعْف » veut dire « le double » : 2 450 + 2 450.',
          items: [ { q: '① كم مترًا أبحرت في المساء؟', a: 4900, suffix: 'م' },
                   { q: '② كم مترًا أبحرت في اليوم كلّه؟', a: 7350, suffix: 'م' },
                   { q: '③ كم مترًا بقي لها لتصل إلى جزيرة يوسف؟', a: 1650, suffix: 'م' } ],
          solution: '{2450} + {2450} = {4900} م ثمّ {2450} + {4900} = {7350} م ثمّ {9000} − {7350} = {1650} م.' },
        { type: 'number', kind: 'maths', rtl: true, obj: [5], titre: 'الكتل : أحوّل', consigne: 'أحوّل إلى الغرام.',
          items: [ { q: '{3} كغ و{40} غ = __', a: 3040, suffix: 'غ' },
                   { q: 'نصف كغ + {250} غ = __', a: 750, suffix: 'غ' },
                   { q: '{2} كغ − {300} غ = __', a: 1700, suffix: 'غ' },
                   { q: 'ربع كغ = __', a: 250, suffix: 'غ' } ] },
        { type: 'reading', kind: 'flu', obj: [8], texte: 'H', titre: 'Lecture chrono (1 minute)' },
        { type: 'repair', kind: 'fr', obj: [11], titre: 'Le journal de bord de Hela',
          consigne: 'Le journal de bord a pris l\'eau. Chaque phrase cache **1 ou 2 erreurs**. **Touche un mot pour le réparer.**',
          aide: AIDE_MAPA,
          items: [ { s: 'Hela et Youssef navigue sur la mer bleu.', a: 'Hela et Youssef naviguent sur la mer bleue.' },
                   { s: 'Les vagues son très haute aujourd\'hui.', a: 'Les vagues sont très hautes aujourd\'hui.' },
                   { s: 'Le cochon Pua et le coq Coco a peur.', a: 'Le cochon Pua et le coq Coco ont peur.' },
                   { s: 'Grand-mère Salha raconte des histoire ancienne.', a: 'Grand-mère Salha raconte des histoires anciennes.' },
                   { s: 'Elle a trouver le cœur de Tanit.', a: 'Elle a trouvé le cœur de Tanit.' },
                   { s: 'Youssef et elle sont devenu des amis.', a: 'Youssef et elle sont devenus des amis.' } ] },
        { type: 'choice', kind: 'ev', rtl: true, obj: [17], titre: 'الإيقاظ العلميّ : حيوانات المحيط', consigne: 'أختار الجواب الصّحيح.',
          items: [ { q: 'يتنفّس الحوت الأزرق بـ…', opts: ['الرّئتين', 'الغلاصم'], a: 'الرّئتين', note: 'Piège : la baleine vit dans l\'eau mais respire avec des poumons.' },
                   { q: 'تتنفّس سمكة القرش بـ…', opts: ['الرّئتين', 'الغلاصم'], a: 'الغلاصم' },
                   { q: 'السّلحفاة البحريّة حيوان …', opts: ['ولود', 'بيوض'], a: 'بيوض' },
                   { q: 'الدّلفين حيوان …', opts: ['ولود', 'بيوض'], a: 'ولود', note: 'Le dauphin est un mammifère : il allaite son petit.' },
                   { q: 'للأخطبوط … أذرع.', opts: ['ستّ', 'ثماني', 'عشر'], a: 'ثماني' } ] },
        { type: 'paper', kind: 'maths', rtl: true, obj: [4], titre: 'أخترع مسألة',
          taches: ['على كرّاسي : أكتب مسألة بمرحلتين عن رحلة هالة، أضع فيها معطًى لا فائدة منه، ثمّ أحلّها بعمليّتين وأجيب بجملة.'],
          checklist: ['مسألة بمرحلتين', 'معطًى لا فائدة منه', 'عمليّتان صحيحتان', 'جواب بجملة'],
          solution: 'مثال : جمعت هالة {350} صدفة يوم السّبت و{275} صدفة يوم الأحد، وعمرها {16} سنة. أعطت يوسف {200} صدفة. كم بقي لها؟ {350} + {275} = {625} ثمّ {625} − {200} = {425}. الجواب : بقي لهالة {425} صدفة. (العمر معطًى لا فائدة منه.)' },
        { type: 'choice', kind: 'fr', obj: [12], titre: 'Sens propre ou sens figuré ?', consigne: 'Le mot en gras est-il employé au sens propre ou au sens figuré ?',
          items: [ { q: 'Hela a un **cœur de lion**. → …', opts: ['sens propre', 'sens figuré'], a: 'sens figuré' },
                   { q: 'Le lion a un gros **cœur** qui bat vite. → …', opts: ['sens propre', 'sens figuré'], a: 'sens propre' },
                   { q: 'Les yeux de Salha **pétillent** de malice. → …', opts: ['sens propre', 'sens figuré'], a: 'sens figuré' },
                   { q: 'L\'océan **dévore** la plage. → …', opts: ['sens propre', 'sens figuré'], a: 'sens figuré' },
                   { q: 'La pirogue **flotte** sur l\'eau. → …', opts: ['sens propre', 'sens figuré'], a: 'sens propre' } ] }
      ]
    },
    /* ===================== MISSION 6 ===================== */
    {
      id: 6,
      exercices: [
        { type: 'reading', kind: 'flu', obj: [8], texte: 'H', relire: true, titre: 'Lecture chrono : relis le texte H et bats ton record !' },
        { type: 'choice', kind: 'fr', obj: [9], titre: 'Lis l\'histoire, puis réfléchis', histoire: HISTOIRE_BELLE,
          consigne: 'Lis toute l\'histoire. Les réponses ne sont pas écrites telles quelles : il faut les **déduire**.',
          items: [ { q: 'Quand Dorra « ouvre de grands yeux », elle ressent : …', opts: ['de la peur', 'de l\'émerveillement', 'de la colère'], a: 'de l\'émerveillement' },
                   { q: '« Tout cela est à toi » : « cela », ce sont : …', opts: ['la cheminée', 'les livres de la bibliothèque', 'les griffes de la petite Farah'], a: 'les livres de la bibliothèque', preuve: 'Dorra entre dans la grande bibliothèque du stade. Des milliers de livres montent jusqu\'au plafond.' },
                   { q: 'Pourquoi la petite Farah repose-t-elle son livre ? …', opts: ['Il est trop lourd.', 'Ses griffes abîment les pages.', 'Elle n\'aime pas lire.'], a: 'Ses griffes abîment les pages.' },
                   { q: 'Pourquoi Dorra propose-t-elle de lire une histoire ? …', opts: ['Pour aider la petite Farah, qui n\'arrive pas à lire seule.', 'Parce qu\'elle s\'ennuie.', 'Parce que la petite Farah le lui ordonne.'], a: 'Pour aider la petite Farah, qui n\'arrive pas à lire seule.', preuve: 'la petite Farah essaie de tourner les pages d\'un autre livre, mais ses petits doigts déchirent le papier. La petite Farah soupire et repose le livre.' },
                   { q: 'Que montre la dernière phrase ? …', opts: ['La petite Farah est fatiguée.', 'La petite Farah devient plus douce grâce à Dorra.', 'La petite Farah va s\'endormir.'], a: 'La petite Farah devient plus douce grâce à Dorra.', preuve: 'La petite Farah s\'assoit à côté d\'elle, pour la première fois sans grogner.' } ] },
        { type: 'choice', kind: 'fr', obj: [10], titre: 'Qui est le sujet ?', consigne: 'Trouve le **sujet** du verbe. Attention, il n\'est pas toujours au début !',
          items: [ { q: '« Chaque soir, Dorra lit un livre. » Le sujet de « lit » : …', opts: ['Chaque soir', 'Dorra', 'un livre'], a: 'Dorra' },
                   { q: '« Près de la cheminée dort Lumière. » Le sujet de « dort » : …', opts: ['la cheminée', 'Lumière', 'Près'], a: 'Lumière', note: 'Sujet inversé : il est placé après le verbe.' },
                   { q: '« Les tasses et la théière chantent. » Le sujet : …', opts: ['Les tasses', 'la théière', 'Les tasses et la théière'], a: 'Les tasses et la théière' },
                   { q: '« Elle les range sur l\'étagère. » Le sujet : …', opts: ['Elle', 'les', 'l\'étagère'], a: 'Elle' } ] },
        { type: 'choice', kind: 'fr', obj: [10], titre: 'Conjugaison au présent', consigne: 'Choisis la bonne forme du verbe au **présent**.',
          items: [ { q: 'Vous … des livres. (lire)', opts: ['lisez', 'lise', 'lirez'], a: 'lisez' },
                   { q: 'Ils … beaucoup de livres. (avoir)', opts: ['ont', 'on', 'sont'], a: 'ont' },
                   { q: 'Nous … à la bibliothèque. (aller)', opts: ['allons', 'allez', 'vont'], a: 'allons' },
                   { q: 'Tu … tes devoirs. (faire)', opts: ['fais', 'fait', 'faites'], a: 'fais' },
                   { q: 'Dorra et son père … au village. (venir)', opts: ['vient', 'viennent', 'venons'], a: 'viennent' },
                   { q: 'Je … une histoire. (dire)', opts: ['dis', 'dit', 'disons'], a: 'dis' } ] },
        { type: 'number', kind: 'maths', rtl: true, obj: [3], titre: 'الأعداد النّاقصة', consigne: 'أجد العدد النّاقص.',
          items: [ { q: '{3500} + __ = {6000}', a: 2500, ltr: true },
                   { q: '__ − {1250} = {2750}', a: 4000, ltr: true },
                   { q: '{9000} − __ = {4567}', a: 4433, ltr: true },
                   { q: '{4} × {25} = __', a: 100, ltr: true },
                   { q: '{7} × __ = {56}', a: 8, ltr: true } ] },
        { type: 'number', kind: 'maths', rtl: true, obj: [4, 3], titre: 'مسألة : مكتبة الملعب',
          consigne: 'في مكتبة الملعب {4} رفوف، وعلى كلّ رفّ {250} كتابًا. أهدت درّة {375} كتابًا لمدرسة القرية، ثمّ اشترى الوحش {1200} كتاب جديد لمكتبة الملعب.',
          question: { q: D_ABORD, opts: ['عدد الكتب التي أهدتها درّة', 'عدد الكتب في المكتبة في البداية', 'عدد الكتب الجديدة'], a: 'عدد الكتب في المكتبة في البداية' },
          items: [ { q: '① كم كتابًا كان في المكتبة في البداية؟', a: 1000, suffix: 'كتاب' },
                   { q: '② كم كتابًا بقي بعد الهديّة؟', a: 625, suffix: 'كتاب' },
                   { q: '③ كم كتابًا أصبح في المكتبة في النّهاية؟', a: 1825, suffix: 'كتاب' } ],
          solution: '{250} + {250} + {250} + {250} = {1000} (أو {4} × {250}) ثمّ {1000} − {375} = {625} ثمّ {625} + {1200} = {1825}.' },
        { type: 'select', kind: 'defi', obj: [16, 10], titre: 'Défi consigne',
          consigne: 'Touche **seulement** les verbes conjugués au **passé composé**.',
          words: ['a lu', 'lisait', 'est partie', 'lira', 'ont chanté', 'chante', 'sommes allés', 'avait'],
          a: ['a lu', 'est partie', 'ont chanté', 'sommes allés'],
          note: 'Piège : « lisait » et « avait » sont à l\'imparfait, « lira » au futur.' },
        { type: 'paper', kind: 'fr', obj: [13], titre: 'Ta bibliothèque magique',
          taches: ['Sur ton cahier, décris en **5 phrases** la bibliothèque de tes rêves.', 'Utilise au moins **3 adjectifs** et écris **une phrase au futur** (par exemple : « Un jour, je lirai… »).'],
          checklist: ['5 phrases', 'Au moins 3 adjectifs', 'Une phrase au futur'].concat(MAPA),
          solution: 'Compter les adjectifs avec elle, vérifier le verbe au futur (terminaison -rai, -ras, -ra…) et relire avec MAPA.' }
      ]
    },
    /* ===================== MISSION 7 ===================== */
    {
      id: 7,
      exercices: [
        { type: 'number', kind: 'maths', rtl: true, obj: [7], titre: 'المتتاليات', consigne: 'أجد العدد الموالي في كلّ متتالية.',
          note: 'Règles : +7 · ×2 · −75 · +1, +2, +3, +4, +5 · −1 111.',
          items: [ { q: '{5}, {12}, {19}, {26}, __', a: 33, ltr: true },
                   { q: '{3}, {6}, {12}, {24}, __', a: 48, ltr: true },
                   { q: '{1000}, {925}, {850}, {775}, __', a: 700, ltr: true },
                   { q: '{2}, {3}, {5}, {8}, {12}, __', a: 17, ltr: true },
                   { q: '{9876}, {8765}, {7654}, __', a: 6543, ltr: true } ] },
        { type: 'number', kind: 'maths', rtl: true, obj: [4, 3], titre: 'مسألة : أساور سارة',
          consigne: 'صنعت سارة {4} أساور لزيكو. في كلّ سوار {25} خرزة زرقاء و{15} خرزة حمراء.',
          question: { q: D_ABORD, opts: ['عدد الأساور', 'عدد الخرز في سوار واحد', 'عدد الخرز الأحمر في سوار'], a: 'عدد الخرز في سوار واحد' },
          items: [ { q: '① كم خرزة في سوار واحد؟', a: 40, suffix: 'خرزة' },
                   { q: '② كم خرزة في الأساور الأربعة؟', a: 160, suffix: 'خرزة' },
                   { q: '③ كان مع سارة علبة فيها {200} خرزة. كم خرزة بقيت في العلبة؟', a: 40, suffix: 'خرزة' } ],
          solution: '{25} + {15} = {40} ثمّ {40} + {40} + {40} + {40} = {160} (أو {4} × {40}) ثمّ {200} − {160} = {40}.' },
        { type: 'reading', kind: 'flu', obj: [8], texte: 'I', titre: 'Lecture chrono (1 minute)' },
        { type: 'number', kind: 'maths', rtl: true, obj: [7, 3], titre: 'ألغاز زيكو', consigne: 'أفكّر جيّدًا ثمّ أجيب.',
          items: [ { q: 'أنا عدد من رقمين. مجموع رقميّ {9}، ورقم عشراتي أكبر من رقم وحداتي بـ{5}. من أنا؟ __', a: 72, note: '7 + 2 = 9 et 7 − 2 = 5.' },
                   { q: 'لزيكو {6} أطراف : ساقان وأربع أذرع. كم طرفًا لـ{5} مخلوقات مثل زيكو؟ __', a: 30 },
                   { q: 'في السّفينة الفضائيّة {24} مقعدًا في {4} صفوف متساوية. كم مقعدًا في كلّ صفّ؟ __', a: 6 },
                   { q: 'رانيا أكبر من سارة بـ{13} سنة. كم يكون عمر رانيا عندما يكون عمر سارة {10} سنوات؟ __', a: 23, note: 'L\'écart d\'âge ne change jamais.' } ] },
        { type: 'choice', kind: 'ar', rtl: true, obj: [14], titre: 'العربيّة : المفرد والمثنّى والجمع', consigne: 'أختار الشّكل الصّحيح.',
          items: [ { q: 'المثنّى من « سفينة » : …', opts: ['سفينتان', 'سُفُن', 'سفينات'], a: 'سفينتان' },
                   { q: 'الجمع من « كوكب » : …', opts: ['كوكبان', 'كواكب', 'كوكبات'], a: 'كواكب' },
                   { q: 'الجمع من « صديقة » : …', opts: ['صديقتان', 'صديقات', 'أصدقاء'], a: 'صديقات' },
                   { q: '… الكوكبان بعيدان.', opts: ['هذا', 'هذان', 'هاتان'], a: 'هذان' },
                   { q: '… البنتان صديقتان.', opts: ['هذان', 'هاتان', 'هؤلاء'], a: 'هاتان' } ] },
        { type: 'choice', kind: 'en', obj: [15], titre: 'English : Zico can…', consigne: 'Choose the right word.',
          items: [ { q: 'Zico … four arms.', opts: ['has got', 'have got'], a: 'has got' },
                   { q: 'Sarra and Rania … sisters.', opts: ['is', 'are'], a: 'are' },
                   { q: '… there a spaceship? Yes, there is.', opts: ['Is', 'Are'], a: 'Is' },
                   { q: 'Zico can … very fast.', opts: ['run', 'runs'], a: 'run', note: 'After « can », no « s ».' },
                   { q: 'I … a blue robot!', opts: ['am not', 'is not', 'are not'], a: 'am not' } ] },
        { type: 'choice', kind: 'defi', obj: [7, 16], titre: 'Défi logique',
          consigne: 'Sarra, Rania et Zico mangent chacun un fruit différent : une banane, un ananas ou une mangue. **Sarra ne mange pas l\'ananas.** **Zico mange la banane.**',
          items: [ { q: 'Sarra mange : …', opts: ['la banane', 'l\'ananas', 'la mangue'], a: 'la mangue' },
                   { q: 'Rania mange : …', opts: ['la banane', 'l\'ananas', 'la mangue'], a: 'l\'ananas' } ] }
      ]
    },
    /* ===================== MISSION 8 ===================== */
    {
      id: 8,
      exercices: [
        { type: 'number', kind: 'maths', rtl: true, obj: [5, 4], titre: 'مسألة : حساء لينا',
          consigne: 'لتحضير الحساء، تحتاج لينا إلى {750} غ من الخضر، و{1} كغ و{250} غ من الدّجاج، و{500} غ من الأرزّ.',
          question: { q: D_ABORD, opts: ['ما يتّسع له القِدر', 'كتلة المكوّنات كلّها', 'كتلة الأرزّ'], a: 'كتلة المكوّنات كلّها' },
          items: [ { q: '① كم غرامًا تزن المكوّنات كلّها؟', a: 2500, suffix: 'غ' },
                   { q: '② يتّسع قِدر لينا لـ{3} كغ. كم غرامًا يمكن أن تضيف بعد؟', a: 500, suffix: 'غ' },
                   { q: '③ تبيع لينا الصّحن بـ{2} د و{500} مي. ما ثمن بيع {3} صحون بالملّيم؟', a: 7500, suffix: 'مي' } ],
          solution: '{750} + {1250} + {500} = {2500} غ ثمّ {3000} − {2500} = {500} غ ثمّ {2500} + {2500} + {2500} = {7500} مي.' },
        { type: 'vertical', kind: 'maths', rtl: true, obj: [2], titre: 'حسابات المطعم', consigne: 'أحسب كلّ عمليّة، ثمّ أتثبّت من الطّرح بالجمع.',
          items: [ { a: 8030, b: 4675, op: '-', r: 3355 }, { a: 5600, b: 2984, op: '-', r: 2616 }, { a: 4567, b: 3456, op: '+', r: 8023 } ] },
        { type: 'reading', kind: 'flu', obj: [8], texte: 'I', relire: true, titre: 'Lecture chrono : relis le texte I et bats ton record !' },
        { type: 'choice', kind: 'fr', obj: [12], titre: 'Synonymes, contraires et sens', consigne: 'Choisis la bonne réponse.',
          items: [ { q: 'Un synonyme de « délicieux » : …', opts: ['savoureux', 'dégoûtant', 'salé'], a: 'savoureux' },
                   { q: 'Le contraire de « généreux » : …', opts: ['avare', 'gentil', 'riche'], a: 'avare' },
                   { q: 'Le contraire de « allumer » : …', opts: ['éteindre', 'brûler', 'ouvrir'], a: 'éteindre' },
                   { q: 'Un synonyme de « rapidement » : …', opts: ['vite', 'lentement', 'souvent'], a: 'vite' },
                   { q: '« Lina a un cœur d\'or » veut dire qu\'elle est : …', opts: ['riche', 'très généreuse', 'malade'], a: 'très généreuse' } ] },
        { type: 'text', kind: 'fr', obj: [12], titre: 'Le préfixe magique',
          consigne: 'Écris le **contraire** en ajoutant un préfixe (**in-**, **im-**, **il-**, **mé-**), ou le mot qui veut dire « faire à nouveau » (**re-**).',
          items: [ { q: 'possible → __', a: ['impossible'], mode: 'nocase', court: true },
                   { q: 'content → __', a: ['mécontent'], mode: 'nocase', court: true },
                   { q: 'lisible → __', a: ['illisible'], mode: 'nocase', court: true },
                   { q: 'patient → __', a: ['impatient'], mode: 'nocase', court: true },
                   { q: 'faire à nouveau → __', a: ['refaire'], mode: 'nocase', court: true } ] },
        { type: 'classify', kind: 'ev', rtl: true, obj: [17], titre: 'الإيقاظ العلميّ : أصنّف الأغذية', consigne: 'ألمس الغذاء ثمّ العمود المناسب.',
          cats: ['أغذية البناء', 'أغذية الطّاقة', 'أغذية الوقاية'],
          items: [ { w: 'اللّحم', c: 0 }, { w: 'البيض', c: 0 }, { w: 'السّمك', c: 0 }, { w: 'الأرزّ', c: 1 }, { w: 'الخبز', c: 1 },
                   { w: 'العسل', c: 1 }, { w: 'البرتقال', c: 2 }, { w: 'الجزر', c: 2 }, { w: 'التّفّاح', c: 2 } ] },
        { type: 'paper', kind: 'fr', obj: [13], titre: 'La recette de Lina',
          taches: ['Sur ton cahier, écris la recette de ton plat préféré : d\'abord la **liste des ingrédients** (avec les quantités), puis **4 étapes** qui commencent par un verbe à l\'impératif (Coupe, Mélange, Verse…).'],
          checklist: ['Liste des ingrédients avec quantités', '4 étapes', 'Verbes à l\'impératif'].concat(MAPA),
          solution: 'Vérifier les quantités (g, kg, verres…), l\'ordre logique des étapes et l\'impératif (« Coupe » sans s pour les verbes en -er).' }
      ]
    },
    /* ===================== MISSION 9 ===================== */
    {
      id: 9,
      exercices: [
        { type: 'reading', kind: 'flu', obj: [8], texte: 'J', titre: 'Lecture chrono (1 minute)' },
        { type: 'number', kind: 'maths', rtl: true, obj: [1], titre: 'أعداد الملعب', consigne: 'أكتب العدد بالأرقام.',
          note: 'Pièges : 14 centaines = 1 400 ; dans 3 470 il y a 347 dizaines ; « trois mille neuf » s\'écrit 3 009.',
          items: [ { q: '{6} آلاف و{14} مئة و{5} وحدات = __', a: 7405 },
                   { q: '{58} مئة = __', a: 5800 },
                   { q: 'كم عشرة في العدد {3470}؟ __', a: 347 },
                   { q: 'العدد الزّوجيّ الذي يأتي مباشرة بعد {4998} : __', a: 5000 },
                   { q: 'ثلاثة آلاف وتسعة = __', a: 3009 } ] },
        { type: 'choice', kind: 'maths', rtl: true, obj: [1, 5, 6], titre: 'أقارن', consigne: 'أختار العلامة المناسبة : > أو < أو =', labels: COMPARER,
          items: [ { q: '{4} آلاف و{5} مئات … {4050}', opts: ['>', '<', '='], a: '>', obj: [1] },
                   { q: '{3} م … {300} صم', opts: ['>', '<', '='], a: '=', obj: [5] },
                   { q: '{2} كغ … {1999} غ', opts: ['>', '<', '='], a: '>', obj: [5] },
                   { q: 'ساعتان … {150} دقيقة', opts: ['>', '<', '='], a: '<', obj: [6] },
                   { q: '{7} د … {6999} مي', opts: ['>', '<', '='], a: '>', obj: [5] } ] },
        { type: 'choice', kind: 'ar', rtl: true, obj: [14], titre: 'العربيّة : التّاء واللّام', consigne: 'أختار الجواب الصّحيح.',
          items: [ { q: 'القائد… مريم', opts: ['ة', 'ت'], a: 'ة' },
                   { q: 'ركب… مريم البساط.', opts: ['ة', 'ت'], a: 'ت' },
                   { q: 'في الغرف… مصباح سحريّ.', opts: ['ة', 'ت'], a: 'ة' },
                   { q: 'في كلمة « الشّمس » اللّام …', opts: ['تُنطق', 'لا تُنطق'], a: 'لا تُنطق' },
                   { q: 'في كلمة « القمر » اللّام …', opts: ['تُنطق', 'لا تُنطق'], a: 'تُنطق' } ] },
        { type: 'number', kind: 'maths', rtl: true, obj: [6, 4], titre: 'مسألة : البساط السّحريّ',
          consigne: 'طار إسكندر ومريم على البساط السّحريّ من السّاعة {7} و{45} دقيقة إلى السّاعة {9} و{15} دقيقة. يقطع البساط {1500} م في كلّ ربع ساعة.',
          question: { q: D_ABORD, opts: ['ساعة الانطلاق', 'مدّة الرّحلة', 'المسافة في كلّ ربع ساعة'], a: 'مدّة الرّحلة' },
          items: [ { q: '① كم دقيقة دامت الرّحلة؟', a: 90, suffix: 'دقيقة' },
                   { q: '② كم ربع ساعة في هذه الرّحلة؟', a: 6 },
                   { q: '③ كم مترًا قطع البساط؟', a: 9000, suffix: 'م' } ],
          solution: 'من {7} و{45} إلى {9} و{15} : {90} دقيقة = {6} أرباع ساعة · {1500} × {6} = {9000} م.' },
        { type: 'select', kind: 'defi', obj: [16, 1], titre: 'Défi consigne',
          consigne: 'Touche les nombres **pairs** plus grands que **500**, **sauf** ceux qui se terminent par **0**.',
          words: ['512', '846', '300', '498', '1000', '734', '520', '999', '678'],
          a: ['512', '846', '734', '678'],
          note: 'Pièges : 520 et 1 000 se terminent par 0 ; 498 est plus petit que 500 ; 999 est impair.' },
        { type: 'choice', kind: 'en', obj: [15], titre: 'English : Meriem\'s palace', consigne: 'Choose the right word.',
          items: [ { q: 'This is … tiger.', opts: ['Meriem\'s', 'Jasmines'], a: 'Meriem\'s' },
                   { q: 'How many rooms … there?', opts: ['is', 'are'], a: 'are' },
                   { q: 'Skander … got a monkey.', opts: ['has', 'have'], a: 'has' },
                   { q: 'Meriem … the magic carpet.', opts: ['like', 'likes'], a: 'likes' },
                   { q: 'They … in a palace.', opts: ['live', 'lives'], a: 'live' } ] }
      ]
    },
    /* ===================== MISSION 10 ===================== */
    {
      id: 10,
      exercices: [
        { type: 'reading', kind: 'flu', obj: [8], texte: 'J', relire: true, titre: 'Lecture chrono : bats ton record sur le texte J !' },
        { type: 'vertical', kind: 'maths', rtl: true, obj: [2], titre: 'الامتحان النّهائيّ ①', consigne: 'أحسب ثمّ أتثبّت.',
          items: [ { a: 9004, b: 5678, op: '-', r: 3326 }, { a: 6789, b: 2345, op: '+', r: 9134 } ] },
        { type: 'number', kind: 'maths', rtl: true, obj: [4, 5], titre: 'الامتحان النّهائيّ ② : الأوسمة',
          consigne: 'لحفل الملعب، اشترت {6} قائدات وسامًا لكلّ واحدة بـ{1250} مي للتّاج، ودفعن ورقة بـ{10} د.',
          question: { q: D_ABORD, opts: ['ثمن الوسام الواحد', 'ثمن الأوسمة كلّها', 'عدد القائدات'], a: 'ثمن الأوسمة كلّها' },
          items: [ { q: '① كم مي ثمن الأوسمة كلّها؟', a: 7500, suffix: 'مي' },
                   { q: '② كم مي أرجع البائع؟', a: 2500, suffix: 'مي' },
                   { q: '③ أرادت كلّ قائدة أن تشتري أيضًا شريطًا بـ{450} مي. كم مي ينقص المال المُرجَع لشراء الأشرطة كلّها؟', a: 200, suffix: 'مي' } ],
          solution: '{6} × {1250} = {7500} مي ثمّ {10000} − {7500} = {2500} مي ثمّ {6} × {450} = {2700} مي و{2700} − {2500} = {200} مي.' },
        { type: 'number', kind: 'maths', rtl: true, obj: [7, 6, 4], titre: 'الامتحان النّهائيّ ③ : آخر الألغاز', consigne: 'أفكّر جيّدًا ثمّ أجيب.',
          items: [ { q: 'يدوم الحفل {3} ساعات، وبدأ على السّاعة {6} و{30} دقيقة. ينتهي على السّاعة __ و{30} دقيقة.', a: 9, obj: [6] },
                   { q: 'أنا عدد زوجيّ بين {40} و{50}، وأنا في جدول ضرب {7}. من أنا؟ __', a: 42, obj: [7], note: '42 et 49 sont dans la table de 7 ; seul 42 est pair.' },
                   { q: 'في الحفل {8} طاولات، حول كلّ طاولة {6} كراسٍ. جاء {50} ضيفًا. كم ضيفًا سيبقى واقفًا؟ __', a: 2, obj: [4] } ] },
        { type: 'repair', kind: 'fr', obj: [11], titre: 'L\'invitation au match',
          consigne: 'L\'invitation est pleine de fautes. Chaque phrase cache **1 ou 2 erreurs**. **Touche un mot pour le réparer.**',
          aide: AIDE_MAPA,
          items: [ { s: 'Les capitaine sont invitée au match.', a: 'Les capitaines sont invitées au match.' },
                   { s: 'Le gardien et Nadia danse toute la nuit.', a: 'Le gardien et Nadia dansent toute la nuit.' },
                   { s: 'Ils ont mangé des gâteaux délicieu.', a: 'Ils ont mangé des gâteaux délicieux.' },
                   { s: 'Nour a chanter une chanson magnifique.', a: 'Nour a chanté une chanson magnifique.' },
                   { s: 'Les tenue de Dorra et de Rim brille.', a: 'Les tenues de Dorra et de Rim brillent.' } ] },
        { type: 'choice', kind: 'fr', obj: [10, 11], titre: 'Le grand quiz de grammaire', consigne: 'Choisis la bonne réponse.',
          items: [ { q: 'Dans « Les capitaines dansent », « dansent » est : …', opts: ['un nom', 'un verbe', 'un adjectif'], a: 'un verbe', obj: [10] },
                   { q: 'Au futur, « nous (chanter) » devient : …', opts: ['chanterons', 'chantons', 'chantions'], a: 'chanterons', obj: [10] },
                   { q: 'Le pluriel de « un bijou » : …', opts: ['des bijous', 'des bijoux'], a: 'des bijoux', obj: [11] },
                   { q: 'Le pluriel de « un cheval » : …', opts: ['des chevals', 'des chevaux'], a: 'des chevaux', obj: [11] },
                   { q: 'Elle (aller) à la fête, au passé composé : …', opts: ['est allée', 'a allé', 'est allé'], a: 'est allée', obj: [10, 11] } ] },
        { type: 'paper', kind: 'fr', obj: [13], titre: 'L\'invitation au grand match',
          taches: ['Sur ton cahier, écris l\'invitation au grand match royal en **6 phrases** : qui invite, qui est invité, quand, où, ce qu\'on y fera, et une formule pour finir.',
                   'Utilise **D\'abord**, **Ensuite**, **Enfin** et au moins **une phrase au futur**.'],
          checklist: ['6 phrases', 'Qui, quand, où, quoi', 'D\'abord, Ensuite, Enfin', 'Une phrase au futur'].concat(MAPA),
          solution: 'Vérifier les informations (qui, quand, où, quoi), les connecteurs, le futur et la relecture MAPA.' }
      ]
    }
  ];

  /* Compétences testées : les attendus de 3e année à un niveau exigeant. nature : C connaissance,
   * P procédure, A attention, L lecture de consigne, F fluence, R raisonnement. Les numéros
   * restent stables : la sauvegarde et le tableau de bord du parent s'y réfèrent. */
  const OBJECTIFS = [
    { id: 1,  domaine: 'Maths',    nature: 'C',     priorite: 'haute',   titre: 'Nombres jusqu\'à 9 999 : valeur des chiffres, décomposer, comparer', routine: 'Pièges : centaines ou dizaines « en trop » (14 centaines, 23 dizaines).' },
    { id: 2,  domaine: 'Maths',    nature: 'P',     priorite: 'haute',   titre: 'Opérations posées à plusieurs retenues, y compris à travers les zéros, avec la preuve', routine: 'Soustractions du type 7 002 − 2 486, preuve par l\'addition.' },
    { id: 3,  domaine: 'Maths',    nature: 'C+R',   priorite: 'moyenne', titre: 'Calcul réfléchi : nombre manquant, multiplication, partage', routine: 'Opérations à trous et petits problèmes de multiplication.' },
    { id: 4,  domaine: 'Maths',    nature: 'C+L+R', priorite: 'haute',   titre: 'Problèmes à plusieurs étapes, données inutiles, problèmes « à l\'envers »', routine: 'Mini-question « Qu\'est-ce qu\'on te demande ? » avant chaque problème.' },
    { id: 5,  domaine: 'Maths',    nature: 'C',     priorite: 'haute',   titre: 'Mesures : longueurs, masses et monnaie, avec conversions', routine: 'm, dm, cm · kg, g · dinars et millimes.' },
    { id: 6,  domaine: 'Maths',    nature: 'C',     priorite: 'moyenne', titre: 'Heures et durées : trouver une heure de fin ou une durée', routine: 'Quarts d\'heure, passage d\'une heure à l\'autre.' },
    { id: 7,  domaine: 'Maths',    nature: 'R',     priorite: 'moyenne', titre: 'Logique : suites de nombres et énigmes', routine: 'Trouver la règle cachée et la vérifier sur chaque terme.' },
    { id: 8,  domaine: 'Français', nature: 'F',     priorite: 'haute',   titre: 'Lire à voix haute avec fluidité (75 mots par minute, puis 90 en fin d\'année)', routine: 'Une minute de lecture chronométrée à chaque mission.' },
    { id: 9,  domaine: 'Français', nature: 'C+L',   priorite: 'haute',   titre: 'Comprendre finement un texte : déduire, retrouver l\'ordre du récit', routine: 'Questions dont la réponse n\'est pas écrite telle quelle.' },
    { id: 10, domaine: 'Français', nature: 'C',     priorite: 'haute',   titre: 'Grammaire et conjugaison : classes de mots, sujet, temps des verbes', routine: 'Sujet inversé, présent des verbes irréguliers, futur, imparfait, passé composé.' },
    { id: 11, domaine: 'Français', nature: 'C+A',   priorite: 'haute',   titre: 'Orthographe : mots à retenir, accords et homophones', routine: 'Accords à distance, a/à, et/est, son/sont, on/ont.' },
    { id: 12, domaine: 'Français', nature: 'C',     priorite: 'moyenne', titre: 'Vocabulaire : familles, préfixes, synonymes, contraires, sens figuré', routine: 'Mots à écrire sans faute, accents compris.' },
    { id: 13, domaine: 'Français', nature: 'P',     priorite: 'moyenne', titre: 'Écrire un texte organisé et ponctué', routine: 'Remettre un récit en ordre, puis écrire sur le cahier (vérification du parent).' },
    { id: 14, domaine: 'Arabe',    nature: 'C',     priorite: 'moyenne', titre: 'Arabe : conjugaison, singulier, duel et pluriel, démonstratifs, orthographe', routine: 'هما، هنّ، أنتم · هذان، هاتان، هؤلاء · ة / ت · اللّام الشّمسيّة.' },
    { id: 15, domaine: 'Anglais',  nature: 'C',     priorite: 'basse',   titre: 'Anglais : be, have got, can, there is / there are', routine: 'Phrases courtes à compléter.' },
    { id: 16, domaine: 'Méthode',  nature: 'L+A',   priorite: 'haute',   titre: 'Lire toute la consigne et déjouer les pièges (sauf, seulement, pas)', routine: 'Défis consigne et lecture de chaque consigne à voix haute.' },
    { id: 17, domaine: 'Éveil',    nature: 'C',     priorite: 'basse',   titre: 'Éveil : respiration, reproduction et alimentation', routine: 'Classer et justifier.' }
  ];

  // Compétence travaillée [domaine, savoir-faire], affichée sur chaque exercice et utilisée par l'évaluation
  // de la zone parent (moteur-missions/competences.js) : par objectif, ou propre à un exercice (« mission.exercice »).
  const COMPETENCES = {
    obj: {
      1: ['ma.nombres', 'Lire, écrire et décomposer un nombre à 4 chiffres'], 2: ['ma.pose', 'Additionner et soustraire avec retenue'], 3: ['ma.mental', 'Trouver un nombre manquant, multiplier, partager'],
      4: ['ma.problemes', 'Résoudre un problème à plusieurs étapes'], 5: ['ma.mesures', 'Convertir et comparer des mesures'], 6: ['ma.temps', 'Calculer une heure ou une durée'],
      7: ['ma.logique', 'Trouver une règle cachée'], 8: ['fr.voix', 'Lire de façon fluide'], 9: ['fr.lire', 'Comprendre une histoire et déduire'],
      10: ['fr.gram', 'Analyser les mots de la phrase'], 11: ['fr.ortho', 'Accords et homophones'], 12: ['fr.voc', 'Familles, contraires et sens des mots'],
      13: ['fr.ecrire', 'Écrire un texte organisé'], 14: ['ar.gram', 'Singulier, duel et pluriel'], 15: ['en.phrases', 'Construire une phrase en anglais'],
      16: ['me.consignes', 'Lire toute la consigne'], 17: ['ev.vivant', 'Connaître les animaux']
    },
    ex: {
      '2.1': ['ma.mesures', 'Convertir des longueurs'], '2.2': ['ma.mesures', 'Comparer et ranger des longueurs'], '3.4': ['fr.gram', 'Reconnaître nom, verbe et adjectif'],
      '3.5': ['fr.gram', 'Reconnaître le type de phrase'], '3.6': ['fr.lire', 'Remettre un récit dans l\'ordre'], '4.1': ['ma.pose', 'Additionner avec retenue'],
      '4.4': ['ar.conj', 'Conjuguer au passé'], '4.5': ['ar.gram', 'Choisir le bon démonstratif'], '4.7': ['fr.conj', 'Reconnaître passé, présent et futur'],
      '5.2': ['ma.mesures', 'Convertir des masses'], '6.3': ['fr.gram', 'Trouver le sujet'], '6.4': ['fr.conj', 'Conjuguer au présent'],
      '8.6': ['ev.corps', 'Classer les aliments'], '9.4': ['ar.ortho', 'Écrire le tāʾ, lire le lām']
    }
  };

  // Prénoms remplacés par ceux que le parent saisit. Dans les missions, seul le prénom de l'héroïne change : les autres
  // sont des personnages de l'histoire. Dans l'entraînement (habillage.sed), ils jouent de simples camarades.
  const DISTRIBUTION = [
    { id: 'heros', fr: 'Sandra', ar: 'ساندرا', genre: 'f', heros: true }, { id: 'ami1', fr: 'Skander', ar: 'عزيز', genre: 'm', missions: false }, { id: 'ami2', fr: 'Youssef', ar: 'يوسف', genre: 'm', missions: false },
    { id: 'ami3', fr: 'Zico', ar: 'زيكو', genre: 'm', missions: false }, { id: 'ami4', fr: 'Mehdi', ar: 'مهدي', genre: 'm', missions: false }, { id: 'amie1', fr: 'Lina', ar: 'لينا', genre: 'f', missions: false }
  ];

  /* ============ LE PARCOURS : la classe, puis les défis ============
   * CLASSE : les 10 missions de Skander, habillées par assembler.sh (habillage-missions.sed). Une correction faite chez lui
   * profite donc ici. Absentes quand on lit ce fichier seul, pour le cahier des défis. */
  const CLASSE = window.AGENT_DATA, LECONS = {};
  if (CLASSE) {
    const GUIDES = ['jasmine', 'vaiana', 'tiana', 'cendrillon', 'raiponce', 'stitch', 'rim', 'belle', 'nour', 'stitch'];
    // Objectif de la classe → compétence d'ici.
    const VERS = { 1: 2, 2: 5, 3: 4, 4: 8, 5: 11, 6: 16, 7: 13, 8: 2, 9: 10, 10: 9, 11: 12, 12: 6, 13: 11, 14: 15, 15: 14, 16: 17 }, vers = L => [...new Set(L.map(o => VERS[o]))];
    CLASSE.MISSIONS.forEach((m, i) => {
      const id = 100 + m.id; // les numéros 1 à 10 sont pris par les défis dans les sauvegardes
      m.exercices.forEach((ex, k) => {
        const K = CLASSE.COMPETENCES, propre = K.ex[`${m.id}.${k + 1}`] || (ex.obj.length === 1 && !(ex.items || []).some(it => it.obj) && K.obj[ex.obj[0]]);
        if (propre) COMPETENCES.ex[`${id}.${k + 1}`] = propre;
        ex.obj = vers(ex.obj); (ex.items || []).forEach(it => { if (it.obj) it.obj = vers(it.obj); });
      });
      Object.assign(m, { id, guide: GUIDES[i], camarades: true });
    });
    Object.entries(CLASSE.TEXTES).forEach(([k, t]) => { TEXTES[k] = Object.assign(t, { camarades: true }); });
    Object.entries(CLASSE.LECONS).forEach(([k, l]) => { LECONS[k] = Object.assign(l, { obj: VERS[l.obj] }); });
    MISSIONS.forEach(m => { m.partie = 1; });
    MISSIONS.unshift(...CLASSE.MISSIONS);
  }
  // Bandes dessinées à lire et à jouer (dossier bd/ du pack, sources dans bd-sources/).
  const BD = { 'bd-diademe': { titre: 'Le diadème disparu', sous: 'é ou er, son ou sont', page: 'bd/diademe.html', pdf: 'bd/diademe.pdf' },
    'bd-match': { titre: 'Le match des mots', sous: 'être et avoir, est ou et, a ou à', page: 'bd/match-des-mots.html', pdf: 'bd/match-des-mots.pdf' } };

  window.AGENT_DATA = { BD, DISTRIBUTION, TEXTES, EQUIPE, REGLES, GRADES, MISSIONS, OBJECTIFS, COMPETENCES, LECONS, THEME };
})();
