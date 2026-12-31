/*
 * « Mes défis » (defis.js) en arabe. Fichier à part : langue-ar.js est aussi emprunté par le pack de Baya.
 */
(function () {
  'use strict';
  const L = window.AGENT_LANGUES || (window.AGENT_LANGUES = {});
  L.ar = Object.assign(L.ar || {}, {
    // Mes défis (defis.js)
    'pour finir': 'في الختام',
    '🕵️ Mes missions': '🕵️ مهمّاتي',
    'le programme de l\'année': 'برنامج السّنة',
    'La carte des missions': 'خريطة المهمّات',
    '🏆 Mes défis': '🏆 تحدّياتي',
    'Les défis de l\'agent': 'تحدّيات العميل',
    'Carte des 10 missions de défis': 'خريطة مهمّات التّحدّي العشر',
    'Bravo, Agent Skander ! Les défis sont ouverts : 10 missions plus difficiles t\'attendent. 🏆': 'أحسنت أيّها العميل إسكندر ! انفتحت التّحدّيات : 10 مهمّات أصعب في انتظارك. 🏆',
    'Les défis s\'ouvrent quand tes 10 premières missions sont terminées.': 'تنفتح التّحدّيات عندما تُنهي مهمّاتك العشر الأولى.',
    'pour avoir terminé les 10 missions, puis relevé les 10 défis<br>avec intelligence, patience et vérification !': 'لأنّك أنهيت المهمّات العشر، ثمّ رفعت التّحدّيات العشرة<br>بذكاء وصبر وتثبّت !',
    'Agent d\'élite': '[عميل|عميلة] النّخبة',
    'La patinoire de glace': 'حلبة التّزلّج',
    'Agent Skander, la patinoire de Nour fond à vue d\'œil ! Pour la sauver, il me faut des calculs parfaits… et vérifiés. Ce sont tes défis : montre ce que tu sais faire.': 'أيّها العميل إسكندر، حلبة نور تذوب أمام أعيننا ! لإنقاذها أحتاج إلى حساب دقيق ومتثبَّت منه. هذه تحدّياتك : أرني ما تستطيع.',
    'Cristal d\'agent': 'بلّورة العميل',
    'La tour d\'observation': 'برج المراقبة',
    'Skander, je suis tout en haut de la tour d\'observation. Pour me rejoindre, il faut mesurer au centimètre près. Attention aux pièges !': 'إسكندر، أنا في أعلى برج المراقبة. لتصل إليّ يجب أن تقيس بدقّة الصّنتمتر. احذر الفخاخ !',
    'Longue-vue': 'منظار',
    'La mission sous-marine': 'المهمّة تحت الماء',
    'Plonge avec moi, Skander ! Les problèmes du lagon sont pleins de pièges. Parfois, il faut même remonter le temps pour trouver le départ.': 'اغطس معي يا إسكندر ! مسائل البحيرة مليئة بالفخاخ. أحيانًا يجب أن ترجع في الزّمن لتجد البداية.',
    'Masque de plongée': 'قناع الغوص',
    'Le match de minuit': 'مباراة منتصف اللّيل',
    'Le match commence, Skander ! Nous devons rentrer avant minuit, pas une minute de plus. Aide-moi à calculer les heures sans te tromper.': 'المباراة تبدأ يا إسكندر ! يجب أن نرجع قبل منتصف اللّيل، لا دقيقة بعده. ساعدني على حساب الأوقات دون خطأ.',
    'Montre de précision': 'ساعة دقيقة',
    'Cap sur l\'océan': 'إلى المحيط',
    'Cap sur l\'océan, Skander ! Les distances sont longues et les problèmes ont plusieurs étapes. Un bon capitaine garde le cap jusqu\'à la dernière question.': 'إلى المحيط يا إسكندر ! المسافات طويلة والمسائل ذات مراحل. القائد الجيّد يحافظ على وجهته إلى آخر سؤال.',
    'La bibliothèque secrète': 'المكتبة السّرّيّة',
    'Bienvenue aux archives, Skander ! Ici, on lit entre les lignes : les réponses ne sont pas écrites telles quelles, il faut réfléchir comme un détective.': 'مرحبًا بك في الأرشيف يا إسكندر ! هنا نقرأ ما بين السّطور : الأجوبة غير مكتوبة كما هي، يجب أن تفكّر كمحقّق.',
    'Clé des archives': 'مفتاح الأرشيف',
    'La planète du robot Zico': 'كوكب الرّوبوت زيكو',
    'Skander, le robot Zico a mélangé tous les nombres de mon vaisseau ! Retrouve les règles cachées et résous mes énigmes sans te faire piéger.': 'إسكندر، الرّوبوت زيكو خلط كلّ أعداد مركبتي ! اكتشف القواعد المخفيّة وحلّ ألغازي دون أن تقع في الفخّ.',
    'Ce soir, Lina ouvre son restaurant, Skander ! Il faut peser, compter l\'argent et écrire la recette. Un bon agent vérifie tout deux fois.': 'هذا المساء تفتح لينا مطعمها يا إسكندر ! يجب أن نزن ونعدّ النّقود ونكتب الوصفة. العميل الجيّد يتثبّت من كلّ شيء مرّتين.',
    'La grande ville': 'المدينة الكبيرة',
    'Monte sur le tapis volant, Skander ! Dans la grande ville, les nombres sont immenses et les pièges se cachent partout. Ouvre grand les yeux.': 'اصعد على البساط الطّائر يا إسكندر ! في المدينة الكبيرة الأعداد ضخمة والفخاخ في كلّ مكان. افتح عينيك جيّدًا.',
    'La grande finale': 'النّهائيّ الكبير',
    'La grande finale, Skander ! Toute l\'équipe compte sur toi. Montre que tu mérites la coupe des champions.': 'النّهائيّ الكبير يا إسكندر ! كلّ الفريق يعوّل عليك. أثبت أنّك تستحقّ كأس الأبطال.',
    'Coupe des champions': 'كأس الأبطال'
  });
})();
