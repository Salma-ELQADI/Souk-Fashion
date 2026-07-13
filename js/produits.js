/* =============================================
   SOUK FASHION – Affichage Produits
   ============================================= */

let wishlist = new Set();

const labelsSous = {
  caftan: 'Caftan', takchita: 'Takchita', jabador: 'Jabador',
  djellaba: 'Djellaba', burnous: 'Burnous'
};

function afficherProduits(liste, idGrille) {
  const grille = document.getElementById(idGrille);
  if (!grille) return;

  if (liste.length === 0) {
    grille.innerHTML = `
      <div style="grid-column:span 4;text-align:center;padding:4rem 0;color:rgba(13,38,72,0.4);">
        <div style="font-size:3rem;margin-bottom:1rem;">🔍</div>
        <p style="font-size:0.95rem;">Aucun produit trouvé.</p>
      </div>`;
    return;
  }

  grille.innerHTML = liste.map(p => `
    <div class="carte-produit" onclick="ouvrirModal(${p.id})">

      <div class="carte-image-wrap">
        <img src="${p.image}" alt="${p.nom}" class="carte-image" loading="lazy"/>

        <!-- Bouton wishlist -->
        <button class="carte-wishlist" onclick="event.stopPropagation(); toggleWishlist(${p.id}, this)"
          title="Ajouter aux favoris">
          ${wishlist.has(p.id) ? '<i class="fa-solid fa-heart" style="color:#dc6e4b;"></i>' : '<i class="fa-regular fa-heart" style="color:#0d2648;"></i>'}
        </button>

        <!-- Quickview overlay -->
        <div class="quickview-overlay">
          <button class="quickview-btn" onclick="event.stopPropagation(); ouvrirModal(${p.id})">
            <i class="fa-solid fa-eye"></i> Voir détails
          </button>
        </div>
      </div>

      <div class="carte-body">
        <p class="carte-nom">${p.nom}</p>
        <p class="carte-prix">${p.prix.toLocaleString('fr-MA')} MAD</p>
        <button
          onclick="event.stopPropagation(); ajouterAuPanier(produits.find(x => x.id === ${p.id}), produits.find(x => x.id === ${p.id}).tailles[0])"
          class="carte-btn">
          + Ajouter au panier
        </button>
      </div>

    </div>`).join('');
}

/* Toggle wishlist */
function toggleWishlist(id, btn) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
    btn.innerHTML = '<i class="fa-regular fa-heart" style="color:#0d2648;"></i>';
    afficherNotification('Retiré des favoris');
  } else {
    wishlist.add(id);
    btn.innerHTML = '<i class="fa-solid fa-heart" style="color:#dc6e4b;"></i>';
    afficherNotification('Ajouté aux favoris !');
  }
  mettreAJourCompteurFavoris();
}

/* Ouvrir / fermer le panneau favoris */
function ouvrirFavoris() {
  afficherFavoris();
  document.getElementById('favoris').classList.remove('hidden');
}

function fermerFavoris() {
  document.getElementById('favoris').classList.add('hidden');
}

/* Afficher les articles aimés */
function afficherFavoris() {
  const liste    = document.getElementById('liste-favoris');
  const articles = produits.filter(p => wishlist.has(p.id));

  if (articles.length === 0) {
    liste.innerHTML = `
      <p style="color:rgba(13,38,72,0.35);font-size:0.875rem;text-align:center;margin-top:3rem;line-height:1.7;">
        Aucun favori pour l'instant.<br/>
        <span style="font-size:0.8rem;">Cliquez sur 🤍 pour ajouter des pièces 👆</span>
      </p>`;
    return;
  }

  liste.innerHTML = articles.map(p => `
    <div style="display:flex;gap:12px;background:white;border-radius:1rem;padding:12px;border:1px solid rgba(13,38,72,0.06);">
      <img src="${p.image}" alt="${p.nom}"
        style="width:72px;height:72px;border-radius:0.75rem;object-fit:cover;flex-shrink:0;cursor:pointer;"
        onclick="fermerFavoris(); ouvrirModal(${p.id})"/>
      <div style="flex:1;">
        <p style="font-weight:600;font-size:0.875rem;color:#0d2648;margin-bottom:3px;">${p.nom}</p>
        <p style="font-family:'Playfair Display',serif;font-weight:800;color:#dc6e4b;font-size:1rem;margin-bottom:8px;">${p.prix.toLocaleString('fr-MA')} MAD</p>
        <div style="display:flex;gap:8px;">
          <button
            onclick="ajouterAuPanier(produits.find(x=>x.id===${p.id}), produits.find(x=>x.id===${p.id}).tailles[0]); fermerFavoris();"
            style="flex:1;background:#0d2648;color:white;border:none;padding:7px;border-radius:999px;font-size:0.75rem;font-weight:700;cursor:pointer;">
            + Panier
          </button>
          <button
            onclick="retirerFavori(${p.id})"
            style="background:none;border:1.5px solid rgba(220,110,75,0.3);color:#dc6e4b;padding:7px 12px;border-radius:999px;font-size:0.75rem;font-weight:700;cursor:pointer;">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>
    </div>`).join('');
}

/* Retirer un favori depuis le panneau */
function retirerFavori(id) {
  wishlist.delete(id);
  /* Mettre à jour le cœur sur la carte si visible */
  const btn = document.querySelector(`[onclick*="toggleWishlist(${id},"]`);
  if (btn) btn.textContent = '🤍';
  mettreAJourCompteurFavoris();
  afficherFavoris();
  afficherNotification('Retiré des favoris');
}

/* Mettre à jour le badge compteur */
function mettreAJourCompteurFavoris() {
  const badge = document.getElementById('compteur-favoris');
  if (!badge) return;
  const nb = wishlist.size;
  badge.textContent = nb;
  badge.style.display = nb > 0 ? 'flex' : 'none';
}

/* Recherche en direct */
function rechercherProduits() {
  const input = document.getElementById('recherche');
  const terme = input ? input.value.toLowerCase() : '';

  ['femme', 'homme'].forEach(g => {
    const liste = terme
      ? produits.filter(p => p.genre === g && p.nom.toLowerCase().includes(terme))
      : produits.filter(p => p.genre === g);
    afficherProduits(liste, 'grille-' + g);
    const counter = document.getElementById('count-' + g);
    if (counter) counter.textContent = liste.length;
  });
}
