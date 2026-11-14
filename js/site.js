/* Alisson Passeios · Alagoas — comportamento */
(function () {
  const S = window.SITE, P = window.PASSEIOS, INC = window.INCLUI, CAT = window.CATEGORIAS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const celular = () => matchMedia("(max-width: 760px)").matches;
  const toque = matchMedia("(hover: none)").matches;
  const vibra = (ms) => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} };

  /* ---------- WhatsApp ---------- */
  const whats = (msg) => "https://wa.me/" + (S.WHATS || "") + "?text=" + encodeURIComponent(msg);
  const abrirWhats = (msg) => window.open(whats(msg), "_blank", "noopener");
  $$(".js-whats").forEach((a) => { a.href = whats(a.dataset.msg || "Oi, Alisson!"); a.target = "_blank"; a.rel = "noopener"; });

  /* ---------- rolagem suave no computador (Lenis) ---------- */
  let lenis = null;
  if (window.Lenis && !reduz && !toque) {
    lenis = new Lenis({ lerp: 0.1 });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2 || id.startsWith("#p-")) return;
      const alvo = $(id); if (!alvo) return;
      e.preventDefault(); lenis.scrollTo(alvo, { offset: -70 });
    }));
  }

  /* ---------- o céu: cor por seção, sobe como cortina ---------- */
  const CEU = { madrugada: "#0e2430", amanhecer: "#f6efe4", mar: "#0e2430", fundo: "#102f3b", dia: "#fbf8f2", turquesa: "#e9f2ef", tarde: "#f4ebde", areia: "#f1ebe1", entardecer: "#1d2a35", noite: "#0b1c25" };
  const ceu = $("#ceu"), cortina = $("#ceu-cortina");
  let ceuAtual = "madrugada", ultimoY = scrollY, tempo = null;
  const pintaCeu = (t) => {
    if (t === ceuAtual || !CEU[t]) return;
    const descendo = scrollY >= ultimoY;
    ceuAtual = t;
    document.documentElement.style.setProperty("--ceu", CEU[t]);
    clearTimeout(tempo);
    cortina.className = "ceu-cortina" + (descendo ? "" : " de-cima");
    cortina.style.background = CEU[t];
    void cortina.offsetWidth;
    cortina.classList.add("vai");
    tempo = setTimeout(() => { ceu.style.background = CEU[t]; cortina.className = "ceu-cortina"; }, reduz ? 0 : 820);
  };
  addEventListener("scroll", () => requestAnimationFrame(() => (ultimoY = scrollY)), { passive: true });
  const ceuIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) pintaCeu(e.target.dataset.ceu); }), { rootMargin: "-50% 0px -50% 0px" });
  $$("[data-ceu]").forEach((el) => ceuIO.observe(el));
  ceu.style.background = CEU.madrugada;

  /* ---------- topo, relógio do passeio, foto da abertura, botão flutuante ---------- */
  const topo = $(".topo"), relogio = $(".relogio"), hora = $("#relogio-hora"), hero = $(".hero"), heroImg = $(".hero-foto img"), flutua = $("#flutua");
  const rodape = $(".rodape"), feedback = $("#feedback");
  const quadro = () => {
    const vh = innerHeight, max = document.documentElement.scrollHeight - vh;
    const p = max > 0 ? Math.min(1, scrollY / max) : 0;
    topo.classList.toggle("solido", scrollY > vh * 0.75);
    relogio.style.setProperty("--p", (p * 100).toFixed(2) + "%");
    $("#relogio-sol").parentElement.style.setProperty("--p", (p * 100).toFixed(2) + "%");
    const min = Math.round(5 * 60 + p * (19 * 60 - 5 * 60)); // das 5h00 às 19h00
    hora.textContent = Math.floor(min / 60) + "h" + String(Math.floor((min % 60) / 10) * 10).padStart(2, "0");
    const hz = Math.min(1, scrollY / vh);
    if (!reduz) hero.style.setProperty("--hz", hz.toFixed(3));
    const fimVisivel = rodape.getBoundingClientRect().top < vh || feedback.getBoundingClientRect().top < vh * 0.6 && feedback.getBoundingClientRect().bottom > 0;
    flutua.classList.toggle("on", scrollY > vh * 0.8 && !fimVisivel);
  };
  let pedido = false;
  addEventListener("scroll", () => { if (!pedido) { pedido = true; requestAnimationFrame(() => { pedido = false; quadro(); morfo(); carrossel(); }); } }, { passive: true });
  addEventListener("resize", () => { quadro(); morfo(); posicionaMapa(); });

  /* ---------- abertura: o que está abaixo da linha d'água fica "submerso" ----------
     copia a foto e o título pra dentro da água, com refração, luz e bolhas */
  const sub = $("#submerso"), abaixo = $(".hero-abaixo");
  ["hero-foto", "hero-sombra", "hero-acima"].forEach((c) => {
    const n = $("." + c, hero).cloneNode(true);
    $$("[id]", n).forEach((x) => x.removeAttribute("id"));
    sub.appendChild(n);
  });
  $$("img", sub).forEach((i) => i.setAttribute("alt", ""));
  const luz = document.createElement("div"); luz.className = "luz"; sub.appendChild(luz);
  for (let k = 0; k < 14; k++) {
    const b = document.createElement("i"); b.className = "borbulha";
    b.style.left = (Math.random() * 100).toFixed(1) + "%";
    b.style.setProperty("--t", (5 + Math.random() * 7).toFixed(1) + "s");
    b.style.setProperty("--d", (-Math.random() * 10).toFixed(1) + "s");
    b.style.setProperty("--s", (2 + Math.random() * 5).toFixed(1) + "px");
    abaixo.appendChild(b);
  }
  const encaixa = () => { sub.style.top = -abaixo.offsetTop + "px"; sub.style.height = hero.offsetHeight + "px"; };
  encaixa(); addEventListener("resize", encaixa); addEventListener("load", encaixa);
  if (document.fonts) document.fonts.ready.then(encaixa);
  if (!reduz && !celular()) sub.classList.add("viva");

  /* ---------- títulos: a fonte vai de fina e larga a pesada e estreita ---------- */
  const titulos = $$(".morfo");
  function morfo() {
    if (reduz) return;
    const vh = innerHeight;
    titulos.forEach((t) => {
      const r = t.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const p = Math.min(1, Math.max(0, (vh * 0.95 - r.top) / (vh * 0.45)));
      const e = 1 - Math.pow(1 - p, 3);
      t.style.setProperty("--wght", (200 + e * 220).toFixed(0));
      t.style.setProperty("--opsz", (40 + e * 104).toFixed(0));
    });
  }
  // título da abertura "engorda" ao carregar
  if (!reduz) {
    const h1 = $(".hero h1"); let t0 = null;
    const anima = (t) => {
      if (!t0) t0 = t;
      const p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 4);
      hero.style.setProperty("--wght", (200 + e * 180).toFixed(0));
      hero.style.setProperty("--opsz", (30 + e * 114).toFixed(0));
      if (p < 1) requestAnimationFrame(anima);
    };
    requestAnimationFrame(anima);
  }

  /* ---------- números que contam ---------- */
  const contaIO = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; contaIO.unobserve(e.target);
    const el = e.target, fim = Number(el.dataset.conta), pre = el.dataset.pre || "";
    if (reduz) return;
    let t0 = null;
    const passo = (t) => { if (!t0) t0 = t; const p = Math.min(1, (t - t0) / 1300); el.textContent = pre + Math.round(fim * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(passo); };
    requestAnimationFrame(passo);
  }), { threshold: 0.6 });
  $$("[data-conta]").forEach((el) => contaIO.observe(el));

  /* ---------- toque na água: bolhas ---------- */
  $$(".js-ondula").forEach((el) => el.addEventListener("pointerdown", (e) => {
    if (reduz || e.target.closest("a,button,input,label")) return;
    const r = el.getBoundingClientRect();
    for (let i = 0; i < 2; i++) {
      const b = document.createElement("span");
      b.className = "bolha"; b.style.left = e.clientX - r.left + "px"; b.style.top = e.clientY - r.top + "px";
      b.style.animationDelay = i * 0.15 + "s";
      el.appendChild(b); setTimeout(() => b.remove(), 1200);
    }
  }));

  /* ---------- botões principais puxam pro mouse (computador) ---------- */
  if (!toque && !reduz) $$(".js-ima").forEach((b) => {
    b.addEventListener("mousemove", (e) => { const r = b.getBoundingClientRect(); b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1) + "px)"; });
    b.addEventListener("mouseleave", () => (b.style.transform = ""));
  });

  /* ---------- ícones ---------- */
  const ICO = {
    transporte: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h13l4 5v6h-2"/><path d="M3 6v11h2"/><path d="M9 17h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M3 11h17"/></svg>',
    guia: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/><path d="M6 6h12"/></svg>',
    get jangadeiro() { return this.guia; },
    apoio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11a9 7 0 0 1 18 0Z"/><path d="M12 11v10"/><path d="M8 21h8"/></svg>',
    catamara: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v13"/><path d="M12 4l7 10h-7"/><path d="M3 17h18l-2 3H5z"/></svg>'
  };
  const kmTxt = (km) => (km === 0 ? "Em Maceió" : "≈ " + Math.abs(km) + " km " + (km > 0 ? "ao norte" : "ao sul"));
  const precoTxt = (p) => (p ? '<b class="b-preco">R$ ' + p + "<small>por pessoa</small></b>" : '<b class="b-preco">Valor de verão<small>direto no WhatsApp</small></b>');
  const horaTxt = (e) => e.replace(/^0/, "").replace(":", "h");

  /* ---------- MAPA DO LITORAL + jangadinha ---------- */
  const kms = P.map((p) => p.km), kmMin = Math.min(...kms), kmMax = Math.max(...kms);
  const ordem = [...P].sort((a, b) => b.km - a.km);
  const JANGADA = '<svg class="mapa-barco" id="mapa-barco" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 5 V28 H9 Z" fill="#fbf8f2"/><path d="M22 10 V28 H30 Z" fill="#d9c7a6"/><path d="M6 30 H34 L30 35 H10 Z" fill="#0e2430"/></svg>';
  $("#mapa-pontos").innerHTML = JANGADA + ordem.map((p, i) => {
    const f = (kmMax - p.km) / (kmMax - kmMin);
    const x = 6 + f * 88, y = i % 2 ? 70 : 42;
    const my = 6 + (i / (ordem.length - 1)) * 86; // no celular o litoral desce a tela, um ponto por andar
    return '<a href="#p-' + p.id + '" class="pino' + (i % 2 ? " baixo" : "") + (p.destaque ? " dest" : "") + '" data-id="' + p.id + '" data-x="' + x + '" data-y="' + y + '" data-my="' + my + '" style="--x:' + x + "%;--y:" + y + "%;--mx:24%;--my:" + my + '%">' +
      "<i></i><b>" + esc(p.curto) + "</b><small>" + (p.km === 0 ? "Maceió" : Math.abs(p.km) + " km") + "</small></a>";
  }).join("");
  const barco = $("#mapa-barco");
  const levaBarco = (pino) => {
    $$(".pino").forEach((x) => x.classList.toggle("aqui", x === pino));
    barco.style.setProperty("--bx", pino.dataset.x + "%");
    barco.style.setProperty("--by", (Number(pino.dataset.y) + (pino.classList.contains("baixo") ? -22 : 26)) + "%");
    barco.style.setProperty("--mbx", "84%");
    barco.style.setProperty("--mby", pino.dataset.my + "%");
  };
  function posicionaMapa() { const c = $('.pino[data-id="pajucara"]'); if (c && !$(".pino.aqui")) levaBarco(c), c.classList.remove("aqui"); }
  posicionaMapa();
  $$(".pino").forEach((a) => {
    a.addEventListener("mouseenter", () => levaBarco(a));
    a.addEventListener("click", (e) => {
      e.preventDefault(); levaBarco(a); vibra(12);
      setTimeout(() => { if (a.dataset.id === "pajucara") { lenis ? lenis.scrollTo("#pajucara", { offset: -70 }) : $("#pajucara").scrollIntoView(); } else abrir(a.dataset.id); }, reduz ? 0 : 650);
    });
  });

  /* ---------- FILTROS + BILHETES ---------- */
  const lista = P.filter((p) => !p.destaque);
  const usadas = Object.keys(CAT).filter((k) => lista.some((p) => p.tags.includes(k)));
  $("#filtros").innerHTML = '<button class="filtro on" data-f="todos" role="tab" aria-selected="true">Todos<small>' + lista.length + "</small></button>" +
    usadas.map((k) => '<button class="filtro" data-f="' + k + '" role="tab" aria-selected="false">' + CAT[k] + "<small>" + lista.filter((p) => p.tags.includes(k)).length + "</small></button>").join("");
  $("#bilhetes").innerHTML = lista.map((p) =>
    '<button class="bilhete sobe" data-id="' + p.id + '" data-tags="' + p.tags.join(" ") + '">' +
      '<span class="b-foto"><img src="img/' + p.fotos[0] + '.jpg" alt="" loading="lazy"><span class="b-km">' + kmTxt(p.km) + "</span>" +
        (p.embarque ? '<span class="b-hora">Busca às ' + horaTxt(p.embarque) + "</span>" : "") + "</span>" +
      '<span class="b-picote" aria-hidden="true"></span>' +
      '<span class="b-corpo">' +
        '<span class="b-regiao">' + esc(p.regiao) + "</span>" +
        '<span class="b-nome">' + esc(p.nome) + "</span>" +
        '<span class="b-resumo">' + esc(p.resumo) + "</span>" +
        '<span class="b-icones">' + p.inclui.map((k) => '<span class="chip">' + ICO[k] + INC[k][0] + "</span>").join("") + "</span>" +
        '<span class="b-pe">' + precoTxt(p.preco) + '<span class="b-ver">Ver roteiro →</span></span>' +
      "</span></button>"
  ).join("") + "";
  const bil = $("#bilhetes");
  const conta = document.createElement("div"); conta.className = "b-conta"; conta.setAttribute("aria-hidden", "true");
  bil.after(conta);
  const visiveis = () => $$(".bilhete", bil).filter((b) => !b.hidden);
  const refazConta = () => { conta.innerHTML = visiveis().map(() => "<i></i>").join(""); carrossel(); };
  $$(".bilhete").forEach((b) => b.addEventListener("click", () => abrir(b.dataset.id)));
  $$(".filtro").forEach((f) => f.addEventListener("click", () => {
    $$(".filtro").forEach((x) => { x.classList.toggle("on", x === f); x.setAttribute("aria-selected", x === f); });
    $$(".bilhete").forEach((b) => { b.hidden = !(f.dataset.f === "todos" || b.dataset.tags.split(" ").includes(f.dataset.f)); });
    bil.scrollTo({ left: 0 }); vibra(8); refazConta();
  }));
  // no celular: o bilhete do centro cresce, os dos lados recuam
  function carrossel() {
    if (!celular()) { $$(".bilhete").forEach((b) => { b.style.removeProperty("--esc"); b.style.removeProperty("--op"); }); return; }
    const r = bil.getBoundingClientRect(), meio = r.left + r.width / 2;
    let melhor = 0, menor = Infinity;
    visiveis().forEach((b, i) => {
      const br = b.getBoundingClientRect(), d = Math.abs(br.left + br.width / 2 - meio) / r.width;
      if (d < menor) { menor = d; melhor = i; }
      b.style.setProperty("--esc", (1 - Math.min(d, 1) * 0.1).toFixed(3));
      b.style.setProperty("--op", (1 - Math.min(d, 1) * 0.45).toFixed(3));
    });
    $$("i", conta).forEach((i, k) => i.classList.toggle("on", k === melhor));
  }
  bil.addEventListener("scroll", () => requestAnimationFrame(carrossel), { passive: true });
  refazConta();

  /* ---------- GAVETA DO PASSEIO ---------- */
  const g = $("#gaveta");
  let atual = null, pessoas = 2;
  function abrir(id) {
    const p = P.find((x) => x.id === id); if (!p) return;
    atual = p;
    $("#g-fotos").innerHTML = p.fotos.map((f) => '<img src="img/' + f + '.jpg" alt="' + esc(p.nome) + '">').join("");
    $("#g-regiao").textContent = p.regiao + " · " + kmTxt(p.km);
    $("#g-nome").textContent = p.nome;
    $("#g-resumo").textContent = p.resumo;
    $("#g-inclui").innerHTML = p.inclui.map((k) => '<div class="inclui">' + ICO[k] + "<span><b>" + INC[k][0] + "</b><small>" + INC[k][1] + "</small></span></div>").join("");
    let r = "";
    if (p.horario) r += '<p class="g-tit">Horário</p><p>' + esc(p.horario) + "</p>";
    if (p.roteiro) r += '<p class="g-tit">Como é o dia</p><ol class="roteiro">' + p.roteiro.map((x) => "<li><b>" + esc(x[0]) + "</b><span>" + esc(x[1]) + "</span></li>").join("") + "</ol>";
    else if (p.destaques) r += '<p class="g-tit">Pra ver por lá</p><div class="b-icones">' + p.destaques.map((d) => '<span class="chip">' + esc(d) + "</span>").join("") + "</div>";
    $("#g-roteiro").innerHTML = r;
    let x = "";
    if (p.apoio) x += '<p class="aviso"><b>Ponto de apoio:</b> ' + esc(p.apoio) + "</p>";
    if (p.taxa) x += '<p class="aviso"><b>Não incluso, pago no local:</b> ' + esc(p.taxa) + "</p>";
    if (p.obs) x += '<p class="aviso">' + esc(p.obs) + "</p>";
    if (!p.roteiro) x += '<p class="aviso">Horários e roteiro completo: me chama no WhatsApp que eu mando.</p>';
    $("#g-extra").innerHTML = x;
    $("#g-cal").hidden = !(p.embarque && $("#r-data").value);
    if (!g.open) { g.showModal(); if (lenis) lenis.stop(); document.body.style.overflow = "hidden"; }
    g.scrollTop = 0; $(".g-corpo").scrollTop = 0;
    if (location.hash !== "#p-" + id) history.replaceState(null, "", "#p-" + id);
  }
  const fechar = () => g.close();
  g.addEventListener("close", () => { if (lenis) lenis.start(); document.body.style.overflow = ""; if (location.hash.startsWith("#p-")) history.replaceState(null, "", location.pathname + location.search); });
  const doHash = () => { const m = location.hash.match(/^#p-(\w+)/); if (m) abrir(m[1]); };
  addEventListener("hashchange", doHash); doHash();
  $$(".js-abrir").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); abrir(b.dataset.id); }));
  $("#g-fechar").addEventListener("click", fechar);
  g.addEventListener("click", (e) => { if (e.target === g) fechar(); });
  // no celular: puxar a folha pra baixo fecha
  let y0 = null;
  g.addEventListener("touchstart", (e) => { y0 = g.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
  g.addEventListener("touchmove", (e) => { if (y0 === null) return; const d = e.touches[0].clientY - y0; if (d > 0) g.style.transform = "translateY(" + d * 0.6 + "px)"; }, { passive: true });
  g.addEventListener("touchend", (e) => { if (y0 === null) return; const d = e.changedTouches[0].clientY - y0; g.style.transform = ""; if (d > 120) fechar(); y0 = null; });

  const hoje = new Date(); hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
  $("#r-data").min = hoje.toISOString().slice(0, 10);
  $("#r-data").addEventListener("change", () => { $("#g-cal").hidden = !(atual && atual.embarque && $("#r-data").value); });
  $$(".contador button").forEach((b) => b.addEventListener("click", () => {
    pessoas = Math.max(1, Math.min(40, pessoas + Number(b.dataset.d)));
    $("#r-pessoas").textContent = pessoas; vibra(6);
  }));
  $("#g-reserva").addEventListener("submit", (e) => {
    e.preventDefault();
    const d = $("#r-data").value;
    const data = d ? d.split("-").reverse().join("/") : "data a combinar";
    abrirWhats("Oi, Alisson! Quero reservar o passeio *" + atual.nome + "*.\nData: " + data + "\nPessoas: " + pessoas);
  });
  // arquivo de calendário com o horário da busca no hotel
  $("#g-cal").addEventListener("click", () => {
    const d = $("#r-data").value.replace(/-/g, ""), h = atual.embarque.replace(":", "");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Alisson Passeios//PT", "BEGIN:VEVENT",
      "UID:" + Date.now() + "@alisson-passeios", "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z",
      "DTSTART;TZID=America/Maceio:" + d + "T" + h + "00", "DTEND;TZID=America/Maceio:" + d + "T150000",
      "SUMMARY:Passeio: " + atual.nome + " (Alisson Passeios)", "DESCRIPTION:Busca no hotel. " + (atual.horario || ""),
      "BEGIN:VALARM", "TRIGGER:-PT12H", "ACTION:DISPLAY", "DESCRIPTION:Amanhã tem passeio!", "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "passeio-" + atual.id + ".ics"; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });

  /* ---------- RÉGUA DE MARÉ ---------- */
  const regua = $(".regua"), mare = $("#mare");
  let abertaAntes = true;
  function nivel() {
    const m = Number(mare.value) / 10;
    $("#regua-agua").style.setProperty("--nivel", (6 + (m / 2) * 88) + "%");
    $("#regua-nivel").textContent = m.toFixed(1) + " m";
    const aberta = m <= 0.5;
    if (aberta !== abertaAntes) { vibra(aberta ? [10, 40, 10] : 25); abertaAntes = aberta; }
    regua.classList.toggle("fechada", !aberta);
    $("#regua-txt").textContent = aberta ? "Maré baixa: piscinas abertas." : m <= 1 ? "Maré subindo: piscinas fechando." : "Maré cheia: piscinas debaixo d'água.";
    $("#regua-sub").textContent = aberta ? "A jangada sai." : "A jangada espera a próxima maré baixa.";
  }
  mare.addEventListener("input", nivel); nivel();

  /* ---------- MÁSCARA EMBAÇADA: passar o dedo pra limpar ---------- */
  const cv = $("#neblina"), ctx = cv.getContext("2d");
  let limpo = false, ultimo = null;
  function neblina() {
    const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    const gr = ctx.createLinearGradient(0, 0, r.width, r.height);
    gr.addColorStop(0, "rgba(214,240,238,.94)"); gr.addColorStop(1, "rgba(180,226,224,.92)");
    ctx.fillStyle = gr; ctx.fillRect(0, 0, r.width, r.height);
    for (let i = 0; i < 260; i++) { // gotinhas
      ctx.beginPath(); ctx.arc(Math.random() * r.width, Math.random() * r.height, Math.random() * 3 + 0.6, 0, 7);
      ctx.fillStyle = "rgba(255,255,255," + (Math.random() * 0.5 + 0.2) + ")"; ctx.fill();
    }
    ctx.fillStyle = "rgba(14,36,48,.5)"; ctx.font = "600 " + Math.max(14, r.width / 26) + "px Manrope,sans-serif"; ctx.textAlign = "center";
    ctx.fillText("passa o dedo aqui", r.width / 2, r.height * 0.42);
    ctx.globalCompositeOperation = "destination-out";
  }
  const limpa = (x, y) => {
    const r = cv.getBoundingClientRect(), px = x - r.left, py = y - r.top, raio = Math.max(26, r.width / 13);
    ctx.lineCap = "round"; ctx.lineWidth = raio * 2;
    ctx.beginPath(); ctx.moveTo(ultimo ? ultimo[0] : px, ultimo ? ultimo[1] : py); ctx.lineTo(px, py); ctx.stroke();
    ultimo = [px, py];
  };
  const medeLimpo = () => {
    if (limpo) return;
    const d = ctx.getImageData(0, 0, cv.width, cv.height).data; let vazio = 0, n = 0;
    for (let i = 3; i < d.length; i += 4 * 40) { n++; if (d[i] < 40) vazio++; }
    const pct = Math.round((vazio / n) * 100);
    $("#merg-status").textContent = "Vidro " + Math.min(100, pct) + "% limpo";
    if (pct > 55) {
      limpo = true; vibra([15, 30, 15]);
      cv.style.transition = "opacity .8s"; cv.style.opacity = "0";
      const st = $("#merg-status"); st.textContent = "Limpo. Isso é Maragogi."; st.classList.add("limpo");
    }
  };
  let raspando = false;
  cv.addEventListener("pointerdown", (e) => { raspando = true; ultimo = null; cv.setPointerCapture(e.pointerId); limpa(e.clientX, e.clientY); });
  cv.addEventListener("pointermove", (e) => { if (raspando) limpa(e.clientX, e.clientY); });
  const solta = () => { if (raspando) { raspando = false; ultimo = null; medeLimpo(); } };
  cv.addEventListener("pointerup", solta); cv.addEventListener("pointercancel", solta);
  const neblinaIO = new IntersectionObserver((es) => { if (es[0].isIntersecting) { neblina(); neblinaIO.disconnect(); } });
  neblinaIO.observe(cv);
  addEventListener("resize", () => { if (!limpo && cv.width) neblina(); });

  /* ---------- CONVERSA DE RESERVA (simulação) ---------- */
  const corpo = $("#chat-corpo"), status = $("#chat-status");
  const CONVERSA = [
    ["eu", "Oi, Alisson! Quero reservar o passeio *Praia do Gunga*.\nData: sábado\nPessoas: 2", 900],
    ["ele", "Opa! Sábado tem vaga sim.", 1500],
    ["ele", "Passo no seu hotel entre 7h00 e 7h30. Me manda o nome do hotel?", 1400],
    ["eu", "Fechado! Hotel na Ponta Verde.", 1300]
  ];
  let rodou = false;
  const hhmm = (k) => "08:" + String(10 + k * 2).padStart(2, "0");
  const chatIO = new IntersectionObserver(async (es) => {
    if (!es[0].isIntersecting || rodou) return; rodou = true;
    for (let k = 0; k < CONVERSA.length; k++) {
      const [quem, txt, espera] = CONVERSA[k];
      if (quem === "ele" && !reduz) {
        status.textContent = "digitando…";
        const dig = document.createElement("div"); dig.className = "msg ele digitando"; dig.innerHTML = "<i></i><i></i><i></i>";
        corpo.appendChild(dig); await new Promise((r) => setTimeout(r, espera)); dig.remove(); status.textContent = "online";
      } else if (!reduz) await new Promise((r) => setTimeout(r, espera));
      const m = document.createElement("div"); m.className = "msg " + quem;
      m.innerHTML = esc(txt).replace(/\*(.+?)\*/g, "<b>$1</b>") + "<small>" + hhmm(k) + (quem === "eu" ? " ✓✓" : "") + "</small>";
      corpo.appendChild(m);
    }
  }, { threshold: 0.5 });
  chatIO.observe($("#chat"));

  /* ---------- POSTAIS: o tocado acende, os outros apagam ---------- */
  const postais = $("#postais");
  $$(".postal").forEach((p) => {
    p.addEventListener("mouseenter", () => { postais.classList.add("foco"); p.classList.add("ativo"); });
    p.addEventListener("mouseleave", () => { postais.classList.remove("foco"); p.classList.remove("ativo"); });
    p.addEventListener("click", () => (p.dataset.id === "pajucara" ? (lenis ? lenis.scrollTo("#pajucara", { offset: -70 }) : $("#pajucara").scrollIntoView()) : abrir(p.dataset.id)));
  });

  /* ---------- MOCHILA (salva no aparelho) ---------- */
  const ITENS = ["Protetor solar", "Roupa de banho", "Toalha", "Chapéu ou boné", "Óculos de sol", "Dinheiro ou Pix pras taxas", "Capinha à prova d'água pro celular", "Documento com foto"];
  let marcados = [];
  try { marcados = JSON.parse(localStorage.getItem("alisson-mochila") || "[]"); } catch (e) {}
  $("#mochila").innerHTML = ITENS.map((t, i) => '<li><label><input type="checkbox" data-i="' + i + '"' + (marcados.includes(i) ? " checked" : "") + "><span>" + t + "</span></label></li>").join("");
  const contaMochila = () => {
    const n = $$("#mochila input:checked").length;
    $("#mochila-conta").textContent = n === ITENS.length ? "Mochila pronta. Bom passeio!" : n + " de " + ITENS.length + " na mochila";
  };
  $$("#mochila input").forEach((c) => c.addEventListener("change", () => {
    marcados = $$("#mochila input:checked").map((x) => Number(x.dataset.i)); vibra(8);
    try { localStorage.setItem("alisson-mochila", JSON.stringify(marcados)); } catch (e) {}
    contaMochila();
  }));
  contaMochila();

  /* ---------- FEEDBACK: estrelas-do-mar ---------- */
  const NOTAS = ["", "Não curti", "Dava pra ser melhor", "Foi bom", "Muito bom!", "Perfeito, quero voltar!"];
  const ESTRELA = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4c2 0 3 7 5 11s10 3 11 5-6 6-7 10 2 11 0 12-7-4-9-4-7 5-9 4 1-8 0-12-8-8-7-10 9-1 11-5 3-11 5-11z" stroke-linejoin="round"/></svg>';
  let nota = 0;
  $("#estrelas").innerHTML = [1, 2, 3, 4, 5].map((n) => '<button type="button" class="estrela" data-n="' + n + '" aria-label="' + n + ' de 5">' + ESTRELA + "</button>").join("");
  const pintaEstrelas = (n) => $$(".estrela").forEach((b) => b.classList.toggle("on", Number(b.dataset.n) <= n));
  $$(".estrela").forEach((b) => {
    b.addEventListener("click", () => { nota = Number(b.dataset.n); pintaEstrelas(nota); $("#estrelas-txt").textContent = NOTAS[nota]; vibra(10); });
    if (!toque) { b.addEventListener("mouseenter", () => pintaEstrelas(Number(b.dataset.n))); b.addEventListener("mouseleave", () => pintaEstrelas(nota)); }
  });
  $("#fb-passeio").innerHTML = P.map((p) => "<option>" + esc(p.nome) + "</option>").join("");
  $("#fb-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!nota) { $("#estrelas-txt").textContent = "Escolha uma nota primeiro"; vibra(30); return; }
    const nome = $("#fb-nome").value.trim(), txt = $("#fb-texto").value.trim();
    abrirWhats("Feedback do passeio *" + $("#fb-passeio").value + "*\nNota: " + "⭐".repeat(nota) + " (" + nota + "/5)" + (nome ? "\nNome: " + nome : "") + (txt ? "\n\n" + txt : ""));
  });

  /* ---------- letras do rodapé: ondinha passando ---------- */
  const grande = $("#rodape-grande");
  grande.innerHTML = [...grande.textContent].map((l) => "<span>" + l + "</span>").join("");
  const letras = $$("span", grande);
  const ondinha = () => letras.forEach((l, i) => setTimeout(() => { l.classList.add("pula"); setTimeout(() => l.classList.remove("pula"), 420); }, i * 90));
  if (!reduz) {
    new IntersectionObserver((es) => { if (es[0].isIntersecting) ondinha(); }, { threshold: 0.6 }).observe(grande);
    grande.addEventListener("pointerenter", ondinha);
  }

  /* ---------- revela ao rolar ---------- */
  if ("IntersectionObserver" in window && !reduz) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    $$(".sobe").forEach((el) => io.observe(el));
  } else $$(".sobe").forEach((el) => el.classList.add("visto"));

  quadro(); morfo();
})();
