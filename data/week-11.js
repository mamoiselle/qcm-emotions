window.QCM_BANK = (window.QCM_BANK || []).concat([
  {
    id: "w11-q01",
    week: 11,
    lesson: "S10",
    topic: "Asymétrie d'apprentissage (biais de positivité)",
    source: "student",
    question: "On apprend mieux quand :",
    options: [
      "on s'attend à recevoir une récompense et qu'on l'obtient",
      "on s'attend à recevoir une récompense et on ne l'obtient pas",
      "on ne s'attend pas à recevoir une récompense et on en reçoit une",
      "on ne s'attend pas à recevoir une récompense et on n'en reçoit pas"
    ],
    correct: [2],
    explanation: "Recevoir une récompense inattendue produit une erreur de prédiction positive (résultat meilleur qu'attendu). Or on apprend plus fortement des erreurs de prédiction positives que des négatives (α+ > α-) : c'est l'asymétrie d'apprentissage, ou biais de positivité.",
    distractors: {
      "0": "Résultat conforme à l'attente : erreur de prédiction nulle, donc pas de mise à jour, pas d'apprentissage.",
      "1": "C'est une erreur de prédiction négative (moins bien qu'attendu). Elle produit un apprentissage, mais plus faible (α- < α+).",
      "3": "Résultat conforme à l'attente : erreur de prédiction nulle, rien à mettre à jour."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 6 et 13",
    status: "ok",
    nuance: "",
    note: "Pas de clé proposée. Question à l'origine en puces, lettres A à D attribuées dans l'ordre."
  },
  {
    id: "w11-q02",
    week: 11,
    lesson: "S10",
    topic: "Définition de l'erreur de prédiction",
    source: "student",
    question: "Dans le modèle RW, l'erreur de prédiction correspond à :",
    options: [
      "La différence entre la valeur obtenue et l'action optimale",
      "La différence entre la récompense maximale possible et ce qui est obtenu",
      "La différence entre la récompense observée et la récompense attendue",
      "La différence entre l'action idéale et l'action choisie"
    ],
    correct: [2],
    explanation: "Modèle de Rescorla-Wagner (RW) : PEt = Rt - Vt, c'est-à-dire la récompense observée (outcome R) moins la valeur attendue (V). La valeur est ensuite mise à jour : V(t+1) = Vt + α × PEt.",
    distractors: {
      "0": "Le modèle ne compare pas une valeur à une action « optimale » : il compare ce qui est obtenu à ce qui était attendu.",
      "1": "Le point de comparaison est la récompense attendue (prédite), pas la récompense maximale possible.",
      "3": "L'erreur de prédiction porte sur les résultats (récompenses), pas sur des actions."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 6 et 10",
    status: "ok",
    nuance: "",
    note: "Pas de clé proposée. Question à l'origine en puces, lettres A à D attribuées dans l'ordre. Orthographe corrigée (optimale, maximale, obtenu, récompense, choisie)."
  },
  {
    id: "w11-q03",
    week: 11,
    lesson: "S10",
    topic: "Définition de l'erreur de prédiction",
    source: "student",
    question: "Suite aux erreurs de prédiction, nous pouvons observer une mise à jour :",
    options: [
      "du modèle interne",
      "de la récompense",
      "de la prédiction elle-même",
      "il n'y a aucune mise à jour suite à une erreur de prédiction"
    ],
    correct: [0, 2],
    explanation: "Les erreurs de prédiction sont des signaux de surprise qui servent à mettre à jour les modèles internes (diapo 6). Concrètement, c'est la prédiction qui est mise à jour : « mise à jour de la prédiction / apprentissage » (diapo 6, 2e partie ; Rescorla-Wagner, diapo 10). A et C sont donc justes.",
    distractors: {
      "1": "La récompense est le résultat obtenu dans l'environnement ; elle n'est pas modifiée par l'agent. Ce qui change, c'est la valeur attendue (la prédiction).",
      "3": "C'est l'inverse : la mise à jour n'a lieu que s'il y a une erreur de prédiction. Quand le résultat correspond à la prédiction, celle-ci reste inchangée."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 6 et 10",
    status: "ok",
    nuance: "",
    note: "Pas de clé proposée. Deux réponses justes (A et C). Question à l'origine en puces. Orthographe corrigée dans la question (« Suite aux erreurs de prédiction »)."
  },
  {
    id: "w11-q04",
    week: 11,
    lesson: "S10",
    topic: "Rescorla-Wagner et taux d'apprentissage",
    source: "student",
    question: "Le taux d'apprentissage dans RW :",
    options: [
      "détermine à quel point l'agent utilise l'erreur de prédiction pour mettre à jour l'apprentissage",
      "détermine à quel point l'agent a la capacité d'apprendre",
      "ne peut se mesurer",
      "est fixe pour un seul et même individu"
    ],
    correct: [0],
    explanation: "Définition du cours : le taux d'apprentissage (α) détermine à quel point l'agent utilise l'erreur de prédiction pour mettre à jour l'apprentissage de la valeur. Il varie entre 0 (pas d'intégration de la PE) et 1 (intégration immédiate).",
    distractors: {
      "1": "α ne mesure pas une capacité générale à apprendre : il règle la vitesse à laquelle l'erreur de prédiction est intégrée. Un α élevé n'est d'ailleurs pas toujours bénéfique (diapo 11).",
      "2": "C'est un paramètre libre : on ne le connaît pas a priori, mais on l'estime à partir du comportement des participants (transcription du 30/11, 16:36).",
      "3": "Un même individu peut avoir des taux différents selon la valence de l'erreur (α+ et α-, diapo 13), et les taux estimés varient selon l'environnement (stable ou volatil, diapo 14)."
    },
    ref: "Erreurs de prédiction (Stussi), diapo 11 ; transcription du 30/11 (16:36)",
    status: "ok",
    nuance: "D se discute : dans le modèle de Rescorla-Wagner de base, α est un paramètre constant pour un agent. Mais le cours montre qu'un même individu a des taux différents selon la valence de l'erreur (α+, α-) et selon l'environnement (stable ou volatil). A est la définition du cours, donc la meilleure réponse.",
    note: "Pas de clé proposée. Question à l'origine en puces, lettres A à D attribuées dans l'ordre. Orthographe corrigée."
  },
  {
    id: "w11-q05",
    week: 11,
    lesson: "S10",
    topic: "Erreurs de prédiction et bonheur (Rutledge)",
    source: "student",
    question: "Les erreurs de prédiction récompense :",
    options: [
      "produisent les plus grands changements de bonheur momentané",
      "produisent les plus grands changements de tristesse momentanée",
      "ne produisent pas d'émotion",
      "aucune de ces réponses n'est vraie"
    ],
    correct: [0],
    explanation: "Rutledge et al. (2014) : parmi le gain certain, la valeur attendue et l'erreur de prédiction récompense (RPE = gain - valeur attendue), c'est la RPE qui produit les plus grands changements de bonheur momentané. Résultat répliqué en ligne sur plus de 18 000 participants.",
    distractors: {
      "1": "L'étude mesure le bonheur momentané (« How happy are you at this moment? »), pas la tristesse. Une RPE négative fait baisser le bonheur, mais le cours ne parle pas de « tristesse momentanée ».",
      "2": "Les erreurs de prédiction peuvent susciter des émotions et influencer nos états affectifs (conclusion du cours, diapo 27).",
      "3": "Faux, puisque A est juste."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 22-24",
    status: "ok",
    nuance: "",
    note: "Pas de clé proposée. Question à l'origine en puces, lettres A à D attribuées dans l'ordre. Orthographe corrigée."
  },
  {
    id: "w11-q06",
    week: 11,
    lesson: "S11",
    topic: "Musique et mémoire",
    source: "student",
    question: "L'effet de la musique sur la mémoire",
    options: [
      "Est uniforme",
      "Dépend du type de musique",
      "Est le même chez les musiciens et non-musiciens"
    ],
    correct: [1],
    explanation: "Les effets de la musique sur la mémoire ne sont pas uniformes. Justel et al. (diapo 32) : le bruit blanc améliore le rappel des images positives, alors que la musique stimulante (Haydn) améliore le rappel des images négatives, avec un effet plus fort chez les musiciens. La musique de fond (diapo 39) a un effet généralement négatif sur la mémoire, plus négatif avec paroles qu'en version instrumentale : l'effet dépend donc du type de musique.",
    distractors: {
      "0": "C'est l'inverse : l'effet varie selon le type de stimulation, la valence du matériel à retenir et le profil des participants.",
      "2": "L'effet de la musique sur la mémoire émotionnelle est plus fort chez les musiciens (diapo 32)."
    },
    ref: "Musique, émotions, apprentissages (Filippa), diapos 32 et 39",
    status: "ok",
    nuance: "« Type de musique » vient de la diapo 39 (avec ou sans paroles). La diapo 32 (Justel) montre surtout que l'effet dépend de la valence des images et qu'il est plus fort chez les musiciens : le bruit blanc améliore le rappel des images positives, la musique stimulante celui des images négatives.",
    note: ""
  },
  {
    id: "w11-q07",
    week: 11,
    lesson: "S11",
    topic: "Mythes : l'effet Mozart",
    source: "student",
    question: "Qu'est-ce que l'« effet Mozart » et que ressort-il des résultats de la recherche à son sujet ?",
    options: [
      "L'affirmation selon laquelle écouter Mozart augmente durablement le quotient intellectuel (QI) global, une affirmation confirmée par des études contrôlées.",
      "L'affirmation selon laquelle écouter Mozart améliore temporairement les capacités visuo-spatiales, une affirmation qui n'est pas spécifique à Mozart, car l'effet peut être reproduit avec une musique joyeuse et dynamique, mais pas avec une musique triste.",
      "L'affirmation selon laquelle une musique triste améliore les capacités visuo-spatiales à plus long terme qu'une musique rythmée, une affirmation confirmée par Schellenberg et ses collaborateurs."
    ],
    correct: [1],
    explanation: "Effet Mozart (Rauscher, Shaw & Ky, 1993) : écouter Mozart améliorerait temporairement les habiletés visuo-spatiales. Le cours le présente avec un point d'interrogation, parmi les « mythes » : l'effet n'est pas spécifique à Mozart, il se reproduit avec une musique joyeuse et dynamique, mais pas avec une musique triste (Schellenberg et al., 2007).",
    distractors: {
      "0": "L'effet annoncé est temporaire et visuo-spatial, pas une hausse durable du QI global. Et il n'est pas confirmé tel quel.",
      "2": "C'est l'inverse : la musique triste ne reproduit pas l'effet ; c'est la musique joyeuse et dynamique qui le reproduit."
    },
    ref: "Musique, émotions, apprentissages (Filippa), diapo 27",
    status: "ok",
    nuance: "",
    note: "Pas de clé proposée. Question à l'origine en puces, lettres A à C attribuées dans l'ordre."
  },
  {
    id: "w11-q08",
    week: 11,
    lesson: "S11",
    topic: "Étudier la relation musique-émotions",
    source: "student",
    question: "La relation entre la musique et les émotions peut être étudiée via (plusieurs réponses possibles) :",
    options: [
      "Les expressions faciales et gestuelles",
      "Les mouvements oculaires et la dilatation des pupilles",
      "L'expression vocale",
      "Les changements physiologiques",
      "Les réactions hormonales"
    ],
    correct: [0, 2, 3],
    explanation: "Le cours présente trois voies pour étudier la relation entre musique et émotions : (1) les expressions faciales et gestuelles (les yeux, le visage et les gestes, statiques et dynamiques) ; (2) l'expression vocale (les productions vocales émotionnelles mesurées en termes acoustiques) ; (3) les changements physiologiques (tremblements, transpiration, rythme cardiaque, mesurables par IRM, EEG ou ECG).",
    distractors: {
      "1": "Absent de la diapo 9 en tant que tel. Piège : la carte « expressions faciales » mentionne « les yeux », et la dilatation des pupilles est en réalité une réponse physiologique (connaissance générale). Mais elle n'est pas listée dans le cours.",
      "4": "Les hormones apparaissent seulement comme mécanismes possibles des effets de la musique (baisse du cortisol, dopamine, diapos 23 et 27), pas comme méthode d'étude listée sur la diapo 9."
    },
    ref: "Musique, émotions, apprentissages (Filippa), diapo 9",
    status: "disputed",
    nuance: "",
    note: "Réponse la plus probable : A, C et D, les trois catégories de la diapo 9 (clé proposée confirmée sur ce point). B et E peuvent se défendre hors du cours : la dilatation des pupilles est une mesure physiologique classique et les hormones changent avec les émotions. Si une version de l'examen n'a qu'une seule bonne réponse, choisir celle qui reprend les trois catégories de la diapo."
  },
  {
    id: "w11-q09",
    week: 11,
    lesson: "S11",
    topic: "Musique, mouvement, attention et mémoire (études)",
    source: "student",
    question: "Quelle affirmation concernant les effets de la musique est incorrecte ?",
    options: [
      "L'association entre la musique et le mouvement varie selon les facteurs culturels (Sievers et al., 2012).",
      "L'écoute de musique préférée peut avoir des effets positifs sur l'attention (Mendes et al., 2021).",
      "Les effets de la musique sur la mémoire ne sont pas uniformes : ils dépendent notamment du type de musique, de sa valence émotionnelle et du contexte (Justel et al.).",
      "L'effet de priming sémantique observé dans la musique est similaire à celui observé dans le langage, suggérant l'existence de certains mécanismes communs de traitement sémantique (Koelsch et al.)."
    ],
    correct: [0],
    explanation: "A est incorrecte. Sievers et al. ont testé la connexion musique-mouvement aux États-Unis et dans un village tribal isolé du Cambodge : les caractéristiques dynamiques des émotions sont universelles pour les cinq émotions testées, avec des contours similaires entre musique et mouvement. Le lien ne varie donc pas selon la culture.",
    distractors: {
      "1": "Affirmation juste sur le fond : la musique améliore l'attention (revue de Mendes et al., 2021, diapo 29), et la musique préférée augmente l'attention externe (diapo 30). Attention à la référence : l'étude sur la musique préférée de la diapo 30 est de Sarasso et al., pas de Mendes.",
      "2": "Affirmation juste : effet différentiel selon la valence émotionnelle, plus fort chez les musiciens (Justel et al., diapo 32) ; effet de la musique de fond selon les paroles et la difficulté de la tâche (diapo 39).",
      "3": "Affirmation juste : l'effet N400 est similaire pour le langage et la musique (Koelsch et al., diapo 35)."
    },
    ref: "Musique, émotions, apprentissages (Filippa), diapos 14-16, 29-30, 32, 35",
    status: "ok",
    nuance: "Attention aux références : Mendes et al. (2021) = revue de 19 études sur musique et attention (diapo 29) ; Sarasso et al. = musique préférée et attention externe (diapo 30) ; Justel = mémoire émotionnelle (diapo 32) ; Koelsch = N400 (diapo 35) ; Sievers = musique et mouvement universels (diapos 14-16).",
    note: "Petites imprécisions de références dans les options, sans effet sur la clé : l'article de Sievers a été soumis en 2012 (diapo 14) ; la musique préférée (diapo 30) est l'étude de Sarasso et al."
  },
  {
    id: "w11-q10",
    week: 11,
    lesson: "S11",
    topic: "Étudier la relation musique-émotions",
    source: "student",
    question: "Quelles sont les façons de mesurer les réactions émotionnelles d'un participant lors de l'écoute d'un morceau de musique ?",
    options: [
      "Expressions faciales ; expressions vocales ; expressions écrites ; changements physiologiques (EEG, ECG, IRM, variations du rythme cardiaque).",
      "Expressions faciales ; expressions sensorielles ; expressions gestuelles ; changements physiologiques (EEG, ECG, tomodensitométrie, pression systolique).",
      "Expressions faciales ; expressions vocales ; expressions gestuelles ; changements physiologiques (EEG, ECG, IRM, variations du rythme cardiaque).",
      "Expressions écrites ; expressions vocales ; expressions gestuelles ; changements physiologiques (EEG, ECG, IRM, variations du rythme cardiaque).",
      "Expressions faciales ; expressions vocales ; expressions sensorielles ; changements physiologiques (EEG, ECG, tomodensitométrie, pression systolique)."
    ],
    correct: [2],
    explanation: "C reprend exactement la diapo 9 : expressions faciales et gestuelles, expression vocale, changements physiologiques (tremblements, transpiration, variations du rythme cardiaque, mesurables par IRM, EEG ou ECG).",
    distractors: {
      "0": "« Expressions écrites » n'est pas sur la diapo, et il manque les expressions gestuelles.",
      "1": "« Expressions sensorielles », tomodensitométrie et pression systolique ne sont pas dans le cours ; il manque l'expression vocale.",
      "3": "« Expressions écrites » n'est pas sur la diapo, et il manque les expressions faciales.",
      "4": "« Expressions sensorielles », tomodensitométrie et pression systolique ne sont pas dans le cours ; il manque les expressions gestuelles."
    },
    ref: "Musique, émotions, apprentissages (Filippa), diapo 9",
    status: "ok",
    nuance: "",
    note: ""
  },
  {
    id: "w11-q11",
    week: 11,
    lesson: "S11",
    topic: "Musique et mémoire : priming et N400",
    source: "student",
    question: "Que montre l'effet N400 dans le traitement du langage et de la musique ?",
    options: [
      "Il apparaît uniquement lors de l'écoute de musique.",
      "Il indique une activation cérébrale similaire pour le traitement du langage et de la musique.",
      "Il intervient uniquement lorsque les mots sont liés à des phrases.",
      "Il montre que le cerveau traite le langage plus rapidement que la musique."
    ],
    correct: [1],
    explanation: "Koelsch et al. : des mots cibles sont présentés après des phrases ou des extraits musicaux, liés ou non au mot. Les mots non liés induisent une N400 claire, et l'effet N400 est similaire pour le langage et la musique : activation cérébrale cohérente pour le traitement sémantique. La N400 est une composante négative des ERP (EEG), sensible au contexte sémantique.",
    distractors: {
      "0": "La N400 apparaît pour le langage comme pour la musique.",
      "2": "C'est l'inverse, et pas « uniquement » : la N400 est amplifiée quand le mot n'est pas lié au contexte qui précède, que ce contexte soit une phrase ou un extrait musical.",
      "3": "Le cours ne compare pas des vitesses de traitement ; il montre un effet similaire."
    },
    ref: "Musique, émotions, apprentissages (Filippa), diapos 33 et 35",
    status: "ok",
    nuance: "",
    note: ""
  },
  {
    id: "w11-q12",
    week: 11,
    lesson: "S11",
    topic: "Musique et attention",
    source: "student",
    question: "Concernant le lien entre la musique, l'attention et l'apprentissage :",
    options: [
      "L'écoute de musique peut influencer les performances attentionnelles.",
      "Il est mieux d'écouter une musique que l'on ne connaît pas pour améliorer l'apprentissage, plutôt que notre musique préférée.",
      "La musique n'a pas d'influence sur les mécanismes attentionnels."
    ],
    correct: [0],
    explanation: "Revue de Mendes et al. (2021), 19 études : l'écoute de musique améliore la performance attentionnelle chez les personnes en bonne santé et dans des groupes avec troubles (schizophrénie, AVC), avant ou pendant la tâche (vs silence). Modérateurs : l'activation des participants et les caractéristiques de la musique (avec ou sans paroles).",
    distractors: {
      "1": "C'est l'inverse : la musique préférée augmente l'attention externe et l'apprentissage perceptuel (diapo 30).",
      "2": "Contredit par la revue de la diapo 29 : effets positifs sur l'attention sélective, focalisée et soutenue."
    },
    ref: "Musique, émotions, apprentissages (Filippa), diapos 29-30",
    status: "ok",
    nuance: "",
    note: ""
  },
  {
    id: "w11-q13",
    week: 11,
    lesson: "S11",
    topic: "Entraînement musical et transfert",
    source: "student",
    question: "Après 20 jours d'entraînement musical, des enfants d'âge préscolaire obtiennent de meilleurs scores d'intelligence verbale à la fin du programme. Comment interpréter ce résultat ?",
    options: [
      "Un effet d'éveil temporaire, comme l'effet Mozart, lié à l'humeur des enfants au moment du test.",
      "Un transfert, où des compétences entraînées par la musique profitent à une compétence non musicale.",
      "Un effet d'amorçage, où la musique entendue avant le test facilite le traitement des mots."
    ],
    correct: [1],
    explanation: "Étude de la diapo 36 : musique vs arts visuels, enfants préscolaires, 20 jours d'entraînement. Le groupe musique améliore l'intelligence verbale (90 % des enfants) et des tâches verbales et exécutives (inhibition), avec des changements de plasticité cérébrale (augmentation de P2, corrélée au changement de QI). Conclusion du cours : le transfert de compétences cognitives complexes est possible dès la petite enfance.",
    distractors: {
      "0": "L'effet Mozart est temporaire et lié à l'écoute juste avant le test (diapo 27). Ici, il s'agit d'un entraînement de 20 jours, comparé à un groupe arts visuels.",
      "2": "L'amorçage (priming) concerne l'effet d'un stimulus sur la réponse au stimulus suivant (diapo 33), pas un entraînement sur plusieurs semaines."
    },
    ref: "Musique, émotions, apprentissages (Filippa), diapo 36",
    status: "ok",
    nuance: "Trois effets à distinguer : effet Mozart = temporaire, juste après l'écoute (diapo 27) ; transfert = entraînement sur plusieurs semaines qui profite à une compétence non musicale (diapo 36) ; amorçage = un stimulus influence la réponse au suivant (diapo 33).",
    note: ""
  },
  {
    id: "w11-q14",
    week: 11,
    lesson: "S11",
    topic: "Musique et plaisir",
    source: "student",
    question: "Quels mécanismes contribuent au plaisir ressenti lors de l'écoute musicale ?",
    options: [
      "La répétition constante des mêmes sons, sans variation.",
      "La génération d'attentes, l'anticipation musicale et la confirmation ou la violation des prédictions.",
      "Uniquement la familiarité avec le morceau."
    ],
    correct: [1],
    explanation: "Le plaisir musical repose sur la génération d'attentes, l'anticipation de leur déroulement et de leur résultat, et la confirmation ou la violation des prédictions. Les compositeurs jouent sur ces attentes (suspension, retardement, cadences, s'éloigner puis revenir vers la tonique) ; nos attentes suivent des tendances comme l'inertie de ton, la proximité de hauteur, la régression mélodique et les arches mélodiques.",
    distractors: {
      "0": "Sans variation, il n'y a ni attente à confirmer ni prédiction à violer. Les compositeurs manipulent au contraire fréquence, timing, intensité et timbre.",
      "2": "La familiarité joue (contexte, diapo 10 ; ver d'oreille, diapo 37), mais pas « uniquement » : le plaisir naît d'interactions entre systèmes sensoriels, cognitifs, émotionnels et circuits de récompense."
    },
    ref: "Musique, émotions, apprentissages (Filippa), diapo 24",
    status: "ok",
    nuance: "",
    note: "Lien avec la séance 10 : la confirmation ou la violation des prédictions musicales renvoie aux erreurs de prédiction."
  },
  {
    id: "w11-q15",
    week: 11,
    lesson: "S11",
    topic: "Musique et émotions",
    source: "student",
    question: "Selon la diapositive du cours sur l'expérience émotionnelle, la musique peut susciter un large éventail d'émotions, dont certaines sont rarement étudiées. De quel type d'émotions s'agit-il ?",
    options: [
      "Des émotions simples (joie, peur, colère, etc.).",
      "Des émotions complexes (émerveillement, transcendance, nostalgie, etc.).",
      "La musique ne provoque pas d'émotions particulières.",
      "Aucune de ces réponses."
    ],
    correct: [1],
    explanation: "La musique évoque un large éventail d'émotions complexes rarement étudiées en neurobiologie : merveille, transcendance, nostalgie. L'expérience esthétique est partiellement partagée avec d'autres formes d'art (sentiments de sublimité, composantes cognitives plus élaborées).",
    distractors: {
      "0": "Les émotions de base sont au contraire très étudiées ; la diapo insiste sur les émotions complexes.",
      "2": "Le cours dit l'inverse : la musique provoque de véritables émotions (diapo 5) et une expérience émotionnelle complexe (diapo 6).",
      "3": "Faux, puisque B est juste."
    },
    ref: "Musique, émotions, apprentissages (Filippa), diapo 6",
    status: "ok",
    nuance: "",
    note: ""
  },
  {
    id: "w11-q16",
    week: 11,
    lesson: "S11",
    topic: "Émotions perçues et générées",
    source: "student",
    question: "Deux personnes écoutent le même morceau triste. Toutes les deux identifient correctement la tristesse exprimée par la musique, mais une seule se sent réellement triste pendant l'écoute. Quelle interprétation est la plus juste ?",
    options: [
      "Les deux personnes ont une émotion générée, mais une seule a une émotion perçue.",
      "Les deux personnes ont une émotion perçue, mais une seule a une émotion générée.",
      "Une seule personne a une émotion perçue, et aucune n'a d'émotion générée.",
      "Les deux personnes ont nécessairement la même émotion générée puisqu'elles perçoivent la même émotion."
    ],
    correct: [1],
    explanation: "Émotion perçue : l'auditeur reconnaît l'émotion exprimée dans la musique sans nécessairement la ressentir. Émotion générée : l'écoute suscite directement une émotion vécue par l'auditeur. Les deux reconnaissent la tristesse (émotion perçue) ; une seule la ressent (émotion générée).",
    distractors: {
      "0": "Inversion des deux notions : reconnaître la tristesse, c'est la percevoir ; la ressentir, c'est l'émotion générée.",
      "2": "Les deux identifient la tristesse, donc les deux la perçoivent ; et l'une la ressent, donc il y a bien une émotion générée.",
      "3": "Percevoir une émotion n'implique pas de la ressentir (exemple du cours : un morceau exprime de la colère, l'auditeur ne la ressent pas)."
    },
    ref: "Musique, émotions, apprentissages (Filippa), diapo 7",
    status: "ok",
    nuance: "",
    note: "Pas de clé proposée."
  },
  {
    id: "w11-q17",
    week: 11,
    lesson: "S11",
    topic: "Cartes corporelles des émotions (emBODY)",
    source: "student",
    question: "Selon l'outil emBODY, quelle affirmation est correcte :",
    options: [
      "Chaque état émotionnel implique une activation corporelle qui est dépendante de la culture.",
      "Chaque état émotionnel implique des activations corporelles qui dépendent de la volonté de la personne.",
      "Chaque état émotionnel est associé à des sensations corporelles spécifiques. Ces sensations ne dépendent pas de la culture."
    ],
    correct: [2],
    explanation: "Outil emBODY (Nummenmaa et al., « Bodily maps of emotions ») : les participants colorient les régions du corps perçues comme activées (rouge) ou désactivées (bleu). Résultats : chaque état émotionnel est associé à des sensations corporelles spécifiques, et ces sensations sont universelles à travers les cultures. Même conclusion pour la musique (diapo 19) : cartes cohérentes entre participants occidentaux et asiatiques.",
    distractors: {
      "0": "C'est l'inverse : les sensations sont universelles, pas dépendantes de la culture.",
      "1": "Le cours ne parle pas de volonté : les cartes décrivent des sensations ressenties, pas contrôlées."
    },
    ref: "Musique, émotions, apprentissages (Filippa), diapos 18-19",
    status: "ok",
    nuance: "",
    note: ""
  },
  {
    id: "w11-q18",
    week: 11,
    lesson: "S11",
    topic: "Musique de fond et performance cognitive",
    source: "student",
    question: "Quel est l'effet d'une musique de fond sur les performances cognitives ?",
    options: [
      "Une musique de fond avec paroles améliore les tâches de mémoire",
      "Une musique de fond améliore les tâches de mémoire",
      "Une musique de fond a un impact négatif sur les tâches difficiles"
    ],
    correct: [2],
    explanation: "Musique de fond (BgM), six domaines cognitifs : effet généralement négatif sur les tâches de mémoire et de langage ; avec paroles, plus négatif qu'instrumentale ; un effet positif isolé pour la BgM instrumentale, aucun effet dans la plupart des domaines ; impact négatif sur les tâches difficiles (pas sur les faciles) et chez les individus introvertis (pas les extravertis).",
    distractors: {
      "0": "Double erreur : l'effet sur la mémoire est généralement négatif, et les paroles le rendent encore plus négatif.",
      "1": "L'effet sur les tâches de mémoire est généralement négatif."
    },
    ref: "Musique, émotions, apprentissages (Filippa), diapo 39",
    status: "ok",
    nuance: "La diapo dit deux choses qui semblent contradictoires : effet généralement négatif sur la mémoire et le langage, mais aucun effet dans la plupart des autres domaines. Détails qui peuvent tomber : plus négatif avec paroles, un effet positif isolé pour l'instrumental, négatif pour les tâches difficiles et chez les introvertis.",
    note: "Orthographe corrigée (« les performances cognitives », « tâches difficiles »)."
  },
  {
    id: "w11-q19",
    week: 11,
    lesson: "S11",
    topic: "Musique et plaisir",
    source: "student",
    question: "Quels éléments permettent l'étude du plaisir en lien avec la musique ?",
    options: [
      "Le comportement gestuel volontaire",
      "La sécrétion de cortisol et de sérotonine",
      "Via l'étude du noyau accumbens et de l'ocytocine",
      "Via l'étude du striatum ventral et de la dopamine"
    ],
    correct: [3],
    explanation: "Mécanismes neurophysiologiques du plaisir musical : la musique qui provoque des « frissons » recrute le striatum ventral (récompense mésolimbique), et la dopamine est libérée en réponse à la musique plaisante, ce qui explique son caractère gratifiant. Le noyau accumbens (NAcc) prédit aussi la récompense pour de nouvelles musiques.",
    distractors: {
      "0": "Le plaisir est étudié par ses corrélats physiologiques et cérébraux (activité du système nerveux sympathique, striatum, dopamine), pas par des gestes volontaires.",
      "1": "Le cortisol apparaît seulement à propos de la réduction du stress (diapo 27), et la sérotonine n'est pas dans le cours.",
      "2": "Moitié juste : le noyau accumbens est bien étudié (diapo 23), mais l'ocytocine n'est pas dans le cours."
    },
    ref: "Musique, émotions, apprentissages (Filippa), diapos 23 et 27",
    status: "ok",
    nuance: "C est à moitié juste : le noyau accumbens est dans le cours (diapo 23), l'ocytocine non. D est entièrement juste (striatum ventral et dopamine).",
    note: "Pas de clé proposée. Question corrigée : « en lien avec le plaisir » remplacé par « en lien avec la musique » (faute évidente) ; « gestuelle » et « noyaux » corrigés."
  },
  {
    id: "w11-q20",
    week: 11,
    lesson: "S11",
    topic: "Musique et attention",
    source: "student",
    question: "Selon le cours, quel effet l'écoute de sa musique préférée peut-elle avoir sur l'attention ?",
    options: [
      "Elle empêche de se concentrer sur son environnement.",
      "Elle aide à diriger son attention vers son environnement.",
      "Elle supprime toute forme d'attention.",
      "Elle bloque l'apprentissage perceptif."
    ],
    correct: [1],
    explanation: "Sarasso et al. : après la musique préférée, la MMN (EEG) est plus importante, ce qui indique un meilleur apprentissage perceptuel, et la puissance alpha augmente. La détection du battement cardiaque est moins précise : l'attention passe de soi (intéroception) vers l'environnement. Conclusion : la musique préférée augmente l'attention externe, ce qui est bénéfique pour l'apprentissage.",
    distractors: {
      "0": "C'est l'inverse : l'attention est davantage dirigée vers l'environnement.",
      "2": "L'attention n'est pas supprimée : elle est déplacée de soi vers l'extérieur.",
      "3": "C'est l'inverse : la MMN plus importante indique un meilleur apprentissage perceptuel."
    },
    ref: "Musique, émotions, apprentissages (Filippa), diapo 30",
    status: "ok",
    nuance: "L'étude sur la musique préférée est de Sarasso et al. (diapo 30), pas de Mendes et al. Mécanisme à retenir : MMN plus grande (meilleur apprentissage perceptuel) et détection du battement cardiaque moins précise (attention déplacée de soi vers l'extérieur).",
    note: ""
  },
  {
    id: "w11-q21",
    week: 11,
    lesson: "S11",
    topic: "Musique et mémoire : priming et N400",
    source: "student",
    question: "Dans l'expérience présentée en cours, quand observe-t-on une réponse cérébrale N400 ?",
    options: [
      "Quand le mot cible est répété plusieurs fois.",
      "Quand le mot cible n'a pas de lien de sens avec la phrase ou l'extrait musical qui le précède.",
      "Quand le mot cible est écrit en majuscules.",
      "Quand le mot cible et l'extrait musical sont présentés en même temps."
    ],
    correct: [1],
    explanation: "La N400 est une composante négative des ERP (EEG), sensible au contexte sémantique : elle est atténuée quand le mot est précédé d'un contexte congruent, et amplifiée quand il est précédé d'un contexte incongruent. Dans l'expérience de Koelsch et al., les mots cibles non liés aux phrases ou aux extraits musicaux induisent une N400 claire.",
    distractors: {
      "0": "La répétition n'est pas la variable manipulée : on compare des contextes liés et non liés au mot cible.",
      "2": "La forme écrite du mot n'est pas manipulée. La N400 dépend du sens, pas de la typographie.",
      "3": "Le mot cible est présenté après le stimulus (phrase ou extrait musical), qui sert d'amorce."
    },
    ref: "Musique, émotions, apprentissages (Filippa), diapos 33-35",
    status: "ok",
    nuance: "",
    note: ""
  }
]);
