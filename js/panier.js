let panier = [];

function ouvrirPanier() {
  document.getElementById('panier').classList.remove('hidden');
}

function fermerPanier() {
  document.getElementById('panier').classList.add('hidden');
}

function ajouterAuPanier(produit, taille) {
  const existant = panier.find(a => a.id === produit.id && a.taille === taille);
  if (existant) {
    existant.quantite++;
  } else {
    panier.push({ id: produit.id, nom: produit.nom, prix: produit.prix, image: produit.image, taille: taille, quantite: 1 });
  }
  afficherPanier();
  afficherNotification('✅ ' + produit.nom + ' ajouté au panier !');
}

function changerQuantite(index, delta) {
  panier[index].quantite += delta;
  if (panier[index].quantite <= 0) panier.splice(index, 1);
  afficherPanier();
}

function afficherPanier() {
  const total      = panier.reduce((s, a) => s + a.prix * a.quantite, 0);
  const nbArticles = panier.reduce((s, a) => s + a.quantite, 0);

  document.getElementById('compteur-panier').textContent = nbArticles;
  document.getElementById('total-panier').textContent    = total + ' MAD';

  const liste = document.getElementById('liste-panier');

  if (panier.length === 0) {
    liste.innerHTML = '<p class="text-navy/50 text-sm text-center mt-10">Votre panier est vide.</p>';
    return;
  }

  liste.innerHTML = panier.map((a, i) => `
    <div class="flex gap-3 bg-white rounded-xl p-3 shadow-sm">
      <img src="${a.image}" alt="${a.nom}" class="w-16 h-16 rounded-lg object-cover"/>
      <div class="flex-1">
        <p class="text-navy font-semibold text-xs">${a.nom}</p>
        <p class="text-navy/50 text-xs">Taille : ${a.taille}</p>
        <p class="text-terra font-bold text-sm">${a.prix} MAD</p>
        <div class="flex items-center gap-2 mt-1">
          <button onclick="changerQuantite(${i}, -1)" class="w-6 h-6 bg-navy/10 rounded-full text-navy text-xs font-bold">−</button>
          <span class="text-navy text-sm font-bold">${a.quantite}</span>
          <button onclick="changerQuantite(${i},  1)" class="w-6 h-6 bg-navy/10 rounded-full text-navy text-xs font-bold">+</button>
          <button onclick="changerQuantite(${i}, -99)" class="ml-auto text-red-400 text-xs">🗑️</button>
        </div>
      </div>
    </div>`).join('');
}

function commander() {
  if (panier.length === 0) {
    afficherNotification('Votre panier est vide !');
    return;
  }
  fermerPanier();
  afficherNotification('🛍️ Commande confirmée ! Merci.');
  panier = [];
  afficherPanier();
}