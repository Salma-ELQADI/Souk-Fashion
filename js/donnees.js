const produits = [

  /* -------- FEMME -------- */
  {
    id: 1, genre: 'femme', sous: 'robe',
    nom: 'Robe Florale Été', prix: 299,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&q=80',
    description: 'Robe légère aux imprimés floraux, parfaite pour les journées estivales.',
    tailles: ['XS','S','M','L','XL'],
    couleurs: ['#dc6e4b','#0d2648','#c8974e']
  },
  {
    id: 2, genre: 'femme', sous: 'robe',
    nom: 'Robe Midi Élégante', prix: 349,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80',
    description: 'Coupe midi raffinée, idéale pour les sorties du soir.',
    tailles: ['S','M','L'],
    couleurs: ['#0d2648','#1a1a1a']
  },
  {
    id: 4, genre: 'femme', sous: 'haut',
    nom: 'T-shirt Col V Premium', prix: 149,
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&q=80',
    description: 'T-shirt col V en coton doux, basique indispensable.',
    tailles: ['XS','S','M','L','XL','XXL'],
    couleurs: ['#fefffb','#0d2648','#dc6e4b']
  },
  {
    id: 5, genre: 'femme', sous: 'pantalon',
    nom: 'Jean Taille Haute', prix: 399,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80',
    description: 'Jean taille haute coupe slim, tendance et confortable.',
    tailles: ['36','38','40','42','44'],
    couleurs: ['#1a1a6b','#333333']
  },
  {
    id: 6, genre: 'femme', sous: 'pantalon',
    nom: 'Pantalon Lin Palazzo', prix: 279,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80',
    description: 'Pantalon palazzo en lin, fluide et élégant.',
    tailles: ['S','M','L','XL'],
    couleurs: ['#c8974e','#fefffb','#0d2648']
  },
  {
    id: 7, genre: 'femme', sous: 'robe',
    nom: 'Robe Maxi Plage', prix: 259,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80',
    description: "Robe longue idéale pour la plage ou les soirées d'été.",
    tailles: ['XS','S','M','L'],
    couleurs: ['#dc6e4b','#c8974e']
  },
  {
    id: 8, genre: 'femme', sous: 'haut',
    nom: 'Cardigan Doux Oversize', prix: 229,
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&q=80',
    description: 'Cardigan oversize ultra-doux pour les journées cosy.',
    tailles: ['S','M','L','XL'],
    couleurs: ['#c8974e','#fefffb','#333333']
  },

  /* -------- HOMME -------- */
  {
    id: 9, genre: 'homme', sous: 'chemise',
    nom: 'Chemise Oxford Classique', prix: 249,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&q=80',
    description: 'Chemise Oxford intemporelle, parfaite pour bureau ou soirée.',
    tailles: ['S','M','L','XL','XXL'],
    couleurs: ['#fefffb','#0d2648','#dc6e4b']
  },
  {
    id: 10, genre: 'homme', sous: 'chemise',
    nom: 'Chemise Lin Été', prix: 219,
    image: 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=400&q=80',
    description: 'Chemise en lin respirant pour un style décontracté estival.',
    tailles: ['S','M','L','XL'],
    couleurs: ['#c8974e','#fefffb','#0d2648']
  },
  {
    id: 11, genre: 'homme', sous: 'veste',
    nom: 'Veste Blazer Navy', prix: 599,
    image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=400&q=80',
    description: 'Blazer coupe moderne, élégant et polyvalent.',
    tailles: ['S','M','L','XL'],
    couleurs: ['#0d2648','#1a1a1a']
  },
  {
    id: 12, genre: 'homme', sous: 'veste',
    nom: 'Veste Casual Bomber', prix: 449,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80',
    description: 'Bomber léger style streetwear, confort et style au quotidien.',
    tailles: ['S','M','L','XL','XXL'],
    couleurs: ['#0d2648','#333333','#dc6e4b']
  },
  {
    id: 13, genre: 'homme', sous: 'pantalon',
    nom: 'Chino Slim Fit', prix: 329,
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&q=80',
    description: 'Chino slim élégant, idéal pour toutes les occasions.',
    tailles: ['38','40','42','44','46'],
    couleurs: ['#c8974e','#0d2648','#333333']
  },
  {
    id: 14, genre: 'homme', sous: 'pantalon',
    nom: 'Jean Regular Denim', prix: 299,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80',
    description: 'Jean coupe regular en denim de qualité, indémodable.',
    tailles: ['38','40','42','44'],
    couleurs: ['#1a1a6b','#333333']
  },
  {
    id: 15, genre: 'homme', sous: 'chemise',
    nom: 'Polo Élégant Piqué', prix: 179,
    image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=400&q=80',
    description: 'Polo en piqué de coton, classique et raffiné.',
    tailles: ['S','M','L','XL','XXL'],
    couleurs: ['#0d2648','#fefffb','#dc6e4b']
  },
  {
    id: 16, genre: 'homme', sous: 'veste',
    nom: 'Manteau Laine Hiver', prix: 799,
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&q=80',
    description: 'Manteau en laine chaude coupe droite, luxueux et chaud.',
    tailles: ['S','M','L','XL'],
    couleurs: ['#0d2648','#333333','#c8974e']
  },
];