// =====================================================================
// FICHE STRATÉGIE VIDÉO : « Web3 & Minage Academy » (formation en ligne)
// Source : description publique de la page de la formation + tes règles.
// Ce fichier est la SEULE source de la stratégie : le module vidéo
// (et les posts) lisent ces valeurs. Ne contient AUCUNE clé.
// Style des textes : TUTOIEMENT (choix de Kouagou).
// RÈGLE : on n'écrit que ce qui est connu de la formation. Aucun chiffre,
// aucune date, aucun prix autre que « gratuit » n'est inventé.
// =====================================================================

const STRATEGIE = {

  // ---------- Le produit ----------
  produit: {
    nom: "Web3 & Minage Academy",
    description: "Formation interactive en ligne, gratuite, pour grands débutants : comprendre le Web3, le fonctionnement réel du minage de Bitcoin, éviter les arnaques et rejoindre la communauté WhatsApp.",
    lieu: "En ligne",
    prix: "Gratuit",
    formateur: "Kouagou",
    inclus: [
      "formation interactive en ligne",
      "explication du Web3 pour grands débutants",
      "explication du fonctionnement réel du minage de Bitcoin",
      "conseils pour reconnaître et éviter les arnaques",
      "accès à la communauté WhatsApp"
    ]
  },

  // ---------- Accès ----------
  reservation: {
    lienReservation: "https://web3-mining-academy.vercel.app",   // lien sur lequel on clique pour commencer
    // Règle : TOUS les posts et TOUTES les vidéos renvoient vers ce seul lien (dans la bio TikTok, dans les posts).
    // Pas de numéro de téléphone, pas de « OUI + nom ». Le lien sans paramètre utm (les posts ne viennent pas de SaaSPlace).
    parcours: [
      "La personne voit la vidéo (« clique sur le lien dans ma bio ») ou le post (avec le lien).",
      "La page de la formation s'ouvre : formation interactive et gratuite.",
      "La personne peut ensuite rejoindre la communauté WhatsApp."
    ]
  },

  // ---------- Public et message ----------
  public: {
    principal: ["grands débutants", "personnes curieuses du Web3 et du Bitcoin", "personnes qui veulent reconnaître les arnaques crypto"],
    secondaire: ["étudiants", "entrepreneurs", "personnes qui entendent parler de crypto sans comprendre"],
    niveauDeConscience: "A entendu parler de Bitcoin, du minage ou du Web3, mais ne comprend pas vraiment et se méfie des arnaques.",
    ceQueOnVend: ["la compréhension simple", "la protection contre les arnaques", "la gratuité", "la communauté"],
    ceQueOnNeVendPas: "Des gains, des revenus ou des conseils d'investissement"
  },

  objections: [
    { objection: "Je n'y connais rien", reponse: "La formation est faite pour les grands débutants." },
    { objection: "Est-ce que c'est payant ?", reponse: "La formation est gratuite." },
    { objection: "Je me méfie des arnaques", reponse: "La formation t'apprend justement à les reconnaître." },
    { objection: "C'est trop technique", reponse: "Le Web3 et le minage sont expliqués simplement, de façon interactive." }
  ],

  // ---------- Concept retenu ----------
  concept: {
    nom: "Comprendre avant de se faire piéger",
    angle: "Protection par la compréhension",
    emotion: "Curiosité et méfiance saine",
    idee: "Une personne a entendu parler de minage et de Web3 sans rien comprendre. Une idée simple, expliquée en quelques secondes, puis la formation gratuite pour aller plus loin.",
    // Découpage de la vidéo de 20 secondes
    decoupage: [
      { nom: "Accroche", debut: 0,  fin: 3,  role: "Hook : arrêter le pouce" },
      { nom: "Explication", debut: 3,  fin: 13, role: "Une idée simple sur le Web3 ou le minage" },
      { nom: "Présentation", debut: 13, fin: 18, role: "Web3 & Minage Academy, formation gratuite" },
      { nom: "Appel à l'action", debut: 18, fin: 20, role: "CTA" }
    ],
    dureeTotale: 20
  },

  // ---------- Hooks à tester ----------
  hooks: [
    { id: "A", type: "Problème",    texte: "Tout le monde parle de minage de Bitcoin. Mais qui explique vraiment comment ça marche ?" },
    { id: "B", type: "Curiosité",   texte: "Le minage de Bitcoin, expliqué simplement, sans jargon." },
    { id: "C", type: "Protection",  texte: "Avant de confier ton argent à un projet crypto, apprends à repérer les arnaques." },
    { id: "D", type: "Question",    texte: "C'est quoi le Web3 ? Réponse simple, pour débutants." }
  ],

  // ---------- Appels à l'action à tester ----------
  cta: [
    { id: "1", texte: "Clique sur le lien dans ma bio pour commencer la formation gratuite." },
    { id: "2", texte: "Formation gratuite pour grands débutants : lien dans ma bio." },
    { id: "3", texte: "Rejoins la communauté WhatsApp : clique sur le lien dans ma bio." }
  ],

  // ---------- Formats et plateformes ----------
  format: {
    orientation: "vertical 9:16",
    textesAEcran: "lisibles",
    sousTitres: "en français",
    plateformes: ["TikTok", "Statut WhatsApp", "YouTube Shorts", "Page Facebook (partage de mes posts et reels uniquement)"],
    // RÈGLE : le visage de Kouagou n'est utilisé que si Kouagou fournit lui-même la photo ou la vidéo.
    visage: "Les vidéos TikTok se font avec le visage de Kouagou (images fournies par lui)."
  },

  // ---------- Règles impératives ----------
  regles: [
    "Aucune promesse de gain d'argent, de rendement ou de rentabilité.",
    "Aucun conseil d'investissement : on explique, on ne recommande aucune crypto ni aucun achat.",
    "Aucune capture de gains, de solde de portefeuille ou de courbe de prix présentée comme une preuve de réussite.",
    "Aucun faux témoignage, aucun faux avis, aucun chiffre inventé.",
    "Ne rien annoncer sur la formation qui ne figure pas sur sa page (pas de date, de prix ni de nombre de places inventés).",
    "Ne pas citer Facebook ni Instagram à l'intérieur des vidéos.",
    "Tout renvoie vers le lien de la formation (lien dans la bio pour les vidéos). Pas de numéro de téléphone, pas de « OUI + nom ».",
    "Ne cloner aucune autre personne et n'imiter aucune voix existante.",
    "Ne copier aucune vidéo, voix ou visuel d'un autre créateur.",
    "L'application génère seulement : elle ne publie rien, ne partage rien.",
    "Facebook : aucune pub payante, aucune automatisation de publication, aucun nouveau groupe.",
    "Rien n'est supprimé et rien n'est dépensé sans l'accord de Kouagou."
  ],

  // Mots que le module SIGNALE dans un script (il ne bloque pas, il prévient).
  controles: {
    motsInterdits: ["facebook", "instagram"],
    promessesDeGain: ["gagner de l'argent", "gagnez de l'argent", "gagnez des millions", "revenu", "revenus", "devenir riche", "argent facile", "salaire", "millionnaire", "garanti", "rentable", "rentabilité", "rendement", "profit", "passif", "liberté financière", "multiplier ton argent", "s'enrichir", "richesse"],
    ancienCTA: ["oui + ", "01 96 48 66 26", "0196486626", "+22901"],
    adresseSuspecte: ["rue ", "avenue", "boulevard", "quartier", "carrefour", "derrière", "à côté de", "près de", "face à"]
  },

  // ---------- Crédits (valeurs de départ, tu peux les changer) ----------
  limites: {
    maxVideosParJour: 3,
    maxVideosParSession: 2
  }
};

// Permet aussi de l'utiliser dans un test (Node) sans casser le navigateur.
if (typeof module !== "undefined") module.exports = STRATEGIE;
