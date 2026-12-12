(function () {
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var D = 'https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/', ico = function (n) { return D + n + '/' + n + '-original.svg'; };
  var red = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* Parcours (identique au CV) */
  var BUL = ['Conception et mise en œuvre complète de DockerOpt, plateforme de visualisation et d\'optimisation des ressources des applications conteneurisées sous Docker (déployée en production : docker-opt.duckdns.org).', 'Collecte de métriques système et conteneurs avec Prometheus et cAdvisor ; interface de supervision responsive en React.js / Vite et backend Node.js avec PostgreSQL.', 'Conteneurisation globale, pipelines CI/CD Jenkins (build, tests, déploiement automatisé) et sécurisation des processus d\'intégration continue.'];
  var TL = [
    ['2020 – 2021', 'f', 'Baccalauréat Série C', 'Lycée Joël Sylvain, Ambalavao · Mention Assez-Bien'],
    ['2021 – 2024', 'f', 'Licence Professionnelle en Informatique', 'ENI Fianarantsoa · Mention Bien'],
    ['09/2022 – 12/2022', 's', 'Gestion des pavillons', 'Stage · Commune Urbaine d\'Ambalavao', 'Conception et implémentation d\'une application web de gestion administrative du parc immobilier municipal.', 'Laravel · MySQL · JavaScript'],
    ['08/2023 – 11/2023', 's', 'Suivi d\'emploi des étudiants', 'Stage · Faculté des Sciences de Fianarantsoa', 'Application mobile d\'insertion professionnelle pour le suivi et la gestion des parcours étudiants.', 'Flutter · Dart · Express JS · MySQL'],
    ['2024 – 2025', 'f', 'Master 1 Professionnel en Informatique', 'ENI Fianarantsoa'],
    ['03/2025 – 05/2025', 'a', 'Gestion des salaires des professeurs', 'Projet académique · ENI Fianarantsoa', 'Application mobile de suivi administratif et d\'automatisation des données salariales du corps enseignant.', 'Java · MySQL'],
    ['En production', 'p', 'WebMap – Plateforme de géolocalisation santé', 'Recherche d\'hôpitaux et de centres de santé à Madagascar', 'Plateforme web de géolocalisation permettant de rechercher et de localiser les hôpitaux à Madagascar.', 'NestJS · PostgreSQL / PostGIS · Docker', null, 'https://web-map.duckdns.org'],
    ['En production', 'p', 'VonjyMed – Plateforme médicale & dossiers de santé', 'Mise en relation patients / médecins et gestion sécurisée des dossiers de santé', 'Architecture réactive NestJS / Next.js avec stockage d\'objets et de documents volumineux sous MinIO. Infrastructure conteneurisée Docker, chaîne d\'intégration Jenkins, sécurisation HTTPS avec Certbot.', 'TypeScript · NestJS · Next.js · PostgreSQL · MinIO · Docker · Jenkins', null, 'https://app-web-vonjy-med.duckdns.org'],
    ['En production', 'p', 'EpiMad – Plateforme de suivi épidémiologique', 'Collecte et cartographie de données de santé à Madagascar', 'Plateforme web cartographique complète (frontend web, API REST FastAPI, base PostgreSQL / PostGIS). Déploiement automatisé avec Jenkins, reverse proxy Nginx et certificat SSL automatique Certbot.', 'Docker · Jenkins · Nginx · FastAPI · PostgreSQL / PostGIS · Certbot', null, 'https://epimad.duckdns.org'],
    ['04/2026 – 09/2026', 'p', 'Développeur DevOps & Full Stack (CDD)', 'ITDC MADA · Fianarantsoa, Madagascar · Projet DockerOpt', BUL, 'Prometheus · cAdvisor · Node.js · PostgreSQL · React.js · Vite · Docker · Jenkins · Git / GitHub', null, 'https://docker-opt.duckdns.org'],
    ['10/2025 – 12/2025', 'a', 'Plateforme de recrutement et de recherche d\'emploi', 'Projet de fin d\'études (Master 1) · ENI Fianarantsoa', 'Conception et réalisation d\'une plateforme web centralisant la gestion des offres et des candidatures.', 'React JS · Express JS · PostgreSQL'],
    ['2025 – 2026', 'f', 'Master 2 Professionnel en Informatique', 'ENI Fianarantsoa'],
    ['02/2026', 'a', 'Audit des retraits bancaires', 'Projet académique · ENI Fianarantsoa', 'Application web de supervision, d\'analyse et de contrôle des opérations de retraits bancaires.', 'Django · Python · PostgreSQL']
  ];
  var TY = { f: 'Formation', p: 'Expérience professionnelle', s: 'Stage', a: 'Projet académique' };
  var EXP = [
    ['DockerOpt', 'Plateforme de visualisation et d\'optimisation des ressources des applications conteneurisées sous Docker : analyse en temps réel de la consommation, avec pipeline CI/CD Jenkins automatisé.', 'Docker · Jenkins · Prometheus · cAdvisor · Node.js · React.js · Vite · PostgreSQL', 'https://docker-opt.duckdns.org', 'DevOps,Web'],
    ['EpiMad', 'Plateforme de suivi épidémiologique : collecte et cartographie de données de santé à Madagascar, avec API REST FastAPI, reverse proxy Nginx et certificat SSL Certbot.', 'Docker · Jenkins · Nginx · FastAPI · PostgreSQL / PostGIS · Certbot', 'https://epimad.duckdns.org', 'Santé,DevOps,Web'],
    ['VonjyMed', 'Plateforme médicale qui met en relation patients et médecins, avec dossiers de santé sécurisés et stockage de documents volumineux sous MinIO.', 'TypeScript · NestJS · Next.js · PostgreSQL · MinIO · Docker · Jenkins', 'https://app-web-vonjy-med.duckdns.org', 'Santé,Web'],
    ['WebMap', 'Plateforme web de géolocalisation pour rechercher et localiser les hôpitaux et centres de santé à Madagascar.', 'NestJS · PostgreSQL / PostGIS · Docker', 'https://web-map.duckdns.org', 'Santé,Web']
  ];
  var SK = [['Frontend', ['HTML5:html5', 'CSS3:css3', 'JavaScript:javascript', 'TypeScript:typescript', 'React.js:react', 'Next.js:nextjs']],
    ['Backend', ['Node.js:nodejs', 'NestJS:nestjs', 'Express.js:express', 'Python:python', 'FastAPI:fastapi', 'Django:django', 'PHP:php', 'Laravel:laravel']],
    ['Bases de données', ['PostgreSQL / PostGIS:postgresql', 'MySQL:mysql', 'SQLite:sqlite']],
    ['Mobile', ['Flutter:flutter', 'Dart:dart', 'Java:java', 'Android Studio:androidstudio']],
    ['DevOps & outils', ['Docker:docker', 'Jenkins CI/CD:jenkins', 'Git / GitHub:github', 'Nginx:nginx', 'Certbot:', 'Workflows CI/CD:', 'Prometheus:prometheus', 'cAdvisor:', 'Grafana:grafana', 'Administration Linux:linux']],
    ['Cloud & serveurs', ['Serveurs VPS:']],
    ['Langues', ['Français (courant):', 'Anglais (niveau scolaire):']],
    ['Loisirs', ['Musique:', 'Football:', 'Voyages:']]];
  var shot = function (u) { return 'https://s0.wp.com/mshots/v1/' + encodeURIComponent(u) + '?w=1000&h=625'; }, shot2 = function (u) { return 'https://image.thum.io/get/width/1000/crop/625/' + u; };
  var ARR = '<i class="mi">north_east</i>';

  /* Parcours : un petit menu, une chronologie par catégorie (récent en haut) */
  var TABS = [['f', 'Formation'], ['p', 'Expérience professionnelle'], ['s', 'Stage'], ['a', 'Projet académique']];
  function itemHTML(t, n) {
    var d = Array.isArray(t[4]) ? '<ul class="bl">' + t[4].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : (t[4] ? '<p class="d">' + t[4] + '</p>' : '');
    var pr = t[7] ? '<a class="lk2" href="' + t[7] + '" target="_blank" rel="noopener noreferrer">Ouvrir le projet en ligne <i class="mi">north_east</i></a>' : '';
    return '<article class="ti' + (t[7] ? ' pro' : '') + '" style="--n:' + n + '"><span class="no">' + (n < 9 ? '0' : '') + (n + 1) + '</span><div class="glass"><div class="th"><time>' + t[0] + '</time><span class="tt tp-' + t[1] + '">' + t[6] + '</span></div><h3>' + t[2] + '</h3><p class="sb">' + t[3] + '</p>' + d + (t[5] ? '<p class="st2">' + t[5] + '</p>' : '') + pr + '</div></article>';
  }
  var TYL = { f: 'Formation', p: 'Expérience professionnelle', s: 'Stage', a: 'Projet académique' };
  TL.forEach(function (t) { t[6] = t[6] || (t[2].indexOf('plateforme de recrutement') > -1 || t[3].indexOf('fin d') > -1 ? 'Projet de fin d\'études' : TYL[t[1]]); });
  var tlw = $('#tl');
  function tlScroll() {
    var its = $$('.ti'), mid = innerHeight * .5, best = null, bd = 1e9;
    its.forEach(function (t) { var r = t.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid); if (d < bd) { bd = d; best = t; } });
    its.forEach(function (t) { t.classList.toggle('act', t === best); });
    tlw.style.setProperty('--p', Math.max(0, Math.min(tlw.offsetHeight, mid - tlw.getBoundingClientRect().top)) + 'px');
  }
  function showTab(k) {
    tlw.innerHTML = TL.filter(function (t) { return t[1] === k; }).reverse().map(itemHTML).join('');
    $$('.tab').forEach(function (b) { var on = b.dataset.k === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    tlScroll();
  }
  $('#tabs').innerHTML = TABS.map(function (x) { return '<button type="button" role="tab" class="tab tb-' + x[0] + '" data-k="' + x[0] + '">' + x[1] + '<b>' + TL.filter(function (t) { return t[1] === x[0]; }).length + '</b></button>'; }).join('');
  $('#tabs').onclick = function (e) { var b = e.target.closest('.tab'); if (b) showTab(b.dataset.k); };
  addEventListener('scroll', tlScroll, { passive: true });
  showTab('f');

  /* Projets : capture du site + filtres */
  $('#slider').innerHTML = EXP.map(function (p, i) {
    return '<a class="glass pj rv" href="' + p[3] + '" target="_blank" rel="noopener noreferrer" data-t="' + p[4] + '"><div class="pb p' + (i + 1) + '"><img loading="lazy" alt="Aperçu de ' + p[0] + '" src="' + shot(p[3]) + '" data-alt="' + shot2(p[3]) + '" onerror="if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=\'\'}else{this.remove()}"><em><i></i>En ligne</em><span>' + p[0] + '</span></div><div class="t"><div class="cats">' + p[4].split(',').map(function (c) { return '<b>' + c + '</b>'; }).join('') + '</div><p>' + p[1] + '</p><div class="ch">' + p[2].split(' · ').map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div></div><span class="go">Ouvrir le projet ' + ARR + '</span></a>';
  }).join('');
  $('#flts').innerHTML = ['Tous', 'DevOps', 'Santé', 'Web'].map(function (c, i) { return '<button type="button" class="flt' + (i ? '' : ' on') + '" data-f="' + c + '">' + c + '</button>'; }).join('');
  $('#flts').onclick = function (e) {
    var b = e.target.closest('.flt'); if (!b) return;
    $$('.flt').forEach(function (x) { x.classList.toggle('on', x === b); });
    $$('.pj').forEach(function (c) { c.classList.toggle('off', b.dataset.f !== 'Tous' && c.dataset.t.split(',').indexOf(b.dataset.f) < 0); });
  };

  /* Compétences */
  var SKC = ['#6c63ff', '#2f7fd1', '#17a2a2', '#e07b3c', '#2f7fd1', '#6c63ff', '#17a2a2', '#e07b3c'];
  function chips(g) { return g[1].map(function (s) { var a = s.split(':'); return '<span' + (a[1] ? '' : ' class="n"') + '>' + (a[1] ? '<img loading="lazy" src="' + ico(a[1]) + '" alt="" onerror="this.remove()">' : '') + a[0] + '</span>'; }).join(''); }
  function showSk(k) {
    $('#mq').innerHTML = k === 'all' ? '<div class="skall">' + SK.map(function (g) { return '<div class="glass sg"><h4>' + g[0] + '</h4><div class="sk">' + chips(g) + '</div></div>'; }).join('') + '</div>' : '<div class="glass sg one"><h4>' + SK[k][0] + '<b>' + SK[k][1].length + '</b></h4><div class="sk">' + chips(SK[k]) + '</div></div>';
    $$('#sktabs .tab').forEach(function (b) { var on = b.dataset.k === String(k); b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
  }
  var skTot = SK.reduce(function (s, g) { return s + g[1].length; }, 0);
  $('#sktabs').innerHTML = '<button type="button" role="tab" class="tab" data-k="all" style="--c:#0f2f4f">Tous<b>' + skTot + '</b></button>' + SK.map(function (g, i) { return '<button type="button" role="tab" class="tab" data-k="' + i + '" style="--c:' + SKC[i] + '">' + g[0] + '<b>' + g[1].length + '</b></button>'; }).join('');
  $('#sktabs').onclick = function (e) { var b = e.target.closest('.tab'); if (b) showSk(b.dataset.k === 'all' ? 'all' : +b.dataset.k); };
  showSk(0);

  /* Menu mobile, apparitions, compteurs */
  var dd = $('#dd'), mb = $('#mb');
  function setM(o) { dd.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); }
  mb.onclick = function (e) { e.stopPropagation(); setM(!dd.classList.contains('open')); };
  document.addEventListener('click', function (e) { if (!dd.contains(e.target)) setM(false); });
  $('#menu').onclick = function (e) { if (e.target.closest('a')) setM(false); };
  addEventListener('keydown', function (e) { if (e.key === 'Escape') setM(false); });
  var io = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { threshold: .12 });
  $$('.rv').forEach(function (n) { io.observe(n); });
  function count(el) { var n = +el.dataset.n, s = el.dataset.s || '', t0 = null; if (red) { el.textContent = n + s; return; } (function f(t) { t0 = t0 || t; var p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + s; if (p < 1) requestAnimationFrame(f); })(performance.now()); }
  var co = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting) { count(x.target); co.unobserve(x.target); } }); }, { threshold: .5 });
  $$('[data-n]').forEach(function (n) { co.observe(n); });

  /* Curseur : cercle qui suit la souris + point, "Voir" sur les projets */
  if (!red && !matchMedia('(hover:none)').matches) {
    var cur = $('#cur'), dot = $('#dot'), mx = -100, my = -100, cx = -100, cy = -100;
    addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)'; cur.classList.add('on'); dot.classList.add('on'); });
    document.addEventListener('pointerleave', function () { cur.classList.remove('on'); dot.classList.remove('on'); });
    (function lp() { cx += (mx - cx) * .14; cy += (my - cy) * .14; cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'; requestAnimationFrame(lp); })();
    document.body.addEventListener('pointerover', function (e) {
      var n = e.target.closest('a,button,.sk span,.flt,input,textarea'); if (!n) return; var pj = n.classList.contains('pj');
      cur.classList.add('h'); cur.classList.toggle('v', pj); cur.textContent = pj ? 'Voir' : '';
      n.addEventListener('pointerleave', function () { cur.classList.remove('h', 'v'); cur.textContent = ''; }, { once: true });
    });
  }

  /* Formulaire */
  emailjs.init('gZlLcr5SoH6DT0ScF'); var form = $('#form'), st = $('#status'), btn = $('#send');
  function say(ok, t) { st.hidden = false; st.className = 'status ' + (ok ? 'ok' : 'ko'); st.textContent = t; }
  function validEmail(e) {
    var d = (e.split('@')[1] || '').toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(e) || /^(gmai|gmil|yaho|hotmai|outlok)\.com$/.test(d)) return Promise.resolve(false);
    return fetch('https://dns.google/resolve?name=' + d + '&type=MX').then(function (r) { return r.json(); }).then(function (j) { return !!(j.Answer && j.Answer.length); }).catch(function () { return true; });
  }
  form.onsubmit = function (ev) {
    ev.preventDefault(); if (!form.checkValidity()) return form.reportValidity();
    btn.disabled = true; btn.textContent = 'Envoi en cours…';
    validEmail($('#email').value.trim()).then(function (ok) {
      if (!ok) return say(false, "L'adresse e-mail est invalide. Veuillez vérifier votre saisie.");
      return emailjs.sendForm('service_5kjugn9', 'template_ygwbnom', form).then(function () { say(true, 'Votre message a bien été envoyé !'); form.reset(); }).catch(function () { say(false, "Une erreur est survenue lors de l'envoi."); });
    }).then(function () { btn.disabled = false; btn.textContent = 'Envoyer'; });
  };
})();
