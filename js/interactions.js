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
      style="padding:6px 16px; border-radius:8px; font-size:0.8rem; font-weight:600; cursor:pointer;
        border:2px solid ${t === tailleChoisie ? '#0d2648' : 'rgba(13,38,72,0.15)'};
        background:${t === tailleChoisie ? '#0d2648' : 'transparent'};
        color:${t === tailleChoisie ? 'white' : '#0d2648'};">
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
  document.querySelectorAll('[id^="taille-"]').forEach(b => {
    b.style.background = 'transparent';
    b.style.border     = '2px solid rgba(13,38,72,0.15)';
    b.style.color      = '#0d2648';
  });
  const btn = document.getElementById('taille-' + t);
  if (btn) {
    btn.style.background = '#0d2648';
    btn.style.border     = '2px solid #0d2648';
    btn.style.color      = 'white';
  }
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