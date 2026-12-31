/*
 * La Capitaine Sandra en arabe, quand le parent choisit l'arabe comme langue de l'application : thème, missions, équipe,
 * grades, règles, objectifs et compétences. Le contenu des exercices garde sa langue (celle de la matière).
 * Clé : la phrase française du pack ou du thème, telle quelle. Vocabulaire : manuels du CNP
 * (referentiel-tunisie-primaire/lexique-tunisien.json). L'entraînement : trimestre-langue-ar.js du pack de Skander.
 */
(function () {
  'use strict';
  const L = window.AGENT_LANGUES || (window.AGENT_LANGUES = {});
  L.ar = Object.assign(L.ar || {}, {
    // Page et en-tête
    
    
    
    
    
    
    
    // Thème
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    // Les deux parties du parcours
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    // Règles et grades
    
    
    
    
    
    
    
    
    // Équipe
    
    
    
    
    
    
    
    
    'Hela': 'هالة',
    
    'Dorra': 'درّة',
    
    
    
    
    
    
    
    // Missions
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    'Mini-soucoupe': 'الصّحن الطّائر الصّغير',
    
    'Le restaurant de Lina': 'مطعم لينا',
    'Cuillère en or': 'الملعقة الذّهبيّة',
    
    
    'Lampe magique': 'المصباح السّحريّ',
    
    
    
    
    // Notes au parent
    'Pièges : les zéros au milieu (7 002, 9 000, 8 105) obligent à enchaîner plusieurs retenues.': 'فخاخ : الأصفار في الوسط (7 002، 9 000، 8 105) تفرض عدّة زيادات متتالية.',
    'Piège : le nombre de fenêtres (24) est une donnée inutile. La question ③ se résout « à l\'envers ».': 'فخّ : عدد النّوافذ (24) معطى غير مفيد. والسّؤال ③ يُحلّ بالرّجوع إلى الوراء.',
    'Pièges : 15 unités font 1 dizaine et 5 unités ; 23 dizaines font 230 ; « chiffres différents » interdit 9 999 et 1 000.': 'فخاخ : 15 آحادًا هي عشرة و5 آحاد ؛ 23 عشرة هي 230 ؛ «أرقام مختلفة» تمنع 9 999 و1 000.',
    'Piège : neige, glaçon, igloo et pingouin sont froids mais contiennent un g.': 'فخّ : neige, glaçon, igloo, pingouin كلمات باردة لكن فيها حرف g.',
    'Pièges : 2 m 5 cm = 205 cm (pas 25) ; 4 dm 12 cm = 52 cm ; 80 dm = 800 cm.': 'فخاخ : 2 م و5 صم = 205 صم (لا 25) ؛ 4 دسم و12 صم = 52 صم ؛ 80 دسم = 800 صم.',
    'Il faut tout convertir en centimètres avant de calculer : 21 m = 2 100 cm.': 'يجب تحويل كلّ شيء إلى الصّنتمتر قبل الحساب : 21 م = 2 100 صم.',
    'L\'orthographe compte (accents compris).': 'الرّسم مهمّ (ومعه علامات النّبر).',
    'Pièges : 4 986 + 2 014 = 7 000 et 1 999 + 5 876 enchaînent une retenue dans chaque colonne.': 'فخاخ : \u20664 986 + 2 014 = 7 000\u2069 و\u20661 999 + 5 876\u2069 فيهما احتفاظ في كلّ منزلة.',
    'De 9 h 15 à minuit : 45 minutes jusqu\'à 10 h, puis 2 heures, soit 165 minutes.': 'من السّاعة 9 و15 دقيقة إلى منتصف اللّيل : 45 دقيقة إلى السّاعة 10، ثمّ ساعتان، أي 165 دقيقة.',
    'هؤلاء s\'emploie pour un pluriel de personnes.': 'هؤلاء تُستعمل لجمع الأشخاص.',
    'Piège : « ضِعْف » veut dire « le double » : 2 450 + 2 450.': 'فخّ : «ضِعْف» تعني مرّتين نفس العدد : \u20662 450 + 2 450\u2069.',
    'Piège : « lisait » et « avait » sont à l\'imparfait, « lira » au futur.': 'فخّ : « lisait » و « avait » في imparfait، و « lira » في المستقبل.',
    'Règles : +7 · ×2 · −75 · +1, +2, +3, +4, +5 · −1 111.': 'القواعد : \u2066+7 · ×2 · −75 · +1, +2, +3, +4, +5 · −1 111\u2069.',
    'Pièges : 14 centaines = 1 400 ; dans 3 470 il y a 347 dizaines ; « trois mille neuf » s\'écrit 3 009.': 'فخاخ : 14 مائة = 1 400 ؛ في 3 470 توجد 347 عشرة ؛ «ثلاثة آلاف وتسعة» تُكتب 3 009.',
    'Pièges : 520 et 1 000 se terminent par 0 ; 498 est plus petit que 500 ; 999 est impair.': 'فخاخ : 520 و1 000 ينتهيان بـ 0 ؛ 498 أصغر من 500 ؛ 999 عدد فرديّ.',
    'After « can », no « s ».': 'بعد can، لا نضيف s.',
    // Objectifs
    'Méthode': 'المنهجيّة',
    'Nombres jusqu\'à 9 999 : valeur des chiffres, décomposer, comparer': 'الأعداد إلى 9 999 : قيمة الأرقام والتّفكيك والمقارنة',
    'Pièges : centaines ou dizaines « en trop » (14 centaines, 23 dizaines).': 'فخاخ : مئات أو عشرات زائدة (14 مائة، 23 عشرة).',
    'Opérations posées à plusieurs retenues, y compris à travers les zéros, avec la preuve': 'عمليّات بعدّة احتفاظات، حتّى مع الأصفار، مع التّثبّت',
    'Soustractions du type 7 002 − 2 486, preuve par l\'addition.': 'عمليّات طرح مثل \u20667 002 − 2 486\u2069، والتّثبّت بالجمع.',
    'Calcul réfléchi : nombre manquant, multiplication, partage': 'الحساب المفكَّر فيه : العدد النّاقص والضّرب والتّوزيع',
    'Opérations à trous et petits problèmes de multiplication.': 'عمليّات بفراغات ومسائل ضرب قصيرة.',
    'Problèmes à plusieurs étapes, données inutiles, problèmes « à l\'envers »': 'مسائل ذات مراحل، ومعطيات غير مفيدة، ومسائل نحلّها بالرّجوع إلى الوراء',
    'Mini-question « Qu\'est-ce qu\'on te demande ? » avant chaque problème.': 'سؤال قصير «ما المطلوب منك؟» قبل كلّ مسألة.',
    'Mesures : longueurs, masses et monnaie, avec conversions': 'القيس : الأطوال والكتل والنّقود، مع التّحويل',
    'm, dm, cm · kg, g · dinars et millimes.': 'م، دسم، صم · كغ، غ · الدّنانير والملّيمات.',
    'Heures et durées : trouver une heure de fin ou une durée': 'السّاعات والمدد : إيجاد ساعة النّهاية أو المدّة',
    'Quarts d\'heure, passage d\'une heure à l\'autre.': 'أرباع السّاعة والمرور من ساعة إلى أخرى.',
    'Logique : suites de nombres et énigmes': 'المنطق : سلاسل الأعداد والألغاز',
    'Trouver la règle cachée et la vérifier sur chaque terme.': 'إيجاد القاعدة الخفيّة والتّثبّت منها مع كلّ عدد.',
    'Lire à voix haute avec fluidité (75 mots par minute, puis 90 en fin d\'année)': 'القراءة الجهريّة بطلاقة (75 كلمة في الدّقيقة، ثمّ 90 في آخر السّنة)',
    'Une minute de lecture chronométrée à chaque mission.': 'دقيقة من القراءة الموقّتة في كلّ مهمّة.',
    'Comprendre finement un texte : déduire, retrouver l\'ordre du récit': 'فهم نصّ فهمًا دقيقًا : الاستنتاج وإيجاد ترتيب الأحداث',
    'Questions dont la réponse n\'est pas écrite telle quelle.': 'أسئلة جوابها غير مكتوب كما هو.',
    'Grammaire et conjugaison : classes de mots, sujet, temps des verbes': 'التّراكيب والصّرف (بالفرنسيّة) : أنواع الكلمات والفاعل وأزمنة الأفعال',
    'Sujet inversé, présent des verbes irréguliers, futur, imparfait, passé composé.': 'تأخير الفاعل، والأفعال الشّاذّة في الحاضر، و futur و imparfait و passé composé.',
    'Orthographe : mots à retenir, accords et homophones': 'الرّسم (بالفرنسيّة) : الكلمات المحفوظة والمطابقة والكلمات المتشابهة نطقًا',
    'Accords à distance, a/à, et/est, son/sont, on/ont.': 'المطابقة عن بعد، a/à, et/est, son/sont, on/ont.',
    'Vocabulaire : familles, préfixes, synonymes, contraires, sens figuré': 'المعجم (بالفرنسيّة) : العائلات والسّوابق والمرادفات والأضداد والمعنى المجازيّ',
    'Mots à écrire sans faute, accents compris.': 'كلمات تُكتب دون خطأ، مع علامات النّبر.',
    'Écrire un texte organisé et ponctué': 'كتابة نصّ مرتّب ومنقَّط',
    'Remettre un récit en ordre, puis écrire sur le cahier (vérification du parent).': 'ترتيب أحداث حكاية، ثمّ الكتابة على الكرّاس (يتثبّت منها الوليّ).',
    'Arabe : conjugaison, singulier, duel et pluriel, démonstratifs, orthographe': 'العربيّة : الصّرف، والمفرد والمثنّى والجمع، وأسماء الإشارة، والرّسم',
    'Anglais : be, have got, can, there is / there are': 'الإنقليزيّة : be, have got, can, there is / there are',
    'Phrases courtes à compléter.': 'جمل قصيرة للإكمال.',
    'Lire toute la consigne et déjouer les pièges (sauf, seulement, pas)': 'قراءة التّعليمة كاملة وتجنّب الفخاخ (إلّا، فقط، لا)',
    'Défis consigne et lecture de chaque consigne à voix haute.': 'تحدّيات التّعليمة، وقراءة كلّ تعليمة بصوت مرتفع.',
    'Éveil : respiration, reproduction et alimentation': 'الإيقاظ العلميّ : التّنفّس والتّكاثر والتّغذية',
    'Classer et justifier.': 'التّصنيف والتّعليل.',
    // Compétences
    'Additionner et soustraire avec retenue': 'الجمع والطّرح بالاحتفاظ والزّيادة',
    'Trouver un nombre manquant, multiplier, partager': 'إيجاد عدد ناقص والضّرب والتّوزيع',
    'Convertir et comparer des mesures': 'تحويل الأقيسة ومقارنتها',
    'Calculer une heure ou une durée': 'حساب ساعة أو مدّة',
    'Trouver une règle cachée': 'إيجاد قاعدة خفيّة',
    'Lire de façon fluide': 'القراءة بطلاقة',
    'Analyser les mots de la phrase': 'تحليل كلمات الجملة',
    'Accords et homophones': 'المطابقة والكلمات المتشابهة نطقًا',
    'Familles, contraires et sens des mots': 'العائلات والأضداد ومعاني الكلمات',
    'Écrire un texte organisé': 'كتابة نصّ مرتّب',
    'Singulier, duel et pluriel': 'المفرد والمثنّى والجمع',
    'Construire une phrase en anglais': 'بناء جملة بالإنقليزيّة',
    'Lire toute la consigne': 'قراءة التّعليمة كاملة',
    'Connaître les animaux': 'معرفة الحيوانات',
    'Convertir des longueurs': 'تحويل الأطوال',
    'Comparer et ranger des longueurs': 'مقارنة الأطوال وترتيبها',
    'Reconnaître nom, verbe et adjectif': 'التّعرّف على الاسم والفعل والصّفة',
    'Reconnaître le type de phrase': 'التّعرّف على نوع الجملة',
    'Remettre un récit dans l\'ordre': 'ترتيب أحداث حكاية',
    'Conjuguer au passé': 'التّصريف في الماضي',
    'Convertir des masses': 'تحويل الكتل',
    'Trouver le sujet': 'إيجاد الفاعل',
    'Conjuguer au présent': 'التّصريف في الحاضر',
    'Classer les aliments': 'تصنيف الأغذية',
    'Écrire le tāʾ, lire le lām': 'رسم التّاء وقراءة اللّام',
    // Entraînement : les défis d'anglais de ce pack
    'Write the missing word or the question. Écris le mot qui manque ou la question complète.': 'Write the missing word or the question. أكتب الكلمة النّاقصة أو السّؤال كاملًا.',
    'Écris le verbe en -ing. Attention à l\'orthographe !': 'أكتب الفعل بـ ing-. انتبهي إلى الكتابة!',
    'C\'est l\'heure de dormir. Good n__!': 'حان وقت النّوم. Good n__!',
    'C\'est un crayon. Ce sont des gommes. → …': 'هذا قلم رصاص. هذه ممحاوات. ← …',
    'Ce sont des livres. → …': 'هذه كتب. ← …',
    'Il y a **un seul** stade : There **is**.': 'يوجد ملعب **واحد** : There **is**.',
    'Il y en a **plusieurs** (three) : There **are**.': 'يوجد **أكثر من واحد** (three) : There **are**.',
    'En français, on dit « les cheveux sont ». En anglais, **hair** est au singulier : hair **is**.': 'كلمة **hair** (الشّعر) مفرد بالإنجليزيّة : hair **is**.',
    'Ce n\'est pas une règle. → …': 'هذه ليست مسطرة. ← …',
    'Je n\'ai pas de vélo. → …': 'ليس عندي درّاجة. ← …',
    'Un oiseau sait voler mais ne sait pas lire. A bird …': 'العصفور يستطيع الطّيران ولا يستطيع القراءة. A bird …',
    'Le chat est derrière la porte. The cat is … the door.': 'القطّ وراء الباب. The cat is … the door.',
    'Quel groupe de mots est dans le bon ordre ? …': 'أيّ مجموعة كلمات مرتّبة ترتيبًا صحيحًا؟ …'
  });
})();
