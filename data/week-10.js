window.QCM_BANK = (window.QCM_BANK || []).concat([
  {
    id: "w10-q01",
    week: 10,
    lesson: "S10",
    topic: "Biais d'optimisme (hors cours)",
    source: "student",
    question: "Qu'est-ce que le biais de prédiction positive ?",
    options: [
      "C'est s'attendre à obtenir un résultat positif, lorsqu'on fait une action, plutôt que de s'attendre à obtenir un résultat négatif de cette même action.",
      "C'est s'attendre à obtenir un résultat négatif, lorsqu'on fait une action, plutôt que s'attendre à obtenir un résultat positif de cette même action.",
      "Un étudiant qui, avant un examen, se dit : « je vais réussir », et qui ignore les passages du cours qu'il n'a pas bien compris, illustre un biais de prédiction positive.",
      "C'est un concept qui n'existe pas en psychologie"
    ],
    correct: [0, 2],
    explanation: "Le terme « biais de prédiction positive » n'apparaît ni dans les diapositives ni dans la transcription du 30/11. La réponse proposée (A et C) décrit ce qu'on appelle en psychologie le biais d'optimisme (connaissance générale, hors cours) : s'attendre à un résultat meilleur que ce qui est probable. Attention à ne pas le confondre avec le biais de positivité du cours (Palminteri & Lebreton, 2022) : on apprend plus fortement des erreurs de prédiction positives que des négatives (α+ > α-). Le biais d'optimisme porte sur l'attente avant le résultat ; le biais de positivité porte sur la mise à jour après le résultat.",
    distractors: {
      "1": "C'est l'inverse : s'attendre plutôt au négatif serait un biais pessimiste.",
      "3": "Le biais d'optimisme est un concept établi en psychologie (connaissance générale). Le cours, lui, parle du biais de positivité, qui est autre chose."
    },
    ref: "",
    status: "unverified",
    nuance: "",
    note: "Concept absent du cours (diapos et transcription du 30/11). Clé proposée gardée : A et C correspondent au biais d'optimisme (connaissance générale). Risque de confusion avec le « biais de positivité » du cours (diapo 13)."
  },
  {
    id: "w10-q02",
    week: 10,
    lesson: "S10",
    topic: "Définition de l'erreur de prédiction",
    source: "student",
    question: "Qu'est-ce qu'une erreur de prédiction ?",
    options: [
      "Une absence d'apprentissage.",
      "Une émotion négative ressentie après un échec.",
      "Une différence entre le résultat attendu et le résultat réellement observé."
    ],
    correct: [2],
    explanation: "Une erreur de prédiction (PE) est la différence entre le résultat observé et le résultat attendu : PE = R observée - R attendue. Elle agit comme un signal de surprise et sert à mettre à jour les modèles internes (la prédiction).",
    distractors: {
      "0": "C'est l'inverse : l'erreur de prédiction déclenche l'apprentissage. Quand le résultat correspond à la prédiction (pas d'erreur), la prédiction reste inchangée.",
      "1": "L'erreur de prédiction est un écart calculé, pas une émotion. Elle peut être positive (mieux qu'attendu) ou négative, et elle peut susciter des émotions (diapos 21-24) sans en être une."
    },
    ref: "Erreurs de prédiction (Stussi), diapo 6",
    status: "ok",
    nuance: "",
    note: ""
  },
  {
    id: "w10-q03",
    week: 10,
    lesson: "S10",
    topic: "Valence des erreurs de prédiction",
    source: "student",
    question: "Dans le modèle de Palminteri et Lebreton (2022), que signifie une erreur de prédiction positive (PE > 0) ?",
    options: [
      "Le résultat obtenu est meilleur que celui qui était attendu.",
      "Le résultat obtenu est moins bon que celui qui était attendu.",
      "Le résultat obtenu correspond exactement à celui qui était attendu.",
      "Aucune de ces réponses."
    ],
    correct: [0],
    explanation: "PE = R observée - R attendue. Si PE > 0, ce qui est obtenu dépasse ce qui était attendu. Exemple du cours : on s'attend à un 5 à l'examen et on obtient un 6. Sur le schéma de Palminteri & Lebreton, les PE > 0 (flèches vertes) mettent à jour la valeur avec le taux α+, les PE < 0 (flèches rouges) avec α-.",
    distractors: {
      "1": "C'est une erreur de prédiction négative (PE < 0), par exemple attendre un 5 et obtenir un 4.",
      "2": "C'est une erreur de prédiction nulle (PE = 0) : la prédiction est correcte et reste inchangée.",
      "3": "Faux, puisque A est juste."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 6 et 12 ; transcription du 30/11 (16:42-16:43)",
    status: "ok",
    nuance: "",
    note: ""
  },
  {
    id: "w10-q04",
    week: 10,
    lesson: "S10",
    topic: "Asymétrie d'apprentissage (biais de positivité)",
    source: "student",
    question: "Dans l'étude de Palminteri & Lebreton (2022), quelle était la réponse à la question : Apprend-on de manière similaire ou différente en fonction de la valence des erreurs de prédiction ?",
    options: [
      "Il existe un biais d'activation : nous apprenons de manière plus forte toutes prédictivités qui portent sur un sujet qui nous affecte davantage.",
      "Il existe un biais de négativité : nous apprenons de manière plus forte suite à des erreurs de prédiction négatives.",
      "Il existe un biais de positivité : nous apprenons de manière plus forte suite à des erreurs de prédictions positives"
    ],
    correct: [2],
    explanation: "Le modèle sépare deux taux d'apprentissage : α+ pour les erreurs de prédiction positives et α- pour les négatives. Chez l'humain, α+ est en général nettement plus élevé que α- : c'est l'asymétrie d'apprentissage (PE+ > PE-), aussi appelée biais de positivité.",
    distractors: {
      "0": "Le « biais d'activation » n'existe pas dans le cours. Ce qui module l'apprentissage ici est la valence de l'erreur de prédiction, pas l'importance du sujet.",
      "1": "C'est l'inverse : le taux d'apprentissage pour les erreurs négatives (α-) est plus faible que pour les positives (α+)."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 12-13",
    status: "ok",
    nuance: "",
    note: "« (Vrai) » retiré de l'option C. « prédictivités » corrigé en « prédiction » dans l'option B."
  },
  {
    id: "w10-q05",
    week: 10,
    lesson: "S10",
    topic: "Asymétrie d'apprentissage (biais de positivité)",
    source: "student",
    question: "Que nous dit l'asymétrie d'apprentissage ?",
    options: [
      "Que l'on a tendance à mieux apprendre quand les résultats de nos actions/prédictions sont positifs.",
      "Que l'on a tendance à mieux apprendre quand les résultats de nos actions/prédictions sont neutres.",
      "Que l'on a tendance à mieux apprendre quand les résultats de nos actions/prédictions sont négatifs."
    ],
    correct: [0],
    explanation: "Asymétrie d'apprentissage : on apprend plus fortement des erreurs de prédiction positives que des négatives (α+ > α-), d'où le nom de biais de positivité. Précision : « positif » veut dire ici meilleur qu'attendu (PE > 0), pas forcément positif dans l'absolu. Par exemple, ne pas recevoir un choc électrique attendu est une erreur de prédiction positive.",
    distractors: {
      "1": "Un résultat conforme à l'attente (PE = 0) ne produit aucune mise à jour. Le cours ne parle pas de résultats « neutres ».",
      "2": "C'est l'inverse : le taux d'apprentissage est plus faible pour les erreurs négatives (α-)."
    },
    ref: "Erreurs de prédiction (Stussi), diapo 13 ; transcription du 30/11 (16:45, 16:47-16:48)",
    status: "ok",
    nuance: "« Positif » veut dire ici meilleur qu'attendu (PE > 0), pas positif dans l'absolu. Exemple : ne pas recevoir un choc électrique attendu est une erreur de prédiction positive.",
    note: ""
  },
  {
    id: "w10-q06",
    week: 10,
    lesson: "S10",
    topic: "Erreurs de prédiction et bonheur (Rutledge)",
    source: "student",
    question: "Selon Rutledge et al. (2014), quels facteurs influencent le bonheur momentané ?",
    options: [
      "Sentiment de contrôle, valeur attendue, nombre d'items",
      "Gain certain, valeur attendue, erreur de prédiction récompense",
      "Erreur de prédiction et qualité d'ajustement du modèle"
    ],
    correct: [1],
    explanation: "Rutledge et al. (2014), paradigme de loterie : à chaque essai, on choisit entre un gain certain et une loterie. Le modèle du bonheur momentané a trois composantes : le gain certain (CR), la valeur attendue de la loterie (EV) et l'erreur de prédiction récompense (RPE = gain - valeur attendue). Les trois ont un poids positif ; la RPE produit les plus grands changements de bonheur momentané.",
    distractors: {
      "0": "Le sentiment de contrôle vient de la théorie contrôle-valeur de Pekrun (séance 9), pas de Rutledge. « Nombre d'items » n'est pas un facteur du modèle.",
      "2": "L'erreur de prédiction est bien un facteur, mais la « qualité d'ajustement du modèle » (r²) mesure seulement à quel point le modèle colle aux données. Ce n'est pas une cause du bonheur. Il manque aussi le gain certain et la valeur attendue."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 22-23",
    status: "ok",
    nuance: "",
    note: ""
  },
  {
    id: "w10-q07",
    week: 10,
    lesson: "S10",
    topic: "Erreurs de prédiction et bonheur (Rutledge)",
    source: "student",
    question: "Laquelle des affirmations suivantes est fausse concernant l'erreur de prédiction ?",
    options: [
      "Une erreur de prédiction positive influence davantage l'apprentissage et la mémoire qu'une erreur de prédiction négative.",
      "Dans un environnement peu renforcé, la mise à jour de l'apprentissage à partir d'erreurs de prédiction positives tend à être plus forte qu'à partir d'erreurs de prédiction négatives.",
      "Le bonheur momentané est davantage influencé par les erreurs de prédiction de récompense que par le gain cumulé total.",
      "Le bonheur momentané est déterminé principalement par le gain cumulé total accumulé au fil du temps, plutôt que par les erreurs de prédiction."
    ],
    correct: [3],
    explanation: "D est fausse. Chez Rutledge et al. (2014), les gains cumulés augmentent tout au long de l'expérience alors que le bonheur momentané ne suit pas cette hausse (diapo 22, panneau B). Ce sont les erreurs de prédiction récompense qui produisent les plus grands changements de bonheur momentané (diapos 23-24). Sur le doute concernant C : C ne définit pas l'erreur de prédiction. Elle dit seulement que le bonheur dépend plus des RPE que du gain total, ce qui est juste. Et la RPE du cours est bien « gain - valeur attendue », donc obtenu moins attendu.",
    distractors: {
      "0": "Affirmation juste selon le cours : biais de positivité pour l'apprentissage (diapo 13) et meilleure mémorisation quand l'erreur de prédiction d'information est positive (Marvin & Shohamy, diapo 19). Limite : l'asymétrie disparaît quand on ne choisit pas soi-même l'action (choix forcé).",
      "1": "Affirmation juste : le biais de positivité (α+ > α-) est optimal quand les récompenses sont rares (diapo 15), et chez la souris l'asymétrie est plus marquée dans la condition pauvre en récompenses (diapo 14).",
      "2": "Affirmation juste : c'est le message principal de Rutledge et al. (diapos 22-24)."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 22-24",
    status: "ok",
    nuance: "Doute fréquent sur C : elle est juste, car elle ne définit pas l'erreur de prédiction, elle compare deux influences sur le bonheur. Nuance sur B : la diapo 15 dit que le biais de positivité est « optimal » quand les récompenses sont rares, pas qu'il « tend à être plus fort » ; les données chez la souris vont dans le même sens. D est la seule fausse.",
    note: "Pas de clé proposée. Question à l'origine en puces, lettres A à D attribuées dans l'ordre. La note de l'étudiant pensait que C était aussi fausse."
  },
  {
    id: "w10-q08",
    week: 10,
    lesson: "S10",
    topic: "Rescorla-Wagner et taux d'apprentissage",
    source: "student",
    question: "Dans le modèle de Rescorla-Wagner, que représente une valeur de 1 pour le taux d'apprentissage (alpha) ?",
    options: [
      "Une absence d'apprentissage",
      "Une intégration immédiate de l'erreur de prédiction",
      "Une intégration lente et progressive de l'erreur de prédiction",
      "Une stabilité élevée face aux changements de l'environnement"
    ],
    correct: [1],
    explanation: "Le taux d'apprentissage α détermine à quel point l'agent utilise l'erreur de prédiction pour mettre à jour la valeur. Il varie entre 0 (pas d'intégration de la PE) et 1 (intégration immédiate de la PE). Avec α = 1, V(t+1) = Vt + 1 × (Rt - Vt) = Rt : la nouvelle valeur devient simplement le dernier résultat obtenu.",
    distractors: {
      "0": "C'est α = 0 : la prédiction ne change jamais.",
      "2": "C'est un α faible, par exemple .3, la valeur classiquement observée chez l'humain : la courbe monte progressivement.",
      "3": "C'est l'inverse : avec α = 1, la valeur change complètement à chaque résultat, donc elle est très instable. Un α plus bas donne des valeurs plus constantes quand l'environnement fluctue."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 10-11 ; transcription du 30/11 (16:36-16:37)",
    status: "ok",
    nuance: "",
    note: "Pas de clé proposée. Question à l'origine en puces, lettres A à D attribuées dans l'ordre."
  },
  {
    id: "w10-q09",
    week: 10,
    lesson: "S10",
    topic: "Erreurs de prédiction et mémoire (Marvin & Shohamy)",
    source: "student",
    question: "Dans l'étude de Marvin et Shohamy (2016), comment la curiosité avant de connaître une réponse et la valence de l'erreur de prédiction sont-elles liées à la probabilité de se rappeler correctement la réponse ?",
    options: [
      "Le rappel augmente avec la curiosité pour les trois valences de question (neutre, négative et positive). Il est meilleur après une erreur négative qu'après une erreur positive.",
      "Le rappel augmente avec la curiosité uniquement pour les questions de valence positive. Il est meilleur après une erreur positive qu'après une erreur négative.",
      "Le rappel augmente avec la curiosité pour les trois valences de question. Il est meilleur après une erreur positive qu'après une erreur négative.",
      "Le rappel augmente avec la curiosité uniquement pour les questions de valence positive. Il est meilleur lorsque l'erreur est nulle (zero IPE) que lorsqu'elle est positive ou négative.",
      "Le rappel augmente avec la curiosité pour les trois valences de question. À écart égal, une erreur positive et une erreur négative sont associées à la même probabilité de rappel."
    ],
    correct: [2],
    explanation: "Deux résultats. (1) Plus la curiosité est élevée, plus on se rappelle la réponse, et ce pour les trois valences de question : positive, négative et neutre (diapo 18, graphique a). (2) L'erreur de prédiction d'information (IPE = satisfaction - curiosité, diapo 17) : plus elle est positive, c'est-à-dire plus la réponse satisfait au-delà de la curiosité suscitée, plus on s'en souvient (diapo 19, graphique a). Le rappel est donc meilleur après une IPE positive qu'après une IPE négative.",
    distractors: {
      "0": "Première partie juste, seconde inversée : le rappel augmente avec l'IPE, il est donc meilleur après une erreur positive.",
      "1": "L'effet de la curiosité vaut pour les trois valences de question, pas seulement pour les questions positives.",
      "3": "Double erreur : l'effet de la curiosité vaut pour les trois valences, et une IPE nulle (≈ 0,75) n'est pas mieux retenue qu'une IPE positive (≈ 0,76).",
      "4": "Le rappel augmente de façon continue avec l'IPE (diapo 19 a) : une erreur positive et une erreur négative de même taille ne donnent pas le même rappel."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 17-19 ; transcription du 30/11 (17:00-17:04)",
    status: "ok",
    nuance: "Ne pas confondre la valence de la question et la valence de l'IPE. Valence de la question : seule la différence positive > neutre est significative, pas de différence positive vs négative (diapo 18 b, transcription 17:01-17:02). Valence de l'IPE : le rappel augmente avec l'IPE (diapo 19 a).",
    note: ""
  },
  {
    id: "w10-q10",
    week: 10,
    lesson: "S10",
    topic: "Erreur et école",
    source: "student",
    question: "Selon le cours, comment peut-on considérer l'erreur dans le contexte scolaire ?",
    options: [
      "Comme le signe qu'un élève n'est pas fait pour apprendre.",
      "Comme un signal d'apprentissage qui a une valeur informative pour les enseignants.",
      "Comme quelque chose qu'il faut éviter à tout prix pour bien apprendre."
    ],
    correct: [1],
    explanation: "Vision positive de l'erreur : l'erreur est un signal d'apprentissage, et l'apprentissage repose sur les erreurs de prédiction. Les moments où elles se produisent sont clés pour apprendre, car ils montrent que l'apprentissage n'est pas encore optimal. L'erreur a donc une valeur informative pour les enseignant·e·s.",
    distractors: {
      "0": "C'est la vision négative de l'erreur à l'école (erreur ≈ « mauvais » élève), que le cours propose justement de dépasser.",
      "2": "Sans erreur de prédiction, il n'y a pas d'apprentissage par renforcement : si la prédiction correspond exactement au résultat, rien n'est mis à jour."
    },
    ref: "Erreurs de prédiction (Stussi), diapo 26",
    status: "ok",
    nuance: "",
    note: ""
  },
  {
    id: "w10-q11",
    week: 10,
    lesson: "S10",
    topic: "Erreurs de prédiction et émotions (Sander)",
    source: "student",
    question: "Dans le modèle des processus composants (Sander et al., 2005), quels critères sont le plus directement liés à l'erreur de prédiction, vue comme un signal de surprise ?",
    options: [
      "L'agrément intrinsèque et la compatibilité avec les buts",
      "Le contrôle et la puissance (coping)",
      "La compatibilité avec les normes internes et externes",
      "La nouveauté (soudaineté, familiarité, prédictibilité) et l'écart par rapport aux attentes"
    ],
    correct: [3],
    explanation: "Le cours fait deux liens entre la surprise et le modèle des processus composants. Au niveau de la pertinence : le critère de nouveauté (soudaineté, familiarité, prédictibilité). Au niveau de l'implication : la probabilité des conséquences et l'écart par rapport aux attentes. Une erreur de prédiction est justement un écart entre ce qui se produit et ce qu'on attendait.",
    distractors: {
      "0": "Ces critères sont liés à la valence de l'erreur de prédiction (meilleure ou pire qu'attendu), pas à la surprise. Piège : si la question porte sur la valence, c'est cette réponse qui devient juste (transcription 17:08-17:10).",
      "1": "Le potentiel de maîtrise (coping) n'est pas relié aux erreurs de prédiction dans le cours.",
      "2": "La signification normative n'est pas reliée aux erreurs de prédiction dans le cours."
    },
    ref: "Erreurs de prédiction (Stussi), diapo 21 ; transcription du 30/11 (17:06-17:10)",
    status: "ok",
    nuance: "Question sur la surprise : nouveauté et écart par rapport aux attentes (D). Question sur la valence de l'erreur (mieux ou pire qu'attendu) : agrément intrinsèque et compatibilité avec les buts (A). Le professeur précise qu'il ne faut pas apprendre le schéma par cœur, seulement ces liens.",
    note: ""
  },
  {
    id: "w10-q12",
    week: 10,
    lesson: "S10",
    topic: "Définition de l'erreur de prédiction",
    source: "student",
    question: "Quelles affirmations concernant les erreurs de prédiction sont incorrectes ?",
    options: [
      "Les erreurs de prédiction constituent des signaux de surprise.",
      "Les erreurs de prédiction contribuent à la mise à jour du modèle interne.",
      "Les erreurs de prédiction correspondent à la différence entre le résultat attendu et le résultat réellement obtenu.",
      "Le taux d'apprentissage augmente lorsque les erreurs de prédiction se rapprochent de zéro."
    ],
    correct: [3],
    explanation: "D est incorrecte. Le taux d'apprentissage α est un paramètre propre à l'agent (un paramètre libre, estimé à partir du comportement), compris entre 0 et 1. Il ne dépend pas de la taille de l'erreur de prédiction. Quand l'erreur se rapproche de zéro, c'est la mise à jour (α × PE) qui devient petite, parce que la prédiction est déjà bonne.",
    distractors: {
      "0": "Affirmation correcte : les erreurs de prédiction sont conçues comme des signaux de surprise (diapo 6).",
      "1": "Affirmation correcte : elles servent à mettre à jour les modèles internes (diapo 6).",
      "2": "Affirmation correcte : PE = R observée - R attendue (diapos 6-7)."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 6, 10-11 ; transcription du 30/11 (16:36)",
    status: "ok",
    nuance: "",
    note: "La question dit « affirmations » au pluriel, mais une seule est incorrecte."
  },
  {
    id: "w10-q13",
    week: 10,
    lesson: "S10",
    topic: "Asymétrie d'apprentissage (biais de positivité)",
    source: "student",
    question: "Selon l'étude menée par Palminteri et Lebreton (2022), dans quel environnement le biais de positivité peut-il être optimal ?",
    options: [
      "Lorsque les récompenses sont fréquentes",
      "Lorsque les contingences changent souvent (environnement volatil)",
      "Lorsque les récompenses sont rares",
      "Lorsque les erreurs de prédiction négatives sont rares"
    ],
    correct: [2],
    explanation: "Simulations de Palminteri & Lebreton : dans la tâche pauvre en récompenses (« Poor task »), les combinaisons où α+ > α- donnent plus de récompenses en moyenne que les meilleurs taux non biaisés. Conclusion de la diapo : le biais de positivité (α+ > α-) est optimal lorsque les récompenses sont rares.",
    distractors: {
      "0": "Dans la tâche riche (« Rich task »), le mieux est d'avoir des taux élevés à la fois pour α+ et α-, sans biais.",
      "1": "Le cours montre que l'asymétrie est présente aussi en environnement volatil (diapo 14), mais il ne dit pas qu'elle y est optimale.",
      "3": "C'est l'inverse : quand les récompenses sont rares, les erreurs de prédiction négatives sont fréquentes."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 14-15 ; transcription du 30/11 (16:51-16:55)",
    status: "ok",
    nuance: "",
    note: ""
  },
  {
    id: "w10-q14",
    week: 10,
    lesson: "S10",
    topic: "Rescorla-Wagner et taux d'apprentissage",
    source: "student",
    question: "Est-il toujours positif d'avoir une intégration rapide de la prédiction d'erreur ?",
    options: [
      "Oui, cela est toujours bénéfique",
      "Non, car apprendre rapidement peut mener à un apprentissage seulement à court-terme",
      "Non, car s'il n'y a pas de récompense suite à un essai, la valeur diminuera aussi rapidement",
      "Oui, mais seulement si la prédiction d'erreur est positive"
    ],
    correct: [2],
    explanation: "Sur le graphique de droite de la diapo 11, certains essais ne sont pas récompensés (3*, 6*, 9*, 12*). Avec α = .6, la valeur monte plus vite qu'avec α = .3, mais elle chute aussi plus vite à chaque essai sans récompense : l'apprentissage devient plus variable. Le professeur conclut qu'un taux élevé n'est pas toujours bénéfique ; quand l'environnement fluctue, un taux plus bas donne des valeurs plus constantes.",
    distractors: {
      "0": "Le cours dit explicitement le contraire : un taux d'apprentissage élevé n'est pas bénéfique dans tous les cas.",
      "1": "Le cours ne parle pas d'apprentissage « à court terme ». Le problème montré est l'instabilité : la valeur suit les derniers résultats et chute dès qu'une récompense manque.",
      "3": "Le cours ne fait pas cette distinction pour un taux unique : la valeur monte vite après une récompense et chute vite sans récompense."
    },
    ref: "Erreurs de prédiction (Stussi), diapo 11 ; transcription du 30/11 (16:38-16:41)",
    status: "ok",
    nuance: "B est tentante mais n'est pas dans le cours : le problème montré n'est pas un apprentissage « à court terme », c'est l'instabilité. Avec un α élevé, la valeur monte vite et chute vite dès qu'une récompense manque.",
    note: "Formulation « prédiction d'erreur » gardée telle quelle : le terme du cours est « erreur de prédiction »."
  },
  {
    id: "w10-q15",
    week: 10,
    lesson: "S10",
    topic: "Définition de l'erreur de prédiction",
    source: "student",
    question: "Selon le modèle des erreurs de prédiction de Rescorla-Wagner, comment définit-on une erreur de prédiction (PE) ?",
    options: [
      "La différence entre le résultat observé et le résultat attendu.",
      "La différence entre deux résultats attendus.",
      "La répétition d'une expérience déjà apprise.",
      "La différence entre une émotion positive et une émotion négative."
    ],
    correct: [0],
    explanation: "Modèle de Rescorla-Wagner : PEt = Rt - Vt, soit le résultat obtenu (outcome R) moins la valeur prédite (V). La valeur est ensuite mise à jour : V(t+1) = Vt + α × PEt.",
    distractors: {
      "1": "Une erreur de prédiction compare une prédiction avec ce qui se produit réellement, pas deux attentes entre elles.",
      "2": "Répéter une expérience déjà apprise ne produit justement plus d'erreur de prédiction, puisque le résultat est prédit.",
      "3": "Une erreur de prédiction porte sur des résultats (récompenses, informations), pas sur une comparaison d'émotions."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 6 et 10",
    status: "ok",
    nuance: "",
    note: ""
  },
  {
    id: "w10-q16",
    week: 10,
    lesson: "S10",
    topic: "Erreur et école",
    source: "student",
    question: "Qu'est-ce que la vision positive de l'erreur ?",
    options: [
      "La récompense est plus positive que les attentes initiales",
      "Les attentes sont plus positives que la récompense",
      "Il y a un meilleur apprentissage quand l'erreur de prédiction est positive",
      "L'erreur est un signal d'apprentissage : l'apprentissage repose sur les erreurs de prédiction"
    ],
    correct: [3],
    explanation: "La « vision positive de l'erreur » s'oppose à la vision négative à l'école (erreur ≈ « mauvais » élève). L'erreur est un signal d'apprentissage, l'apprentissage repose sur les erreurs de prédiction, et l'erreur a une valeur informative pour les enseignant·e·s.",
    distractors: {
      "0": "C'est la définition d'une erreur de prédiction positive (PE > 0).",
      "1": "C'est la définition d'une erreur de prédiction négative (PE < 0).",
      "2": "C'est le biais de positivité, ou asymétrie d'apprentissage (diapo 13), pas la vision positive de l'erreur."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 13 et 26",
    status: "ok",
    nuance: "Trois notions proches à séparer : erreur de prédiction positive (A) ; biais de positivité, ou asymétrie d'apprentissage (C) ; vision positive de l'erreur à l'école (D).",
    note: ""
  },
  {
    id: "w10-q17",
    week: 10,
    lesson: "S10",
    topic: "Valence des erreurs de prédiction",
    source: "student",
    question: "La valence des erreurs de prédictions peut moduler leur influence sur",
    options: [
      "l'apprentissage et la mémoire",
      "l'attention et la mémoire",
      "l'apprentissage et les émotions"
    ],
    correct: [0],
    explanation: "C'est la deuxième conclusion du cours, mot pour mot : « La valence des erreurs de prédictions peut moduler leur influence sur l'apprentissage et la mémoire. » Apprentissage : biais de positivité (α+ > α-). Mémoire : meilleure mémorisation quand l'erreur de prédiction d'information est positive (Marvin & Shohamy).",
    distractors: {
      "1": "L'attention n'est pas traitée dans cette séance (c'est le thème de la séance 8).",
      "2": "Les erreurs de prédiction peuvent susciter des émotions et influencer nos états affectifs, mais c'est une autre conclusion du cours. Celle sur la valence parle d'apprentissage et de mémoire."
    },
    ref: "Erreurs de prédiction (Stussi), diapo 27",
    status: "ok",
    nuance: "C se défend en partie : une RPE positive augmente le bonheur et une RPE négative le diminue (transcription 17:25). Mais la conclusion du cours dit mot pour mot « l'apprentissage et la mémoire ».",
    note: "Pas de clé proposée."
  },
  {
    id: "w10-q18",
    week: 10,
    lesson: "S10",
    topic: "Asymétrie d'apprentissage (biais de positivité)",
    source: "student",
    question: "Des recherches ont montré qu'il existe une asymétrie d'apprentissage (on apprend mieux quand l'erreur de prédiction est positive que quand elle est négative). Parmi les affirmations suivantes, laquelle est FAUSSE ?",
    options: [
      "Cela vaut pour les environnements stables.",
      "Cela ne vaut pas pour les environnements volatiles.",
      "Cela vaut pour les situations de récompenses.",
      "Cela vaut pour les situations d'outcome aversifs.",
      "Cela vaut aussi pour les singes et les souris."
    ],
    correct: [1],
    explanation: "B est fausse : l'asymétrie (α+ > α-) est retrouvée en environnement stable et en environnement volatil (Gagne et al., 2020 ; Farashahi et al., 2019). Elle vaut aussi pour l'argent et pour les chocs électriques, ainsi que chez le singe et la souris (diapo 14). À retenir pour l'examen : la seule exception présentée est le choix forcé (Chambon et al., 2020). Quand on ne choisit pas soi-même l'action, l'asymétrie disparaît.",
    distractors: {
      "0": "Affirmation juste : asymétrie en environnement stable (Gagne ; Farashahi).",
      "2": "Affirmation juste : asymétrie avec des récompenses monétaires (Gagne, « Appetitive »).",
      "3": "Affirmation juste : asymétrie aussi avec des chocs électriques (Gagne, « Aversive »). Dans ce cas, l'erreur positive est l'absence d'un choc attendu.",
      "4": "Affirmation juste : asymétrie chez le singe (Farashahi) et chez la souris (Ohta, 2021)."
    },
    ref: "Erreurs de prédiction (Stussi), diapo 14 ; transcription du 30/11 (16:46-16:50)",
    status: "ok",
    nuance: "Seule exception présentée : le choix forcé (Chambon et al., 2020). Quand on ne choisit pas soi-même l'action, l'asymétrie disparaît. Ce cas peut apparaître dans une version reformulée.",
    note: "Orthographe : « on montré » corrigé en « ont montré »."
  },
  {
    id: "w10-q19",
    week: 10,
    lesson: "S10",
    topic: "Apprentissage par renforcement",
    source: "student",
    question: "Dans l'apprentissage par renforcement, à quel endroit intervient l'erreur de prédiction ?",
    options: [
      "L'erreur de prédiction intervient entre l'attribution de valeur (valeur prédite) et la décision de faire une action.",
      "L'erreur de prédiction intervient entre la conséquence obtenue (valeur reçue) et l'évaluation (valeur prédite).",
      "L'erreur de prédiction intervient au moment de l'évaluation uniquement (valeur prédite)."
    ],
    correct: [1],
    explanation: "Boucle agent-environnement : stimuli ou états → évaluation (valeur prédite Q ou V) → décision → action → conséquences (R). L'erreur de prédiction (flèche « Learning, PEt ») va des conséquences obtenues vers l'évaluation : elle compare la valeur reçue à la valeur prédite et met à jour cette dernière.",
    distractors: {
      "0": "Entre la valeur et la décision, il y a le choix de l'action, pas d'erreur de prédiction. L'erreur ne peut être calculée qu'une fois la conséquence connue.",
      "2": "Une erreur de prédiction est une comparaison entre deux termes (reçu - prédit). La valeur prédite seule ne suffit pas."
    },
    ref: "Erreurs de prédiction (Stussi), diapo 9 ; transcription du 30/11 (16:33-16:34)",
    status: "ok",
    nuance: "",
    note: ""
  },
  {
    id: "w10-q20",
    week: 10,
    lesson: "S10",
    topic: "Erreurs de prédiction et bonheur (Rutledge)",
    source: "student",
    question: "Pourquoi l'effet des erreurs de prédiction sur le bonheur est-il différent de celui d'un simple gain ?",
    options: [
      "Parce que l'erreur de prédiction prend en compte l'écart entre ce qui est obtenu et ce qui était attendu",
      "Parce que le bonheur dépend uniquement de la quantité totale d'argent gagnée",
      "Parce qu'un gain certain ne produit jamais d'émotion",
      "Parce que la valeur attendue n'intervient pas dans l'expérience émotionnelle"
    ],
    correct: [0],
    explanation: "L'erreur de prédiction récompense (RPE) = gain - valeur attendue. Un même gain ne produit donc pas le même effet selon qu'il était attendu ou non. Chez Rutledge et al. (2014), c'est la RPE qui produit les plus grands changements de bonheur momentané, plus que le gain certain ou la valeur attendue.",
    distractors: {
      "1": "Les gains cumulés augmentent tout au long de l'expérience alors que le bonheur ne suit pas cette hausse (diapo 22, panneau B).",
      "2": "Le gain certain a un poids positif sur le bonheur : environ 10 points de bonheur en plus par livre (diapo 23).",
      "3": "La valeur attendue a aussi un poids positif dans le modèle, plus faible que la RPE (diapos 23-24)."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 22-24",
    status: "ok",
    nuance: "",
    note: "Pas de clé proposée."
  },
  {
    id: "w10-q21",
    week: 10,
    lesson: "S10",
    topic: "Erreur et école",
    source: "student",
    question: "Quel est le rôle principal de l'erreur dans le processus d'apprentissage ?",
    options: [
      "Elle montre que l'enseignant n'a pas correctement transmis les connaissances.",
      "Elle constitue un signal informatif permettant d'identifier ce qui reste à apprendre.",
      "Elle doit être évitée afin de garantir un apprentissage efficace.",
      "Elle indique que l'élève n'a pas les capacités nécessaires pour réussir."
    ],
    correct: [1],
    explanation: "L'erreur est un signal d'apprentissage : elle indique que l'apprentissage n'est pas encore optimal et a une valeur informative pour les enseignant·e·s. Les erreurs de prédiction signalent ce qui reste à apprendre et sont une source importante d'information dans les contextes éducatifs.",
    distractors: {
      "0": "Le cours ne présente pas l'erreur comme un défaut de transmission de l'enseignant, mais comme un signal utile pour l'enseignant.",
      "2": "Sans erreur de prédiction, il n'y a pas de mise à jour, donc pas d'apprentissage. Il ne s'agit pas de l'éviter.",
      "3": "C'est la vision négative de l'erreur (erreur ≈ « mauvais » élève) que le cours propose de dépasser."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 26-27",
    status: "ok",
    nuance: "",
    note: ""
  },
  {
    id: "w10-q22",
    week: 10,
    lesson: "S10",
    topic: "Erreurs de prédiction et mémoire (Marvin & Shohamy)",
    source: "student",
    question: "Les erreurs de prédiction positives",
    options: [
      "Améliorent la mémorisation",
      "Ne renforcent pas l'apprentissage",
      "Produisent de la frustration"
    ],
    correct: [0],
    explanation: "Marvin & Shohamy (2016) : plus l'erreur de prédiction d'information est positive (réponse plus satisfaisante que la curiosité suscitée), plus on se rappelle la réponse (diapo 19 a). Les erreurs de prédiction positives améliorent donc la mémorisation. Côté apprentissage, elles sont aussi mieux intégrées que les négatives (biais de positivité, diapo 13).",
    distractors: {
      "1": "C'est l'inverse : on apprend plus fortement des erreurs de prédiction positives (α+ > α-).",
      "2": "Une erreur positive signifie un résultat meilleur qu'attendu. Chez Rutledge, elle augmente le bonheur momentané. La frustration irait plutôt avec une erreur négative."
    },
    ref: "Erreurs de prédiction (Stussi), diapos 13 et 19 ; transcription du 30/11 (17:03)",
    status: "ok",
    nuance: "La preuve vient de la courbe continue (diapo 19 a). Sur le graphique groupé (diapo 19 b), IPE positive (≈ 0,76) et nulle (≈ 0,75) sont presque égales, et ce regroupement n'a pas été testé statistiquement (transcription 17:04).",
    note: "« Améliore » et « renforce » accordés au pluriel."
  }
]);
