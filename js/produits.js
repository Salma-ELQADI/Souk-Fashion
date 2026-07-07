function afficherProduits(liste, idGrille) {
  const grille = document.getElementById(idGrille);
  if (!grille) return;

  if (liste.length === 0) {
    grille.innerHTML = '<p class="col-span-4 text-center text-navy/50 py-10">Aucun produit trouvé.</p>';
    return;
  }

  grille.innerHTML = liste.map(p => `
    <div class="bg-white rounded-2xl overflow-hidden shadow-sm cursor-pointer" onclick="ouvrirModal(${p.id})">

      <div class="h-56">
        <img src="${p.image}" alt="${p.nom}" class="w-full h-full object-cover" loading="lazy"/>
      </div>

      <div class="p-4">
        <h3 class="text-navy font-semibold text-sm mb-1 truncate">${p.nom}</h3>
        <span class="text-terra font-bold">${p.prix} MAD</span>
        <button
          onclick="event.stopPropagation(); ajouterAuPanier(produits.find(x => x.id === ${p.id}), produits.find(x => x.id === ${p.id}).tailles[0])"
          class="mt-3 w-full bg-navy text-cream text-xs py-2 rounded-full font-medium">
          + Ajouter au panier
        </button>
      </div>

    </div>`).join('');
}

function rechercherProduits() {
  const desktop = document.getElementById('recherche');
  const mobile  = document.getElementById('recherche-mobile');
  const terme   = ((desktop ? desktop.value : '') || (mobile ? mobile.value : '')).toLowerCase();

  ['femme', 'homme'].forEach(g => {
    const liste = terme
      ? produits.filter(p => p.genre === g && p.nom.toLowerCase().includes(terme))
      : produits.filter(p => p.genre === g);
    afficherProduits(liste, 'grille-' + g);
  });
}