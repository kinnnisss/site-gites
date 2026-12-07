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
      description: "Suite Kyoto, Chambre Double et Chambre Azur.",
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
  bedrooms: {
    id: "bedrooms",
    label: "Suite Kyoto — vue d’ensemble",
    src: "/images/bedrooms/kyoto/kyoto-vue-ensemble.webp",
    alt: "Vue d’ensemble de la suite Kyoto, avec son lit, son décor de samouraï et sa grande baie vitrée donnant sur le jardin.",
    orientation: "portrait",
  },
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
  kyotoBedGarden: {
    id: "kyoto-bed-garden",
    label: "Kyoto — le lit côté jardin",
    src: "/images/bedrooms/kyoto/kyoto-lit-cote-jardin.webp",
    alt: "Lit de la suite Kyoto près des baies vitrées, avec un fauteuil rouge dans l’angle de la chambre.",
    orientation: "portrait",
  },
  kyotoSittingArea: {
    id: "kyoto-sitting-area",
    label: "Kyoto — le coin salon",
    src: "/images/bedrooms/kyoto/kyoto-coin-salon.webp",
    alt: "Coin salon de la suite Kyoto avec un canapé clair, une table basse, un tapis rond et une lampe près de la baie vitrée.",
    orientation: "portrait",
  },
  kyotoSittingAreaGarden: {
    id: "kyoto-sitting-area-garden",
    label: "Kyoto — le salon côté jardin",
    src: "/images/bedrooms/kyoto/kyoto-salon-cote-jardin.webp",
    alt: "Canapé et table basse du coin salon de Kyoto, baignés de lumière devant le jardin.",
    orientation: "portrait",
  },
  kyotoArmchair: {
    id: "kyoto-armchair",
    label: "Kyoto — le fauteuil près des baies",
    src: "/images/bedrooms/kyoto/kyoto-fauteuil-baies-vitrees.webp",
    alt: "Fauteuil rouge placé entre les baies vitrées de la suite Kyoto, face au jardin.",
    orientation: "portrait",
  },
  kyotoBathroomView: {
    id: "kyoto-bathroom-view",
    label: "Kyoto — depuis la salle de bain",
    src: "/images/bedrooms/kyoto/kyoto-vue-depuis-salle-de-bain.webp",
    alt: "Vue depuis la porte coulissante de la salle de bain vers la chambre Kyoto, sa télévision et ses fenêtres donnant sur le jardin.",
    orientation: "portrait",
  },
  kyotoWindows: {
    id: "kyoto-windows",
    label: "Kyoto — les baies vitrées",
    src: "/images/bedrooms/kyoto/kyoto-baies-vitrees.webp",
    alt: "Vue de la suite Kyoto le long du lit vers les grandes baies vitrées, le fauteuil rouge et le jardin.",
    orientation: "portrait",
  },
  kyotoGardenView: {
    id: "kyoto-garden-view",
    label: "Kyoto — une chambre ouverte sur le jardin",
    src: "/images/bedrooms/kyoto/kyoto-chambre-vue-jardin.webp",
    alt: "Vue depuis la tête du lit de Kyoto vers les fenêtres, le fauteuil rouge et la pelouse du jardin.",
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
  kyotoBathroomBedroom: {
    id: "kyoto-bathroom-bedroom",
    label: "Kyoto — les vasques et l’accès à la chambre",
    src: "/images/bedrooms/kyoto/kyoto-salle-de-bain-acces-chambre.webp",
    alt: "Meuble à deux vasques de la salle de bain de Kyoto, près de la porte ouverte sur la chambre.",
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
    label: "Chambre Double — vue d’ensemble",
    src: "/images/bedrooms/chambre-double/chambre-double-vue-ensemble.webp",
    alt: "Vue d’ensemble de la Chambre Double avec deux lits côte à côte, une tête de lit verte, des tableaux animaliers et une fenêtre donnant sur les arbres.",
    orientation: "portrait",
  },
  doubleRoomBeds: {
    id: "double-room-beds",
    label: "Chambre Double — les lits",
    src: "/images/bedrooms/chambre-double/chambre-double-lits-vue-face.webp",
    alt: "Deux lits côte à côte vus de face, avec du linge blanc, des plaids verts et un coussin à motifs devant la tête de lit verte.",
    orientation: "portrait",
  },
  doubleRoomStorage: {
    id: "double-room-storage",
    label: "Chambre Double — les rangements",
    src: "/images/bedrooms/chambre-double/chambre-double-rangements.webp",
    alt: "Vue depuis les lits de la Chambre Double vers le placard aux portes vertes et le bureau en bois près de la fenêtre.",
    orientation: "portrait",
  },
  doubleRoomDesk: {
    id: "double-room-desk",
    label: "Chambre Double — le coin bureau",
    src: "/images/bedrooms/chambre-double/chambre-double-bureau-fenetre.webp",
    alt: "Coin bureau de la Chambre Double avec une chaise, une lampe et un miroir rond près de la fenêtre, sous le climatiseur mural.",
    orientation: "portrait",
  },
  doubleRoomHeadboard: {
    id: "double-room-headboard",
    label: "Chambre Double — la tête de lit",
    src: "/images/bedrooms/chambre-double/chambre-double-tete-de-lit.webp",
    alt: "Tête de lit verte de la Chambre Double, ornée de petites plantes et de décorations en forme de champignons, sous deux tableaux animaliers.",
    orientation: "portrait",
  },
  doubleRoomPlaids: {
    id: "double-room-plaids",
    label: "Chambre Double — les plaids",
    src: "/images/bedrooms/chambre-double/chambre-double-plaids.webp",
    alt: "Vue rapprochée de la maille d’un plaid vert au pied des lits de la Chambre Double, avec les oreillers et la fenêtre en arrière-plan.",
    orientation: "portrait",
  },
  doubleRoomForest: {
    id: "double-room-forest",
    label: "Chambre Double — l’esprit forêt",
    src: "/images/bedrooms/chambre-double/chambre-double-decoration-foret.webp",
    alt: "Tableau d’un renard dans une forêt aux couleurs d’automne, près du lit et de son chevet en bois dans la Chambre Double.",
    orientation: "portrait",
  },
  doubleRoomRoeDeer: {
    id: "double-room-roe-deer",
    label: "Chambre Double — le chevreuil",
    src: "/images/bedrooms/chambre-double/chambre-double-tableau-chevreuil.webp",
    alt: "Détail d’un tableau représentant un chevreuil dans une prairie, au-dessus de la tête de lit verte de la Chambre Double.",
    orientation: "portrait",
  },
  doubleRoomDeer: {
    id: "double-room-deer",
    label: "Chambre Double — le cerf",
    src: "/images/bedrooms/chambre-double/chambre-double-tableau-cerf.webp",
    alt: "Tableau d’un cerf en forêt au-dessus de la tête de lit de la Chambre Double, avec de petites plantes et une décoration en forme de champignon.",
    orientation: "portrait",
  },
  living: { id: "living", label: "Les pièces de vie", src: "", alt: "" },
  kitchen: { id: "kitchen", label: "La cuisine", src: "", alt: "" },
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
      photos.bedrooms,
      photos.kyotoBed,
      photos.kyotoBedDetail,
      photos.kyotoBedBathroom,
      photos.kyotoBedroom,
      photos.kyotoBedGarden,
      photos.kyotoSittingArea,
      photos.kyotoSittingAreaGarden,
      photos.kyotoArmchair,
      photos.kyotoBathroomView,
      photos.kyotoWindows,
      photos.kyotoGardenView,
      photos.kyotoDecor,
      photos.kyotoWardrobe,
      photos.kyotoBathroom,
      photos.kyotoBathroomBedroom,
      photos.kyotoShowerToilet,
    ],
  },
  {
    id: "chambre-double",
    title: "Chambre Double",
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
    id: "garden",
    title: "Le jardin",
    description: "Les allées, les arbres et les couleurs du jardin.",
    photos: [photos.garden, photos.gardenAutumn, photos.gardenPath],
  },
];

export const galleryPlaceholders: readonly DomainPhoto[] = [
  photos.house, photos.bedrooms, photos.living, photos.kitchen,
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
