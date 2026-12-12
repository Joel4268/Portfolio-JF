(function () {
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var D = 'https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/', GH = 'https://github.com/ferdinand4-jf';
  var ico = function (n) { return D + n + '/' + n + '-original.svg'; };

  /* Parcours (identique au CV) */
  var BUL = ['Conception et mise en œuvre complète de DockerOpt, plateforme de visualisation et d\'optimisation des ressources des applications conteneurisées sous Docker (déployée en production).', 'Mise en place de la collecte de métriques système et conteneurs avec Prometheus et cAdvisor ; développement de l\'interface de supervision responsive en React.js / Vite et du backend Node.js avec PostgreSQL.', 'Conteneurisation globale, configuration de pipelines CI/CD Jenkins (build, tests, déploiement automatisé) et sécurisation des processus d\'intégration continue.'];
  var TL = [
    ['Formation', [
      ['2025 – 2026', 'Fianarantsoa', 'Master 2 Professionnel en Informatique', 'ENI Fianarantsoa', '', ''],
      ['2024 – 2025', 'Fianarantsoa', 'Master 1 Professionnel en Informatique', 'ENI Fianarantsoa', '', ''],
      ['2021 – 2024', 'Fianarantsoa', 'Licence Professionnelle en Informatique', 'ENI Fianarantsoa · Mention Bien', '', ''],
      ['2020 – 2021', 'Ambalavao', 'Baccalauréat Série C', 'Lycée Joël Sylvain, Ambalavao · Mention Assez-Bien', '', '']]],
    ['Expériences', [
      ['Depuis 2025', 'Fianarantsoa, Madagascar (CDD)', 'Développeur DevOps & Full Stack', 'ITDC MADA', BUL, 'Prometheus · cAdvisor · Node.js · PostgreSQL · React.js · Vite · Docker · Jenkins · Git / GitHub']]],
    ['Stages & projets académiques', [
      ['02/2026', 'Projet académique', 'Audit des retraits bancaires', 'ENI Fianarantsoa – Projet académique', 'Application web de supervision, d\'analyse et de contrôle des opérations de retraits bancaires.', 'Django · Python · PostgreSQL'],
      ['10/2025 – 12/2025', 'Projet de fin d\'études', 'Plateforme de recrutement et de recherche d\'emploi', 'ENI Fianarantsoa – Projet de Fin d\'Études (Master 1)', 'Conception et réalisation d\'une plateforme web centralisant la gestion des offres et des candidatures.', 'React JS · Express JS · PostgreSQL'],
      ['03/2025 – 05/2025', 'Projet académique', 'Gestion des salaires des professeurs', 'ENI Fianarantsoa – Projet académique', 'Application mobile de suivi administratif et d\'automatisation des données salariales du corps enseignant.', 'Java · MySQL'],
      ['08/2023 – 11/2023', 'Stage', 'Stage – Suivi d\'emploi des étudiants', 'Faculté des Sciences de Fianarantsoa – Stage', 'Application mobile d\'insertion professionnelle pour le suivi et la gestion des parcours étudiants.', 'Flutter · Dart · Express JS · MySQL'],
      ['09/2022 – 12/2022', 'Stage', 'Stage – Gestion des pavillons', 'Commune Urbaine d\'Ambalavao – Stage', 'Conception et implémentation d\'une application web de gestion administrative du parc immobilier municipal.', 'Laravel · MySQL · JavaScript']]]
  ];
  var EXP = [
    ['DockerOpt', 'Supervision et optimisation des ressources Docker : analyse en temps réel de la consommation des conteneurs, avec pipeline Jenkins automatisé.', 'Docker · Jenkins · Prometheus · cAdvisor · Node.js · React · PostgreSQL', 'https://docker-opt.duckdns.org', 'DevOps,Web'],
    ['EpiMad', 'Plateforme de suivi épidémiologique : collecte et cartographie des données de santé à Madagascar, avec API FastAPI, Nginx et SSL Certbot.', 'FastAPI · PostgreSQL/PostGIS · Jenkins · Nginx · Certbot', 'https://epimad.duckdns.org', 'Santé,DevOps,Web'],
    ['VonjyMed', 'Plateforme médicale qui met en relation patients et médecins, avec dossiers de santé sécurisés et stockage de documents sous MinIO.', 'NestJS · Next.js · MinIO · PostgreSQL · Docker · Jenkins', 'https://app-web-vonjy-med.duckdns.org', 'Santé,Web'],
    ['WebMap', 'Plateforme de géolocalisation pour rechercher et localiser les hôpitaux et centres de santé à Madagascar.', 'React · NestJS · PostgreSQL/PostGIS · Docker · Nginx', 'https://web-map.duckdns.org', 'Santé,Web']
  ];

  var SK = [['Frontend', ['HTML5:html5', 'CSS3:css3', 'JavaScript:javascript', 'TypeScript:typescript', 'React.js:react', 'Next.js:nextjs']],
    ['Backend', ['Node.js:nodejs', 'NestJS:nestjs', 'Express.js:express', 'Python:python', 'FastAPI:fastapi', 'Django:django', 'PHP:php', 'Laravel:laravel']],
    ['Bases de données', ['PostgreSQL / PostGIS:postgresql', 'MySQL:mysql', 'SQLite:sqlite']],
    ['Mobile', ['Flutter:flutter', 'Dart:dart', 'Java:java', 'Android Studio:androidstudio']],
    ['DevOps & outils', ['Docker:docker', 'Jenkins CI/CD:jenkins', 'Git / GitHub:github', 'Nginx:nginx', 'Certbot:', 'Workflows CI/CD:', 'Prometheus:prometheus', 'cAdvisor:', 'Grafana:grafana', 'Linux:linux']],
    ['Cloud & serveurs', ['AWS:amazonwebservices', 'Google Cloud:googlecloud', 'Serveurs VPS:']],
    ['Langues', ['Français (courant):', 'Anglais (niveau scolaire):']],
    ['Loisirs', ['Musique:', 'Football:', 'Voyages:']]];
  var shot = function (u) { return 'https://s0.wp.com/mshots/v1/' + encodeURIComponent(u) + '?w=900&h=560'; }, shot2 = function (u) { return 'https://image.thum.io/get/width/900/crop/560/' + u; };

  var shot = function (u) { return 'https://s0.wp.com/mshots/v1/' + encodeURIComponent(u) + '?w=900&h=560'; }, shot2 = function (u) { return 'https://image.thum.io/get/width/900/crop/560/' + u; };

  /* Rendu */
  $('#tl').innerHTML = TL.map(function (g) {
    return '<h3 class="gh">' + g[0] + '</h3>' + g[1].map(function (t) {
      var d = Array.isArray(t[4]) ? '<ul class="bl">' + t[4].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : (t[4] ? '<p>' + t[4] + '</p>' : '');
      return '<article class="ti"><div class="tn"><time>' + t[0] + '</time></div><div class="tb"><p class="meta">' + (g[0] === 'Formation' ? '' : '<span class="tg">' + (g[0] === 'Expériences' ? 'Expérience pro' : t[1]) + '</span>') + (g[0] === 'Formation' ? t[1] : (g[0] === 'Expériences' ? t[1] : '')) + '</p><h3>' + t[2] + '</h3><p class="sub">' + t[3] + '</p>' + d + (t[5] ? '<p class="stk">' + t[5] + '</p>' : '') + '</div></article>';
    }).join('');
  }).join('');
  $('#slider').innerHTML = EXP.map(function (p) {
    var tg = p[4].split(','), st = p[2].split(' · ');
    return '<a class="pr" href="' + p[3] + '" target="_blank" rel="noopener noreferrer" data-t="' + p[4] + '"><div class="pi"><span class="live"><i></i>En ligne</span><div class="tags">' + tg.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('') + '</div><div class="bw"><div class="bar"><i></i><i></i><i></i><span>' + p[3].replace('https://', '') + '</span></div><img loading="lazy" alt="Aperçu de ' + p[0] + '" src="' + shot(p[3]) + '" data-alt="' + shot2(p[3]) + '" onerror="if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=\'\'}"></div></div><div class="pb"><span class="n">' + p[0] + '</span><span class="go"><i class="mi">north_east</i></span><span class="d">' + p[1] + '<span class="stack">' + st.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</span></span></div></a>';
  }).join('');
  var cats = ['Tous', 'DevOps', 'Santé', 'Web'];
  $('#flts').innerHTML = cats.map(function (c, i) { return '<button class="flt' + (i ? '' : ' on') + '" data-f="' + c + '">' + c + '</button>'; }).join('') + '<span class="cnt" id="cnt"></span>';
  $('#mq').innerHTML = SK.map(function (g) { return '<div class="sk rv"><h4>' + g[0] + '</h4><div>' + g[1].map(function (s) { var a = s.split(':'); return '<span class="ch">' + (a[1] ? '<img loading="lazy" src="' + ico(a[1]) + '" alt="" onerror="this.remove()">' : '') + a[0] + '</span>'; }).join('') + '</div></div>'; }).join('');

  /* Titres : les mots montent un à un (l'accent reste en italique) */
  $$('.rh').forEach(function (el) {
    var i = 0, lab = el.textContent, w = function (t) { return t.split(/\s+/).filter(Boolean).map(function (x) { return '<span class="wd"><span style="--i:' + (i++) + '">' + x + '</span></span>'; }).join(' '); };
    el.setAttribute('aria-label', lab);
    el.innerHTML = [].map.call(el.childNodes, function (n) { return n.nodeType === 3 ? w(n.textContent) : '<em>' + w(n.textContent) + '</em>'; }).join(' ');
  });

  /* Apparitions, menu, défilement */
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .15 });
  $$('.rv,.rh').forEach(function (el) { io.observe(el); });
  var burger = $('#burger'), menu = $('#menu'), cur = $('#curtain'), cl = $('#cl'), ph = $('.ph img'), ti = $$('.ti'), tl = $('#tl'), busy = false;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, secs = $$('main section[id]'), links = $$('.menu a');
  function closeMenu() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
  burger.onclick = function () { var o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); };

  /* Rideau : 5 bandes descendent, la page saute à la section, puis le rideau se relève */
  function go(el, label, hash) {
    closeMenu();
    var jump = function () { el.scrollIntoView({ behavior: 'instant', block: 'start' }); if (hash) history.replaceState(null, '', hash); };
    if (reduce) return jump();
    if (busy) return; busy = true; cl.textContent = label; cur.dataset.s = 'in';
    setTimeout(function () { jump(); cur.dataset.s = 'out'; setTimeout(function () { cur.removeAttribute('data-s'); busy = false; }, 1100); }, 1150);
  }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var el = document.querySelector(a.getAttribute('href')); if (!el) return;
      e.preventDefault(); go(el, el.dataset.l || a.textContent.trim(), a.getAttribute('href'));
    });
  });

  /* Filtres des projets */
  var cards2 = $$('.pr'), cnt = $('#cnt');
  function filt(f) {
    var n = 0; cards2.forEach(function (c) { var ok = f === 'Tous' || c.dataset.t.split(',').indexOf(f) > -1; c.hidden = !ok; if (ok) n++; });
    cnt.textContent = n + (n > 1 ? ' projets affichés' : ' projet affiché');
    $$('.flt').forEach(function (b) { b.classList.toggle('on', b.dataset.f === f); });
  }
  $$('.flt').forEach(function (b) { b.onclick = function () { filt(b.dataset.f); }; }); filt('Tous');

  $$('.pr').forEach(function (c) { c.addEventListener('mousemove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }); });
  function onScroll() {
    var y = scrollY, mid = innerHeight * .5, best = null, bd = 1e9, cur2 = null;
    ph.style.transform = 'translateY(' + Math.min(y, 600) * .03 + 'px) scale(1.15)';
    ti.forEach(function (t) { var r = t.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid); if (d < bd) { bd = d; best = t; } });
    ti.forEach(function (t) { t.classList.toggle('act', t === best); });
    secs.forEach(function (s) { if (s.getBoundingClientRect().top <= innerHeight * .4) cur2 = s.id; });
    links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + cur2); });
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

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
