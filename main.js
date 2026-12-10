/* ===== Menu mobile ===== */
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open'); burger.setAttribute('aria-expanded', false);
}));

/* ===== Lien actif du menu selon la section visible ===== */
const links = [...menu.querySelectorAll('a')];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

/* ===== Année du pied de page ===== */
document.getElementById('year').textContent = new Date().getFullYear();

/* ===== Formulaire de contact =====
   - Si Formspree est configuré (VOTRE_ID remplacé) : envoi direct.
   - Sinon : ouvre votre messagerie avec le message pré-rempli. */
const form = document.getElementById('form');
const status = document.getElementById('status');
const MY_EMAIL = 'taysirbsissa1@gmail.com';

form.addEventListener('submit', async e => {
  e.preventDefault();
  const d = new FormData(form);
  if (form.action.includes('VOTRE_ID')) {
    const body = `${d.get('message')}\n\n${d.get('name')} (${d.get('email')})`;
    location.href = `mailto:${MY_EMAIL}?subject=${encodeURIComponent('Message depuis le portfolio')}&body=${encodeURIComponent(body)}`;
    status.textContent = 'Votre messagerie s’ouvre pour envoyer le message.';
    return;
  }
  try {
    const r = await fetch(form.action, { method: 'POST', body: d, headers: { Accept: 'application/json' } });
    if (!r.ok) throw 0;
    form.reset(); status.textContent = 'Merci, votre message a bien été envoyé.';
  } catch {
    status.textContent = 'L’envoi a échoué. Écrivez-moi directement par e-mail.';
  }
});


/* ===== Démo interactive du Chatbot ===== */
const openChatBtn = document.getElementById('open-chatbot-demo');
const closeChatBtn = document.getElementById('close-chatbot-demo');
const chatModal = document.getElementById('chat-modal');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatMsgs = document.getElementById('chat-msgs');

function addChatMsg(text, sender) {
  const div = document.createElement('div');
  div.className = `chat-msg ${sender}`;
  div.textContent = text;
  chatMsgs.appendChild(div);
  chatMsgs.scrollTop = chatMsgs.scrollHeight;
}

function getBotResponse(q) {
  const text = q.toLowerCase();
  if (text.includes('bonjour') || text.includes('salut') || text.includes('salam')) {
    return 'Bonjour ! Comment puis-je vous aider à découvrir le portfolio de Taysir ?';
  }
  if (text.includes('parcours') || text.includes('etude') || text.includes('étude') || text.includes('essect')) {
    return 'Taysir est étudiante en 2ᵉ année de Licence E-Business à l’ESSECT, après un baccalauréat en informatique.';
  }
  if (text.includes('competence') || text.includes('compétence') || text.includes('python') || text.includes('marketing')) {
    return 'Elle maîtrise le Digital Marketing, la gestion E-Business ainsi que Python, C/C++, CSS, PHP et les bases de données.';
  }
  if (text.includes('projet') || text.includes('chatbot') || text.includes('kidsafe')) {
    return 'Ce chatbot illustre l’intégration d’un assistant conversationnel dans une interface web moderne, aux côtés de KidSafe Ads.';
  }
  if (text.includes('contact') || text.includes('email') || text.includes('cv')) {
    return 'Vous pouvez télécharger son CV directement sur la page ou lui écrire à taysirbsissa1@gmail.com.';
  }
  return 'Merci pour votre question ! Vous pouvez me demander des infos sur sa formation, ses compétences, ses projets ou son contact.';
}

if (openChatBtn && closeChatBtn && chatModal) {
  openChatBtn.addEventListener('click', () => {
    chatModal.classList.add('open');
    chatModal.setAttribute('aria-hidden', 'false');
    chatInput?.focus();
  });
  closeChatBtn.addEventListener('click', () => {
    chatModal.classList.remove('open');
    chatModal.setAttribute('aria-hidden', 'true');
  });
  chatModal.addEventListener('click', e => {
    if (e.target === chatModal) {
      chatModal.classList.remove('open');
      chatModal.setAttribute('aria-hidden', 'true');
    }
  });
}

if (chatForm && chatInput) {
  chatForm.addEventListener('submit', e => {
    e.preventDefault();
    const val = chatInput.value.trim();
    if (!val) return;
    addChatMsg(val, 'user');
    chatInput.value = '';
    setTimeout(() => addChatMsg(getBotResponse(val), 'bot'), 250);
  });
}

/* ===== Détails complets de chaque projet (Modal) ===== */
const PROJECT_DETAILS = {
  kidsafe: {
    tag: 'Projet universitaire · Marketing digital',
    title: 'KidSafe Ads — Conformité publicitaire par IA',
    html: `
      <div>
        <h4>Contexte &amp; Problématique</h4>
        <p>Les enfants et les adolescents sont quotidiennement exposés aux contenus sponsorisés sur TikTok, YouTube et les plateformes de jeux. Les annonceurs rencontrent souvent des difficultés à appliquer strictement les réglementations encadrant la publicité destinée aux mineurs.</p>
      </div>
      <div>
        <h4>Architecture &amp; Fonctionnement</h4>
        <ul>
          <li><b>Base réglementaire (RAG) :</b> indexation des lois et chartes éthiques relatives à la protection des mineurs dans le marketing digital.</li>
          <li><b>Analyse automatisée :</b> l'agent IA évalue le texte publicitaire, le ton employé, les visuels et les paramètres de ciblage.</li>
          <li><b>Détection des risques :</b> repérage des incitations directes à l'achat, fausses promesses ou placements de produits non signalés.</li>
          <li><b>Validation humaine :</b> un rapport détaillé est généré pour le responsable marketing afin d'assurer un contrôle éthique final.</li>
        </ul>
      </div>
      <div>
        <h4>Compétences mobilisées</h4>
        <ul class="proj-chips">
          <li>Marketing Digital</li><li>Éthique &amp; Réglementation</li><li>Intelligence Artificielle (RAG)</li><li>Analyse de contenu</li>
        </ul>
      </div>
    `
  },
  'ecommerce-web': {
    tag: 'Projet personnel · Développement Web',
    title: 'Site web de gestion des articles et commandes',
    html: `
      <div>
        <h4>Présentation du projet</h4>
        <p>Développement d'une application web complète dédiée à la gestion d'une boutique en ligne, inspirée de mon expérience terrain en suivi de stock et préparation de commandes.</p>
      </div>
      <div>
        <h4>Fonctionnalités principales</h4>
        <ul>
          <li><b>Catalogue &amp; Stock :</b> ajout, modification et suppression d'articles avec mise à jour automatique des quantités disponibles.</li>
          <li><b>Parcours client :</b> navigation par catégories, recherche de produits, gestion du panier et validation de commande.</li>
          <li><b>Espace administration :</b> suivi en temps réel des commandes reçues, statuts de livraison et alertes de seuil critique.</li>
          <li><b>Base de données :</b> modélisation relationnelle (tables produits, clients, commandes, lignes de commande) avec intégrité des données.</li>
        </ul>
      </div>
      <div>
        <h4>Technologies utilisées</h4>
        <ul class="proj-chips">
          <li>HTML5</li><li>CSS3</li><li>PHP</li><li>SQL / Bases de données</li><li>Gestion de stock</li>
        </ul>
      </div>
    `
  },
  chatbot: {
    tag: 'Projet universitaire · IA & Web',
    title: 'Chatbot Assistant Interactif',
    html: `
      <div>
        <h4>Présentation &amp; Objectif</h4>
        <p>Création d'un assistant conversationnel intégré à une interface web moderne pour répondre instantanément aux questions des visiteurs et améliorer l'expérience utilisateur (UX).</p>
      </div>
      <div>
        <h4>Architecture technique</h4>
        <ul>
          <li><b>Interface conversationnelle :</b> fenêtre modale responsive, bulles de dialogue différenciées et défilement automatique de l'historique.</li>
          <li><b>Moteur de réponses :</b> analyse des mots-clés et reconnaissance d'intentions pour orienter vers le parcours, les compétences ou le CV.</li>
          <li><b>Intégration E-Business :</b> pensé pour automatiser le service client (FAQ, suivi de commande, prise de contact) 24h/24.</li>
        </ul>
      </div>
      <div>
        <h4>Technologies utilisées</h4>
        <ul class="proj-chips">
          <li>HTML5</li><li>CSS3</li><li>JavaScript (DOM)</li><li>UX Design</li><li>Logique conversationnelle</li>
        </ul>
      </div>
    `
  },
  'kpi-dashboard': {
    tag: 'Projet académique · E-Business & Data',
    title: 'Tableau de bord E-Commerce & Analyse KPI',
    html: `
      <div>
        <h4>Contexte &amp; Enjeux</h4>
        <p>Dans un environnement e-commerce, la prise de décision repose sur le suivi précis des ventes et du comportement d'achat. Ce projet centralise les données commerciales dans un tableau de bord clair.</p>
      </div>
      <div>
        <h4>Indicateurs &amp; Analyses</h4>
        <ul>
          <li><b>Performance commerciale :</b> évolution du chiffre d'affaires, panier moyen et taux de conversion par canal d'acquisition.</li>
          <li><b>Analyse produits :</b> classement des meilleures ventes, marges et taux de rotation des stocks.</li>
          <li><b>Prévention des ruptures :</b> identification des références à réapprovisionner en priorité selon la demande.</li>
        </ul>
      </div>
      <div>
        <h4>Outils &amp; Compétences</h4>
        <ul class="proj-chips">
          <li>Python</li><li>SQL</li><li>Analyse de KPI</li><li>Visualisation de données</li><li>E-Commerce</li>
        </ul>
      </div>
    `
  },
  'seo-social': {
    tag: 'Projet académique · Digital Marketing',
    title: 'Audit SEO & Stratégie Social Media',
    html: `
      <div>
        <h4>Objectif de la mission</h4>
        <p>Concevoir une stratégie digitale complète pour développer la notoriété en ligne, le trafic organique et le taux de conversion d'une enseigne de prêt-à-porter.</p>
      </div>
      <div>
        <h4>Livrables réalisés</h4>
        <ul>
          <li><b>Audit SEO :</b> recherche de mots-clés stratégiques, optimisation des balises et recommandations sur l'arborescence du site.</li>
          <li><b>Stratégie Social Media :</b> définition des personas, ligne éditoriale et calendrier de publication sur Instagram et TikTok.</li>
          <li><b>Suivi de performance :</b> mise en place d'indicateurs de mesure (portée, taux d'engagement, clics vers la boutique).</li>
        </ul>
      </div>
      <div>
        <h4>Outils &amp; Méthodes</h4>
        <ul class="proj-chips">
          <li>SEO / SEA</li><li>Social Media Marketing</li><li>Google Analytics</li><li>Canva</li><li>Content Strategy</li>
        </ul>
      </div>
    `
  },
  'odoo-bi': {
    tag: 'Projet universitaire · E-Business & BI',
    title: 'Gestion commerciale & Entrepôt de données (Odoo)',
    html: `
      <div>
        <h4>Contexte du projet</h4>
        <p>Mise en place d'une solution de gestion intégrée (ERP) pour connecter les opérations commerciales, la gestion des stocks et l'analyse décisionnelle (Business Intelligence).</p>
      </div>
      <div>
        <h4>Étapes clés</h4>
        <ul>
          <li><b>Configuration ERP :</b> paramétrage des modules Ventes, Achats, Inventaire et Facturation sous Odoo.</li>
          <li><b>Structuration des données :</b> extraction et nettoyage des données transactionnelles pour alimenter un modèle décisionnel.</li>
          <li><b>Reporting :</b> création de vues analytiques permettant de comparer les performances par période et catégorie de produits.</li>
        </ul>
      </div>
      <div>
        <h4>Environnement technique</h4>
        <ul class="proj-chips">
          <li>Odoo ERP</li><li>Data Warehousing</li><li>Business Intelligence</li><li>Bases de données</li>
        </ul>
      </div>
    `
  }
};

const projModal = document.getElementById('proj-modal');
const projModalTag = document.getElementById('proj-modal-tag');
const projModalTitle = document.getElementById('proj-modal-title');
const projModalBody = document.getElementById('proj-modal-body');
const closeProjModal = document.getElementById('close-proj-modal');
const closeProjBtn = document.getElementById('close-proj-btn');
const projContactBtn = document.getElementById('proj-contact-btn');

function hideProjModal() {
  projModal.classList.remove('open');
  projModal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.btn-project-detail').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-project');
    const data = PROJECT_DETAILS[key];
    if (!data) return;
    projModalTag.textContent = data.tag;
    projModalTitle.textContent = data.title;
    projModalBody.innerHTML = data.html;
    projModal.classList.add('open');
    projModal.setAttribute('aria-hidden', 'false');
  });
});

if (projModal) {
  closeProjModal?.addEventListener('click', hideProjModal);
  closeProjBtn?.addEventListener('click', hideProjModal);
  projContactBtn?.addEventListener('click', hideProjModal);
  projModal.addEventListener('click', e => {
    if (e.target === projModal) hideProjModal();
  });
}
