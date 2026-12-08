/* =========================================================
   LE FONCTIONNEMENT DU SITE
   (tu n'as normalement pas besoin de toucher ce fichier :
    les projets se changent dans js/projets.js)
   ========================================================= */
{
  // Texte des bandeaux qui défilent sous l'accueil
  const BANDEAU = 'Disponible du 5 avril au 4 juin 2027 ★ Web ★ Design graphique ★ Vidéo ★ Réseaux sociaux ★ ';

  // Boutons de filtre : [catégorie, texte affiché]
  const FILTRES = [['tous', 'Tous'], ['web', 'Web'], ['design', 'Design'], ['video', 'Vidéo'], ['reseaux', 'Réseaux sociaux']];

  // Protège le texte (évite qu'un caractère spécial casse la page)
  // Image, ou vidéo en boucle si le projet en a une (si la vidéo manque, l'image s'affiche)
  // YouTube en boucle (sans son). Dans l'aperçu Claude, YouTube est bloqué : on garde l'image.
  const apercu = /claude/.test(location.hostname) || location.protocol === 'file:';   // file: = fichier ouvert par double-clic : YouTube refuse (erreur 153)
  const yt = id => `<span class="yt"><iframe src="https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1&mute=1&loop=1&playlist=${encodeURIComponent(id)}&controls=0&modestbranding=1&playsinline=1&rel=0" title="Vidéo" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" tabindex="-1"></iframe></span>`;
  const media = (p, alt = '') => (p.youtube && !apercu) ? yt(p.youtube) : p.video
    ? `<video src="${esc(p.video)}" poster="${esc(p.img)}" autoplay muted loop playsinline aria-label="${esc(alt)}"></video>`
    : `<img src="${esc(p.img)}" alt="${esc(alt)}" loading="lazy">`;

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const grid = document.getElementById('grid');
  const filtres = document.querySelector('.filters');
  const dlg = document.getElementById('dlg');
  const contenu = document.getElementById('dc');
  let filtreActif = 'tous';

  // --- Bandeaux ---
  document.querySelectorAll('.rib div').forEach(d => d.textContent = BANDEAU.repeat(6));

  // --- Filtres ---
  filtres.innerHTML = FILTRES.map(([k, l]) => `<button data-f="${k}" aria-pressed="${k === 'tous'}">${l}</button>`).join('');
  filtres.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    filtreActif = b.dataset.f;
    filtres.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    afficherProjets();
  });

  // --- Cartes de projets ---
  function afficherProjets() {
    const liste = PROJETS.filter(p => filtreActif === 'tous' || (p.cat.includes(filtreActif) && !p.todo));
    grid.innerHTML = liste.map((p, i) => `
      <button class="tile t${i % 6}" data-id="${esc(p.id)}">
        <span class="tile-img">${p.img ? media(p) : `<span class="cover"><b>${esc(p.t)}</b><i>${esc(p.cover || '')}</i></span>`}</span>
        ${p.prix ? `<span class="prize">${esc(p.prix)}</span>` : ''}
        <span class="tile-txt">
          <small>${esc(p.tags.join(' · '))}</small>
          <b>${esc(p.t)}</b>
          <em>${esc(p.s)}</em>
        </span>
        <span class="tile-go">voir →</span>
      </button>`).join('');
  }
  grid.addEventListener('click', e => {
    const c = e.target.closest('.tile');
    if (c && !c.disabled) location.hash = c.dataset.id;
  });

  // --- Fenêtre détaillée d'un projet ---
  function ouvrir(id) {
    const p = PROJETS.find(x => x.id === id && !x.todo); if (!p) return;
    const liens = p.links.filter(l => l.u && l.u !== '#');
    contenu.innerHTML = `
      ${p.img ? `<div class="im">${media(p, p.t)}</div>` : ''}
      ${liens.length ? `<div class="acts-top">${p.youtube || /youtu/.test(liens[0].u) ? '<span class="acts-hint">▶ La vidéo complète est sur YouTube, clique ici :</span>' : ''}${liens.map(l => `<a class="btn pk" href="${esc(l.u)}" target="_blank" rel="noopener">${/youtu/.test(l.u) ? '▶ ' : ''}${esc(l.l)} ↗</a>`).join('')}</div>` : ''}
      <div class="in">
        <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
        <h3 id="dt">${esc(p.t)} <span class="dlg-sub">${esc(p.s)}</span></h3>
        <div class="meta"><div><b>Outils</b>${esc(p.outils)}</div><div><b>Date</b>${esc(p.date)}</div><div><b>Équipe</b>${esc(p.equipe)}</div></div>
        ${p.audio ? `<div class="player"><b>🎧 Écouter le micro-trottoir</b><audio controls preload="none" src="${esc(p.audio)}"></audio></div>` : ``}
        <h4>Le contexte</h4><p>${esc(p.ctx)}</p>
        <h4>Mon rôle</h4><p>${esc(p.role)}</p>
        <h4>Le résultat</h4><p>${esc(p.res)}</p>
        ${p.gallery ? `<h4>En photos</h4><div class="gal">${p.gallery.map(g => `<img src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy">`).join('')}</div>` : ''}
      </div>`;
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }

  // Lien direct vers un projet : monsite/#court-metrage
  function suivreLien() {
    const h = location.hash.slice(1);
    if (PROJETS.some(p => p.id === h)) ouvrir(h);
    else if (dlg.open) dlg.close();
  }
  dlg.querySelector('.x').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => {
    if (PROJETS.some(p => p.id === location.hash.slice(1))) history.replaceState(null, '', location.pathname + location.search + '#projets');
  });
  window.addEventListener('hashchange', suivreLien);

  // --- Lettres découpées façon magazine : tout texte avec class="ransom" ---
  document.querySelectorAll('.ransom').forEach(el => {
    const styles = [0, 1, 2, 0, 4, 1, 2, 4, 0, 1];
    let i = 0;
    el.innerHTML = [...el.textContent].map(ch => {
      if (ch === ' ') return '<b class="sp"></b>';
      const r = styles[i % styles.length];
      const tourne = ((i * 37) % 9) - 4;          // petite rotation différente pour chaque lettre
      i++;
      return `<b class="r${r}" style="transform:rotate(${tourne}deg)">${esc(ch)}</b>`;
    }).join('');
  });

  // --- Bande de téléphones roses (une par projet qui a une image) ---
  const feed = document.getElementById('feed');
  // Les projets "web" s'affichent dans un ordinateur, les autres dans un téléphone
  // Collage de photos : l'image principale de chaque projet (les galeries restent dans la fenêtre du projet)
  if (feed) {
    const photos = [];
    PROJETS.forEach(p => {
      if (p.img) photos.push({ src: p.img, cap: p.t, id: p.id });
    });
    const ordre = [0, 6, 2, 4, 1, 5, 3];          // mélange l'ordre
    const melange = ordre.filter(i => i < photos.length).map(i => photos[i]).concat(photos.slice(ordre.length));
    feed.innerHTML = melange.map((ph, i) => `
      <a class="snap s${i % 5}" href="#${esc(ph.id)}">
        <span class="tp"></span>
        <img src="${esc(ph.src)}" alt="${esc(ph.cap)}" loading="lazy">
        <span class="snap-cap">${esc(ph.cap)}</span>
      </a>`).join('');
  }

  // --- Formulaire de contact : ouvre la messagerie avec le message prêt à envoyer ---
  const EMAIL = 'villessechelaura@gmail.com';
  const form = document.getElementById('cform'), note = document.getElementById('cform-note');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.nom.trim() || !d.email.trim() || !d.message.trim() || !form.email.checkValidity()) {
      note.className = 'cform-note err'; note.textContent = 'Merci de remplir votre nom, un e-mail valide et votre message.'; return;
    }
    const sujet = `${d.objet} – ${d.nom}${d.entreprise ? ' (' + d.entreprise + ')' : ''}`;
    const corps = `${d.message}\n\n—\n${d.nom}${d.entreprise ? '\n' + d.entreprise : ''}\n${d.email}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
    note.className = 'cform-note';
    note.textContent = `Votre messagerie s'ouvre avec le message prêt : il ne reste qu'à cliquer sur Envoyer. Sinon, écrivez directement à ${EMAIL}.`;
  });

  afficherProjets();
  suivreLien();
}
