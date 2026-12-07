/** Informations validées par le client. Les valeurs absentes restent vides. */
export type DomainPhoto = {
  id: string;
  label: string;
  src: string;
  alt: string;
  orientation?: "portrait" | "landscape";
  objectPosition?: string;
};

export type GalleryAlbum = {
  id: string;
  title: string;
  description: string;
  photos: readonly DomainPhoto[];
};

export type ContactDetails = {
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  email: string;
  facebook: string;
  instagram: string;
};

const house = {
  area: 100,
  suites: 1,
  bedrooms: 2,
  bathrooms: 2,
  toilets: 2,
  sleepingAreas: "Une suite et deux chambres",
};
const gardenArea = 10000;
const number = (value: number): string => value.toLocaleString("fr-FR");
const name = "Domaine Lo Carmalhon";
const town = "Saint-Aulaye-Puymangou";

export const domain = {
  name,
  location: `${town} · Dordogne`,
  tagline: "Une parenthèse de calme au cœur de la Dordogne",
  // À renseigner après confirmation du domaine de production (ex. https://…).
  siteUrl: "",
  logoAlt: `Blason rouge et or du ${name}`,
  address: {
    street: "8 rue Jean Jaurès",
    postalCode: "24410",
    town,
    country: "France",
  },
  description: `À ${town}, le ${name} vous accueille dans une maison de ${number(house.area)} m² entièrement rénovée. Une grande pièce de vie et une cuisine entièrement équipée composent les espaces du quotidien, prolongés à l’extérieur par une terrasse et un jardin de ${number(gardenArea)} m².`,
  house,
  gardenArea,
  highlights: [
    {
      value: `${number(house.area)} m²`,
      label: "Maison entièrement rénovée",
      title: "La maison",
      description:
        "Un intérieur rénové avec une grande pièce de vie et une cuisine équipée.",
    },
    {
      value: `${house.suites} suite`,
      label: `et ${house.bedrooms} chambres`,
      title: "Les espaces de repos",
      description: `${house.sleepingAreas} composent la partie nuit de la maison.`,
    },
    {
      value: String(house.bathrooms),
      label: "Salles de bain",
      title: "Au quotidien",
      description:
        "Deux salles de bain et deux toilettes complètent les espaces intérieurs.",
    },
    {
      value: `${number(gardenArea)} m²`,
      label: "De jardin",
      title: "Jardin & piscine",
      description:
        "Les extérieurs accueillent une piscine, une terrasse et des espaces de loisirs.",
    },
  ],
  houseFeatures: [
    house.sleepingAreas,
    `${house.bathrooms} salles de bain`,
    `${house.toilets} toilettes`,
    "Grande pièce de vie",
  ],
  houseDetails: [
    {
      title: "Grande pièce de vie",
      description: "Un espace commun au cœur de la maison.",
    },
    {
      title: "Cuisine entièrement équipée",
      description:
        "Réfrigérateur, congélateur, lave-vaisselle, four et micro-ondes.",
    },
    {
      title: house.sleepingAreas,
      description: "Suite Kyoto, Chambre La Double et Chambre Azur.",
    },
    {
      title: `${house.bathrooms} salles de bain & ${house.toilets} toilettes`,
      description: "Les équipements sanitaires de la maison.",
    },
  ],
  amenities: [
    {
      title: "Une cuisine entièrement équipée",
      description:
        "Les équipements pour préparer et partager vos repas sur place.",
      note: "La cuisine réunit les appareils nécessaires à la préparation et à la conservation des repas.",
      items: [
        "Réfrigérateur",
        "Congélateur",
        "Lave-vaisselle",
        "Four",
        "Micro-ondes",
      ],
    },
    {
      title: "Le confort au quotidien",
      description:
        "Des équipements pratiques pour le linge et le confort intérieur.",
      note: "Des moustiquaires équipent toutes les fenêtres et portes-fenêtres.",
      items: [
        "Lave-linge",
        "Sèche-linge",
        "Climatisation réversible",
        "Moustiquaires à toutes les fenêtres et portes-fenêtres",
      ],
    },
  ],
  outdoors: [
    {
      title: "Au grand air",
      items: [`Jardin de ${number(gardenArea)} m²`, "Piscine"],
    },
    {
      title: "Autour de la table",
      items: [
        "Terrasse extérieure",
        "Salon de jardin",
        "Espace repas",
        "Barbecue / plancha",
      ],
    },
    {
      title: "Le temps des loisirs",
      items: ["Espace loisirs", "Terrain de pétanque", "Terrain de volley"],
    },
  ],
  equestrian: ["Écurie", "2 boxes", "Carrière", "Paddock"],
  schedule: {
    arrival: "À partir de 16 h",
    departure: "Avant 10 h",
  },
  contact: {
    phone: "+33783586312",
    phoneDisplay: "07.83.58.63.12",
    whatsapp: "",
    email: "domaine.locarmalhon24@gmail.com",
    facebook: "https://www.facebook.com/share/1EEQ8N3NnE/?mibextid=wwXIfr",
    instagram: "https://www.instagram.com/domaine.locarmalhon?dlrf=YjJ5dzYzaDNiZWJo&utm_source=qr",
  } satisfies ContactDetails,
  seo: {
    title: `${name} | Gîte à ${town}`,
    description: `Découvrez le ${name}, une maison entièrement rénovée avec piscine et grand jardin à ${town}, en Dordogne.`,
  },
};

/** Ajouter un chemin /images/… et un alt décrivant la vraie photo pour l’afficher. */
export const photos = {
  hero: { id: "hero", label: "Le domaine", src: "", alt: "" },
  house: { id: "house", label: "La maison", src: "", alt: "" },
  kyotoBed: {
    id: "kyoto-bed",
    label: "Kyoto — le lit",
    src: "/images/bedrooms/kyoto/kyoto-lit.webp",
    alt: "Lit de la suite Kyoto avec du linge blanc et un coussin à motif japonais, devant une fresque de samouraï.",
    orientation: "portrait",
  },
  kyotoBedDetail: {
    id: "kyoto-bed-detail",
    label: "Kyoto — détails du lit",
    src: "/images/bedrooms/kyoto/kyoto-lit-detail.webp",
    alt: "Vue rapprochée du linge de lit, des oreillers blancs et du coussin japonais de la suite Kyoto.",
    orientation: "portrait",
  },
  kyotoBedBathroom: {
    id: "kyoto-bed-bathroom",
    label: "Kyoto — chambre et salle de bain",
    src: "/images/bedrooms/kyoto/kyoto-lit-salle-de-bain.webp",
    alt: "Lit de la suite Kyoto et porte coulissante vitrée ouverte sur la douche attenante.",
    orientation: "portrait",
  },
  kyotoBedroom: {
    id: "kyoto-bedroom",
    label: "Kyoto — l’espace nuit",
    src: "/images/bedrooms/kyoto/kyoto-chambre.webp",
    alt: "Lit de la suite Kyoto vu depuis son pied, avec la fresque de samouraï et l’accès à la salle de bain sur la gauche.",
    orientation: "portrait",
  },
  kyotoSittingAreaGarden: {
    id: "kyoto-sitting-area-garden",
    label: "Kyoto — le salon côté jardin",
    src: "/images/bedrooms/kyoto/kyoto-salon-cote-jardin.webp",
    alt: "Canapé et table basse du coin salon de Kyoto, baignés de lumière devant le jardin.",
    orientation: "portrait",
  },
  kyotoDecor: {
    id: "kyoto-decor",
    label: "Kyoto — détails de décoration",
    src: "/images/bedrooms/kyoto/kyoto-decoration.webp",
    alt: "Livres et objet décoratif au premier plan, avec le lit et la fresque de samouraï de Kyoto en arrière-plan.",
    orientation: "portrait",
  },
  kyotoWardrobe: {
    id: "kyoto-wardrobe",
    label: "Kyoto — les rangements",
    src: "/images/bedrooms/kyoto/kyoto-rangements.webp",
    alt: "Rangements ouverts de la suite Kyoto avec une penderie, des étagères, du linge plié et un miroir mural.",
    orientation: "portrait",
  },
  kyotoBathroom: {
    id: "kyoto-bathroom",
    label: "Kyoto — la salle de bain",
    src: "/images/bedrooms/kyoto/kyoto-salle-de-bain.webp",
    alt: "Salle de bain de Kyoto avec un meuble blanc à deux vasques, de grands miroirs à cadre noir et un sèche-serviettes.",
    orientation: "portrait",
  },
  kyotoShowerToilet: {
    id: "kyoto-shower-toilet",
    label: "Kyoto — la douche et les toilettes",
    src: "/images/bedrooms/kyoto/kyoto-douche-toilettes.webp",
    alt: "Douche de Kyoto avec une paroi vitrée et une robinetterie noire, à côté des toilettes et du sèche-serviettes.",
    orientation: "portrait",
  },
  doubleRoom: {
    id: "double-room",
    label: "Chambre La Double — vue d’ensemble",
    src: "/images/bedrooms/chambre-double/chambre-double-vue-ensemble.webp",
    alt: "Vue d’ensemble de la Chambre La Double avec deux lits côte à côte, une tête de lit verte, des tableaux animaliers et une fenêtre donnant sur les arbres.",
    orientation: "portrait",
  },
  doubleRoomBeds: {
    id: "double-room-beds",
    label: "Chambre La Double — les lits",
    src: "/images/bedrooms/chambre-double/chambre-double-lits-vue-face.webp",
    alt: "Deux lits côte à côte vus de face, avec du linge blanc, des plaids verts et un coussin à motifs devant la tête de lit verte.",
    orientation: "portrait",
  },
  doubleRoomStorage: {
    id: "double-room-storage",
    label: "Chambre La Double — les rangements",
    src: "/images/bedrooms/chambre-double/chambre-double-rangements.webp",
    alt: "Vue depuis les lits de la Chambre La Double vers le placard aux portes vertes et le bureau en bois près de la fenêtre.",
    orientation: "portrait",
  },
  doubleRoomDesk: {
    id: "double-room-desk",
    label: "Chambre La Double — le coin bureau",
    src: "/images/bedrooms/chambre-double/chambre-double-bureau-fenetre.webp",
    alt: "Coin bureau de la Chambre La Double avec une chaise, une lampe et un miroir rond près de la fenêtre, sous le climatiseur mural.",
    orientation: "portrait",
  },
  doubleRoomHeadboard: {
    id: "double-room-headboard",
    label: "Chambre La Double — la tête de lit",
    src: "/images/bedrooms/chambre-double/chambre-double-tete-de-lit.webp",
    alt: "Tête de lit verte de la Chambre La Double, ornée de petites plantes et de décorations en forme de champignons, sous deux tableaux animaliers.",
    orientation: "portrait",
  },
  doubleRoomPlaids: {
    id: "double-room-plaids",
    label: "Chambre La Double — les plaids",
    src: "/images/bedrooms/chambre-double/chambre-double-plaids.webp",
    alt: "Vue rapprochée de la maille d’un plaid vert au pied des lits de la Chambre La Double, avec les oreillers et la fenêtre en arrière-plan.",
    orientation: "portrait",
  },
  doubleRoomForest: {
    id: "double-room-forest",
    label: "Chambre La Double — l’esprit forêt",
    src: "/images/bedrooms/chambre-double/chambre-double-decoration-foret.webp",
    alt: "Tableau d’un renard dans une forêt aux couleurs d’automne, près du lit et de son chevet en bois dans la Chambre La Double.",
    orientation: "portrait",
  },
  doubleRoomRoeDeer: {
    id: "double-room-roe-deer",
    label: "Chambre La Double — le chevreuil",
    src: "/images/bedrooms/chambre-double/chambre-double-tableau-chevreuil.webp",
    alt: "Détail d’un tableau représentant un chevreuil dans une prairie, au-dessus de la tête de lit verte de la Chambre La Double.",
    orientation: "portrait",
  },
  doubleRoomDeer: {
    id: "double-room-deer",
    label: "Chambre La Double — le cerf",
    src: "/images/bedrooms/chambre-double/chambre-double-tableau-cerf.webp",
    alt: "Tableau d’un cerf en forêt au-dessus de la tête de lit de la Chambre La Double, avec de petites plantes et une décoration en forme de champignon.",
    orientation: "portrait",
  },
  azurRoom: {
    id: "azur-room",
    label: "Chambre Azur — vue d’ensemble",
    src: "/images/bedrooms/azur/chambre-azur-vue-ensemble.webp",
    alt: "Vue d’ensemble de la Chambre Azur avec deux lits côte à côte, une tête de lit bleue, des tableaux de voilier et de phare, et un tapis au pied des lits.",
    orientation: "portrait",
  },
  azurBeds: {
    id: "azur-beds",
    label: "Chambre Azur — les lits",
    src: "/images/bedrooms/azur/chambre-azur-lits.webp",
    alt: "Deux lits côte à côte vus de face dans la Chambre Azur, avec du linge blanc, des plaids bleus et des coussins à motifs de voiliers.",
    orientation: "portrait",
  },
  azurWindow: {
    id: "azur-window",
    label: "Chambre Azur — le côté fenêtre",
    src: "/images/bedrooms/azur/chambre-azur-cote-fenetre.webp",
    alt: "Vue des lits de la Chambre Azur près de la fenêtre donnant sur les arbres, avec le climatiseur mural, une suspension et un macramé.",
    orientation: "portrait",
  },
  azurStorage: {
    id: "azur-storage",
    label: "Chambre Azur — les rangements",
    src: "/images/bedrooms/azur/chambre-azur-rangements.webp",
    alt: "Placard aux portes bleues de la Chambre Azur à côté de la fenêtre, avec les plaids au pied des lits au premier plan.",
    orientation: "portrait",
  },
  azurHeadboard: {
    id: "azur-headboard",
    label: "Chambre Azur — la tête de lit",
    src: "/images/bedrooms/azur/chambre-azur-tete-de-lit.webp",
    alt: "Tête de lit bleue de la Chambre Azur, avec des liseuses noires, de petites décorations marines et des tableaux de voilier et de phare.",
    orientation: "portrait",
  },
  azurCushions: {
    id: "azur-cushions",
    label: "Chambre Azur — coussins et macramé",
    src: "/images/bedrooms/azur/chambre-azur-coussins-macrame.webp",
    alt: "Coussins blancs et coussin rayé à motifs de voiliers dans la Chambre Azur, sous un tableau de bateau et un macramé mural.",
    orientation: "portrait",
  },
  azurDecor: {
    id: "azur-decor",
    label: "Chambre Azur — l’ambiance bord de mer",
    src: "/images/bedrooms/azur/chambre-azur-ambiance.webp",
    alt: "Lit de la Chambre Azur vu depuis le pied, avec un plaid bleu à franges, des tableaux marins, des oiseaux décoratifs et un miroir soleil au mur.",
    orientation: "portrait",
  },
  azurPlaids: {
    id: "azur-plaids",
    label: "Chambre Azur — les plaids bleus",
    src: "/images/bedrooms/azur/chambre-azur-plaids.webp",
    alt: "Vue rapprochée de la maille d’un plaid bleu sur les lits de la Chambre Azur, avec les coussins, les tableaux et le miroir soleil en arrière-plan.",
    orientation: "portrait",
  },
  commonBathroomBasins: {
    id: "common-bathroom-basins",
    label: "Salle de bain commune — la double vasque",
    src: "/images/house/salle-de-bain-commune/salle-de-bain-commune-double-vasque.webp",
    alt: "Meuble blanc à double vasque de la salle de bain commune, surmonté d’un grand miroir, à côté d’une fenêtre au vitrage dépoli.",
    orientation: "portrait",
  },
  commonBathroomOverview: {
    id: "common-bathroom-overview",
    label: "Salle de bain commune — vue d’ensemble",
    src: "/images/house/salle-de-bain-commune/salle-de-bain-commune-vue-ensemble.webp",
    alt: "Vue d’ensemble de la salle de bain commune depuis l’entrée, avec le meuble à double vasque à gauche, la baignoire à droite et une fenêtre au fond.",
    orientation: "portrait",
  },
  commonBathroomBathtub: {
    id: "common-bathroom-bathtub",
    label: "Salle de bain commune — la baignoire",
    src: "/images/house/salle-de-bain-commune/salle-de-bain-commune-baignoire.webp",
    alt: "Baignoire blanche de la salle de bain commune avec une paroi vitrée, des étagères d’angle noires et un tapis beige, près de la fenêtre.",
    orientation: "portrait",
  },
  commonBathroomShower: {
    id: "common-bathroom-shower",
    label: "Salle de bain commune — la douche",
    src: "/images/house/salle-de-bain-commune/salle-de-bain-commune-douche.webp",
    alt: "Douchette sur sa barre murale et paroi vitrée de la baignoire de la salle de bain commune, devant un carrelage clair en relief.",
    orientation: "portrait",
  },
  commonBathroomBasinDetails: {
    id: "common-bathroom-basin-details",
    label: "Salle de bain commune — détails des vasques",
    src: "/images/house/salle-de-bain-commune/salle-de-bain-commune-details-vasques.webp",
    alt: "Vue rapprochée des deux vasques blanches et de leurs robinets chromés, avec des accessoires aux tons naturels devant le miroir de la salle de bain commune.",
    orientation: "portrait",
  },
  commonBathroomTowelRail: {
    id: "common-bathroom-towel-rail",
    label: "Salle de bain commune — le sèche-serviettes",
    src: "/images/house/salle-de-bain-commune/salle-de-bain-commune-seche-serviettes.webp",
    alt: "Sèche-serviettes blanc de la salle de bain commune entre la porte et le grand miroir, avec le meuble vasque au premier plan.",
    orientation: "portrait",
  },
  commonToilets: {
    id: "common-toilets",
    label: "Toilettes communes — vue d’ensemble",
    src: "/images/house/toilettes-communes/toilettes-communes-vue-ensemble.webp",
    alt: "Vue d’ensemble des toilettes communes depuis la porte, avec un WC blanc, deux étagères en bois, une plante retombante et une fenêtre.",
    orientation: "portrait",
    objectPosition: "50% 75%",
  },
  commonToiletsWindow: {
    id: "common-toilets-window",
    label: "Toilettes communes — la fenêtre et les étagères",
    src: "/images/house/toilettes-communes/toilettes-communes-fenetre-etageres.webp",
    alt: "Fenêtre des toilettes communes à côté des étagères en bois, avec une applique noire, une plante retombante et de petits pots décoratifs.",
    orientation: "portrait",
  },
  commonToiletsFront: {
    id: "common-toilets-front",
    label: "Toilettes communes — vue de face",
    src: "/images/house/toilettes-communes/toilettes-communes-vue-face.webp",
    alt: "Vue de face du WC blanc des toilettes communes, sous deux étagères en bois décorées de petites plantes, avec un dérouleur noir sur le mur gauche.",
    orientation: "portrait",
  },
  living: { id: "living", label: "Les pièces de vie", src: "", alt: "" },
  kitchen: {
    id: "kitchen",
    label: "La cuisine — vue d’ensemble",
    src: "/images/house/cuisine/cuisine-vue-ensemble.webp",
    alt: "Vue d’ensemble de la cuisine avec des meubles vert foncé, des plans de travail aspect bois, un four encastré et un espace repas central.",
    orientation: "portrait",
  },
  kitchenLayout: {
    id: "kitchen-layout",
    label: "La cuisine — l’agencement",
    src: "/images/house/cuisine/cuisine-agencement.webp",
    alt: "Vue de la cuisine avec ses rangements vert foncé, l’évier sous la fenêtre et un lave-linge installé sous le plan de travail.",
    orientation: "portrait",
  },
  kitchenCoffee: {
    id: "kitchen-coffee",
    label: "La cuisine — le coin café",
    src: "/images/house/cuisine/cuisine-coin-cafe.webp",
    alt: "Coin café de la cuisine avec une machine noire, une tasse sur sa soucoupe, une bouilloire, une corbeille et des planches à découper sous une plante retombante.",
    orientation: "portrait",
  },
  kitchenSink: {
    id: "kitchen-sink",
    label: "La cuisine — l’évier et la fenêtre",
    src: "/images/house/cuisine/cuisine-evier-fenetre.webp",
    alt: "Évier blanc et robinet noir de la cuisine devant la fenêtre donnant sur les arbres, avec un égouttoir et un plan de travail aspect bois.",
    orientation: "portrait",
  },
  kitchenHob: {
    id: "kitchen-hob",
    label: "La cuisine — la plaque de cuisson",
    src: "/images/house/cuisine/cuisine-plaque-cuisson.webp",
    alt: "Plaque de cuisson noire de la cuisine sous la hotte et les meubles hauts, avec un mixeur et des condiments sur le plan de travail.",
    orientation: "portrait",
  },
  kitchenDining: {
    id: "kitchen-dining",
    label: "La cuisine — l’espace repas",
    src: "/images/house/cuisine/cuisine-espace-repas.webp",
    alt: "Espace repas de la cuisine avec des chaises et un plateau décoratif portant des bougies et un petit vase, devant les ouvertures vers l’extérieur.",
    orientation: "portrait",
  },
  kitchenWorktop: {
    id: "kitchen-worktop",
    label: "La cuisine — le plan de travail",
    src: "/images/house/cuisine/cuisine-plan-travail.webp",
    alt: "Plan de travail de la cuisine avec un bloc à couteaux, une carafe filtrante, une bouilloire, des planches à découper et une corbeille sous une étagère noire.",
    orientation: "portrait",
  },
  terrace: { id: "terrace", label: "La terrasse", src: "", alt: "" },
  garden: {
    id: "garden",
    label: "Le jardin",
    src: "/images/outdoors/jardin-vue-ensemble.webp",
    alt: "Vue du jardin arboré, avec une allée courbe et les marches de la terrasse au premier plan.",
    orientation: "portrait",
    objectPosition: "50% 75%",
  },
  gardenAutumn: {
    id: "garden-autumn",
    label: "Les couleurs d’automne",
    src: "/images/outdoors/jardin-arbre-automne.webp",
    alt: "Arbre au feuillage doré au milieu de la pelouse, près d’un lampadaire et d’une allée.",
    orientation: "portrait",
  },
  gardenPath: {
    id: "garden-path",
    label: "Sous les arbres",
    src: "/images/outdoors/jardin-allee-arboree.webp",
    alt: "Soleil filtrant entre les arbres du jardin, au-dessus d’une allée bordée de pelouse.",
    orientation: "portrait",
  },
  pool: { id: "pool", label: "La piscine", src: "", alt: "" },
  equestrian: {
    id: "equestrian",
    label: "Les installations équestres",
    src: "",
    alt: "",
  },
} satisfies Record<string, DomainPhoto>;

/** La première photo renseignée de chaque album sert de couverture. */
export const galleryAlbums: readonly GalleryAlbum[] = [
  {
    id: "kyoto",
    title: "Suite Kyoto",
    description: "La chambre, son coin salon et sa salle de bain.",
    photos: [
      photos.kyotoBed,
      photos.kyotoBedDetail,
      photos.kyotoBedBathroom,
      photos.kyotoBedroom,
      photos.kyotoSittingAreaGarden,
      photos.kyotoDecor,
      photos.kyotoWardrobe,
      photos.kyotoBathroom,
      photos.kyotoShowerToilet,
    ],
  },
  {
    id: "chambre-double",
    title: "Chambre La Double",
    description: "Les lits, le coin bureau et une décoration inspirée de la nature.",
    photos: [
      photos.doubleRoom,
      photos.doubleRoomBeds,
      photos.doubleRoomStorage,
      photos.doubleRoomDesk,
      photos.doubleRoomHeadboard,
      photos.doubleRoomPlaids,
      photos.doubleRoomForest,
      photos.doubleRoomRoeDeer,
      photos.doubleRoomDeer,
    ],
  },
  {
    id: "chambre-azur",
    title: "Chambre Azur",
    description: "Les lits, les rangements et une décoration inspirée du bord de mer.",
    photos: [
      photos.azurRoom,
      photos.azurBeds,
      photos.azurWindow,
      photos.azurStorage,
      photos.azurHeadboard,
      photos.azurCushions,
      photos.azurDecor,
      photos.azurPlaids,
    ],
  },
  {
    id: "cuisine",
    title: "La cuisine",
    description: "L’agencement, le coin café, la cuisson et l’espace repas.",
    photos: [
      photos.kitchen,
      photos.kitchenLayout,
      photos.kitchenCoffee,
      photos.kitchenSink,
      photos.kitchenHob,
      photos.kitchenDining,
      photos.kitchenWorktop,
    ],
  },
  {
    id: "salle-de-bain-commune",
    title: "Salle de bain commune",
    description: "La baignoire, la double vasque et les équipements de la salle de bain.",
    photos: [
      photos.commonBathroomBasins,
      photos.commonBathroomOverview,
      photos.commonBathroomBathtub,
      photos.commonBathroomShower,
      photos.commonBathroomBasinDetails,
      photos.commonBathroomTowelRail,
    ],
  },
  {
    id: "toilettes-communes",
    title: "Toilettes communes",
    description: "Les toilettes, la fenêtre et les détails de décoration.",
    photos: [
      photos.commonToilets,
      photos.commonToiletsWindow,
      photos.commonToiletsFront,
    ],
  },
  {
    id: "garden",
    title: "Le jardin",
    description: "Les allées, les arbres et les couleurs du jardin.",
    photos: [photos.garden, photos.gardenAutumn, photos.gardenPath],
  },
];

export const galleryPlaceholders: readonly DomainPhoto[] = [
  photos.house, photos.kyotoBed, photos.living, photos.kitchen,
  photos.terrace, photos.garden, photos.pool, photos.equestrian,
];

export const navigation = [
  { id: "accueil", label: "Accueil" },
  { id: "domaine", label: "Le domaine" },
  { id: "maison", label: "La maison" },
  { id: "equipements", label: "Équipements" },
  { id: "exterieurs", label: "Extérieurs" },
  { id: "galerie", label: "Galerie" },
  { id: "informations", label: "Informations pratiques" },
  { id: "contact", label: "Contact" },
] as const;

export const addressText = `${domain.address.street}, ${domain.address.postalCode} ${domain.address.town}, ${domain.address.country}`;
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressText)}`;
