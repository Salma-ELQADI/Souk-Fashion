let produitActif  = null;
let tailleChoisie = '';

function ouvrirModal(id) {
  produitActif  = produits.find(p => p.id === id);
  tailleChoisie = produitActif.tailles[0];

  document.getElementById('photo-produit').src        = produitActif.image;
  document.getElementById('photo-produit').alt        = produitActif.nom;
  document.getElementById('nom-produit').textContent  = produitActif.nom;
  document.getElementById('desc-produit').textContent = produitActif.description;
  document.getElementById('prix-produit').textContent = produitActif.prix + ' MAD';

  document.getElementById('choix-tailles').innerHTML = produitActif.tailles.map(t => `
    <button onclick="choisirTaille('${t}')" id="taille-${t}"
      class="modal-taille-btn ${t === tailleChoisie ? 'actif' : ''}">
      ${t}
    </button>`).join('');

  document.getElementById('bouton-ajouter').onclick = () => {
    ajouterAuPanier(produitActif, tailleChoisie);
    fermerModal();
  };

  document.getElementById('fenetre-produit').classList.remove('hidden');
  document.getElementById('fond-modal').classList.remove('hidden');
}

function fermerModal() {
  document.getElementById('fenetre-produit').classList.add('hidden');
  document.getElementById('fond-modal').classList.add('hidden');
}

function choisirTaille(t) {
  tailleChoisie = t;
  document.querySelectorAll('.modal-taille-btn').forEach(b => b.classList.remove('actif'));
  const btn = document.getElementById('taille-' + t);
  if (btn) btn.classList.add('actif');
}

function choisirCouleur(c) {
  couleurChoisie = c;
  document.querySelectorAll('.bouton-couleur').forEach(b => {
    b.classList.remove('border-terra', 'scale-110');
    b.classList.add('border-white');
  });
  const btn = document.getElementById('couleur-' + c.replace('#', ''));
  if (btn) {
    btn.classList.add('border-terra', 'scale-110');
    btn.classList.remove('border-white');
  }
}

function afficherNotification(message) {
  const toast = document.getElementById('notification');
  toast.textContent = message;
  toast.classList.remove('hidden');
  toast.classList.add('toast');
  setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('toast');
  }, 3000);
}

function ouvrirFermerMenu() {
  document.getElementById('menu-mobile').classList.toggle('hidden');
}

function inscrireNewsletter(e) {
  e.preventDefault();
  afficherNotification('🎉 Inscription réussie ! -10% dans votre boîte mail.');
  document.getElementById('email-newsletter').value = '';
}