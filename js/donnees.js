/* =============================================
   SOUK FASHION – Produits Marocains
   Note : Remplacez les images par vos propres
   photos de vêtements pour un rendu authentique.
   ============================================= */

const produits = [

  /* -------- CAFTANS & TAKCHITA FEMME -------- */
  {
    id: 1, genre: 'femme', sous: 'caftan',
    nom: 'Caftan Royal Brodé', prix: 1850,
    image: 'img/image1.png',
    description: 'Caftan en velours royal avec broderies dorées faites à la main. Une pièce d\'exception pour les grandes occasions.',
    tailles: ['S','M','L','XL'],
    couleurs: ['#722F37','#0d2648','#1a5c2a']
  },
  {
    id: 2, genre: 'femme', sous: 'caftan',
    nom: 'Caftan Soirée Doré', prix: 2200,
    image: 'img/image2.png',
    description: 'Caftan de soirée en soie naturelle avec reflets dorés et ceinture mdamma assortie.',
    tailles: ['XS','S','M','L'],
    couleurs: ['#c8974e','#8B6914','#2c1810']
  },
  {
    id: 3, genre: 'femme', sous: 'takchita',
    nom: 'Takchita Mariage Luxe', prix: 3500,
    image: 'img/image3.png',
    description: 'Takchita deux pièces pour mariage, ornée de broderies florales et dentelle de Fès.',
    tailles: ['S','M','L'],
    couleurs: ['#fefffb','#c8974e','#722F37']
  },
  {
    id: 4, genre: 'femme', sous: 'caftan',
    nom: 'Caftan Quotidien Chic', prix: 890,
    image: 'img/image4.png',
    description: 'Caftan décontracté en crêpe léger, idéal pour le quotidien avec une touche d\'élégance.',
    tailles: ['XS','S','M','L','XL'],
    couleurs: ['#dc6e4b','#0d2648','#2c6e49']
  },
  {
    id: 5, genre: 'femme', sous: 'jabador',
    nom: 'Jabador Femme Satiné', prix: 1200,
    image: 'img/image1.png',
    description: 'Jabador féminin en tissu satiné avec broderies sur le col et les poignets.',
    tailles: ['S','M','L','XL'],
    couleurs: ['#1a3a6b','#722F37','#2c6e49']
  },
  {
    id: 6, genre: 'femme', sous: 'caftan',
    nom: 'Caftan Cérémonie Fassi', prix: 2800,
    image: 'img/image2.png',
    description: 'Caftan de cérémonie en brocart avec sfifa et khait typiques de Fès.',
    tailles: ['M','L','XL'],
    couleurs: ['#8B6914','#722F37','#0d2648']
  },
  {
    id: 7, genre: 'femme', sous: 'takchita',
    nom: 'Takchita Fiançailles', prix: 2600,
    image: 'img/image3.png',
    description: 'Takchita romantique pour fiançailles, broderies florales sur fond poudré.',
    tailles: ['XS','S','M','L'],
    couleurs: ['#f4a7b9','#c8974e','#fefffb']
  },
  {
    id: 8, genre: 'femme', sous: 'caftan',
    nom: 'Caftan Tradition Marrakchi', prix: 1600,
    image: 'img/image4.png',
    description: 'Caftan inspiré des traditions de Marrakech, couleurs riches et broderies géométriques.',
    tailles: ['S','M','L','XL'],
    couleurs: ['#2c1810','#0d2648','#1a5c2a']
  },

  /* -------- VÊTEMENTS HOMME MAROCAINS -------- */
  {
    id: 9, genre: 'homme', sous: 'djellaba',
    nom: 'Djellaba Laine Atlas', prix: 1400,
    image: 'img/image5.png',
    description: 'Djellaba en pure laine du Moyen Atlas, coupe traditionnelle avec capuche brodée.',
    tailles: ['S','M','L','XL','XXL'],
    couleurs: ['#3c2415','#0d2648','#1a1a1a']
  },
  {
    id: 10, genre: 'homme', sous: 'jabador',
    nom: 'Jabador Cérémonie Blanc', prix: 980,
    image: 'img/image6.png',
    description: 'Jabador blanc immaculé pour les cérémonies, avec broderies fines sur le col.',
    tailles: ['S','M','L','XL','XXL'],
    couleurs: ['#fefffb','#c8974e','#0d2648']
  },
  {
    id: 11, genre: 'homme', sous: 'djellaba',
    nom: 'Djellaba Lin Été', prix: 750,
    image: 'img/image7.png',
    description: 'Djellaba légère en lin pour l\'été, coupe moderne et confort optimal.',
    tailles: ['M','L','XL','XXL'],
    couleurs: ['#c8974e','#f5f0e8','#3c2415']
  },
  {
    id: 12, genre: 'homme', sous: 'burnous',
    nom: 'Burnous Grand Prestige', prix: 3200,
    image: 'img/image8.png',
    description: 'Burnous en laine de haute qualité, symbole de prestige pour les grandes occasions.',
    tailles: ['L','XL','XXL'],
    couleurs: ['#fefffb','#c8974e']
  },
  {
    id: 13, genre: 'homme', sous: 'jabador',
    nom: 'Jabador Mariage Brodé', prix: 1350,
    image: 'img/image5.png',
    description: 'Jabador luxueux pour mariages avec broderies dorées sur le col et les manches.',
    tailles: ['S','M','L','XL'],
    couleurs: ['#0d2648','#3c2415','#1a5c2a']
  },
  {
    id: 14, genre: 'homme', sous: 'djellaba',
    nom: 'Djellaba Moderne Casual', prix: 620,
    image: 'img/image6.png',
    description: 'Djellaba revisitée avec une coupe contemporaine, alliant tradition et modernité.',
    tailles: ['S','M','L','XL','XXL'],
    couleurs: ['#2c3e50','#c8974e','#3c2415']
  },
  {
    id: 15, genre: 'homme', sous: 'jabador',
    nom: 'Jabador Quotidien Confort', prix: 580,
    image: 'img/image7.png',
    description: 'Jabador décontracté en coton doux, parfait pour le quotidien.',
    tailles: ['S','M','L','XL','XXL'],
    couleurs: ['#dc6e4b','#fefffb','#0d2648']
  },
  {
    id: 16, genre: 'homme', sous: 'burnous',
    nom: 'Burnous Cérémonie Royal', prix: 2800,
    image: 'img/image8.png',
    description: 'Burnous royal pour occasions spéciales, finitions de haute couture marocaine.',
    tailles: ['L','XL','XXL'],
    couleurs: ['#fefffb','#3c2415']
  },
];
