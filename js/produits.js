/* =============================================
   SOUK FASHION – Affichage Produits & Recherche
   ============================================= */

function afficherProduits(liste, idGrille) {
  const grille = document.getElementById(idGrille);
  if (!grille) return;

  if (liste.length === 0) {
    grille.innerHTML = '<p style="grid-column:span 4;text-align:center;color:rgba(13,38,72,0.4);padding:3rem 0;">Aucun produit trouvé.</p>';
    return;
  }

  grille.innerHTML = liste.map(p => `
    <div class="carte-produit" onclick="ouvrirModal(${p.id})">

      <div class="carte-image-wrap">
        <img src="${p.image}" alt="${p.nom}" class="carte-image" loading="lazy"/>
      </div>

      <div class="carte-body">
        <p class="carte-nom">${p.nom}</p>
        <p class="carte-prix">${p.prix} MAD</p>
        <button
          onclick="event.stopPropagation(); ajouterAuPanier(produits.find(x => x.id === ${p.id}), produits.find(x => x.id === ${p.id}).tailles[0])"
          class="carte-btn">
          + Ajouter au panier
        </button>
      </div>

    </div>`).join('');
}

function rechercherProduits() {
  const desktop = document.getElementById('recherche');
  const terme   = (desktop ? desktop.value : '').toLowerCase();

  ['femme', 'homme'].forEach(g => {
    const liste = terme
      ? produits.filter(p => p.genre === g && p.nom.toLowerCase().includes(terme))
      : produits.filter(p => p.genre === g);
    afficherProduits(liste, 'grille-' + g);
  });
}
