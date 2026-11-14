/* Paçoca · Passeios em Alagoas — comportamento */
(function () {
  const S = window.SITE, P = window.PASSEIOS, INC = window.INCLUI;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* WhatsApp: com número abre a conversa; sem número abre o seletor de contato */
  const whats = (msg) => "https://wa.me/" + (S.WHATS || "") + "?text=" + encodeURIComponent(msg);
  const abrirWhats = (msg) => window.open(whats(msg), "_blank", "noopener");
  $$(".js-whats").forEach((a) => {
    a.href = whats(a.dataset.msg || "Oi, Paçoca!");
    a.target = "_blank"; a.rel = "noopener";
  });

  /* topo fica sólido depois da abertura */
  const topo = $(".topo");
  const pinta = () => topo.classList.toggle("solido", window.scrollY > window.innerHeight * 0.75);
  pinta(); window.addEventListener("scroll", pinta, { passive: true });

  /* ícones do que está incluso */
  const ICO = {
    transporte: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h13l4 5v6h-2"/><path d="M3 6v11h2"/><path d="M9 17h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M3 11h17"/></svg>',
    guia: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/><path d="M6 6h12"/></svg>',
    apoio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11a9 7 0 0 1 18 0Z"/><path d="M12 11v10"/><path d="M8 21h8"/></svg>',
    catamara: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v13"/><path d="M12 4l7 10h-7"/><path d="M3 17h18l-2 3H5z"/></svg>'
  };
  const kmTxt = (km) => (km === 0 ? "Em Maceió" : "≈ " + Math.abs(km) + " km " + (km > 0 ? "ao norte" : "ao sul"));
  const precoTxt = (p) => (p ? "<b class=\"b-preco\">R$ " + p + "<small>por pessoa</small></b>" : "<b class=\"b-preco\">Valor de verão<small>direto no WhatsApp</small></b>");

  /* ---------- MAPA DO LITORAL ---------- */
  const kms = P.map((p) => p.km), min = Math.min(...kms), max = Math.max(...kms);
  // norte à esquerda, sul à direita (como quem desce a costa)
  const ordem = [...P].sort((a, b) => b.km - a.km);
  $("#mapa-pontos").innerHTML = ordem.map((p, i) => {
    const x = 6 + ((max - p.km) / (max - min)) * 88;
    const baixo = i % 2 === 1;
    const y = baixo ? 70 : 42;
    return '<a href="#" class="pino' + (baixo ? " baixo" : "") + (p.destaque ? " dest capital" : "") + '" data-id="' + p.id + '" style="--x:' + x + '%;--y:' + y + '%">' +
      "<i></i><b>" + esc(p.curto) + "</b><small>" + (p.km === 0 ? "Maceió" : Math.abs(p.km) + " km") + "</small></a>";
  }).join("");
  $$(".pino").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    if (a.dataset.id === "pajucara") $("#pajucara").scrollIntoView();
    else abrir(a.dataset.id);
  }));

  /* ---------- BILHETES ---------- */
  $("#bilhetes").innerHTML = P.filter((p) => !p.destaque).map((p) =>
    '<button class="bilhete sobe" data-id="' + p.id + '" data-lado="' + (p.km > 0 ? "norte" : p.km < 0 ? "sul" : "todos") + '">' +
      '<span class="b-foto"><img src="img/' + p.fotos[0] + '.jpg" alt="" loading="lazy"><span class="b-km">' + kmTxt(p.km) + "</span>" +
        (p.destaque ? '<span class="b-dest">O mais pedido</span>' : "") + "</span>" +
      '<span class="b-picote" aria-hidden="true"></span>' +
      '<span class="b-corpo">' +
        '<span class="b-regiao">' + esc(p.regiao) + "</span>" +
        '<span class="b-nome">' + esc(p.nome) + "</span>" +
        '<span class="b-resumo">' + esc(p.resumo) + "</span>" +
        '<span class="b-icones">' + p.inclui.map((k) => '<span class="chip">' + ICO[k] + INC[k][0] + "</span>").join("") + "</span>" +
        '<span class="b-pe">' + precoTxt(p.preco) + '<span class="b-ver">Ver roteiro →</span></span>' +
      "</span></button>"
  ).join("");
  $$(".bilhete").forEach((b) => b.addEventListener("click", () => abrir(b.dataset.id)));

  $$(".filtro").forEach((f) => f.addEventListener("click", () => {
    $$(".filtro").forEach((x) => { x.classList.toggle("on", x === f); x.setAttribute("aria-selected", x === f); });
    $$(".bilhete").forEach((b) => { b.hidden = !(f.dataset.f === "todos" || b.dataset.lado === f.dataset.f || b.dataset.lado === "todos"); });
  }));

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
    if (p.taxa) x += '<p class="aviso"><b>Taxa no local:</b> ' + esc(p.taxa) + "</p>";
    if (p.obs) x += '<p class="aviso">' + esc(p.obs) + "</p>";
    if (!p.roteiro) x += '<p class="aviso">Horários e roteiro completo: me chama no WhatsApp que eu mando.</p>';
    $("#g-extra").innerHTML = x;
    if (!g.open) g.showModal();
    $(".g-corpo").scrollTop = 0;
  }
  window.abrirPasseio = abrir;
  // link direto pra um passeio: site/#p-gunga
  const doHash = () => { const m = location.hash.match(/^#p-(\w+)/); if (m) abrir(m[1]); };
  window.addEventListener("hashchange", doHash); doHash();
  $$(".js-abrir").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); abrir(b.dataset.id); }));
  $("#g-fechar").addEventListener("click", () => g.close());
  g.addEventListener("click", (e) => { if (e.target === g) g.close(); });

  const hoje = new Date(); hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
  $("#r-data").min = hoje.toISOString().slice(0, 10);
  $$(".contador button").forEach((b) => b.addEventListener("click", () => {
    pessoas = Math.max(1, Math.min(40, pessoas + Number(b.dataset.d)));
    $("#r-pessoas").textContent = pessoas;
  }));
  $("#g-reserva").addEventListener("submit", (e) => {
    e.preventDefault();
    const d = $("#r-data").value;
    const data = d ? d.split("-").reverse().join("/") : "data a combinar";
    abrirWhats("Oi, Paçoca! Quero reservar o passeio *" + atual.nome + "*.\nData: " + data + "\nPessoas: " + pessoas);
  });

  /* ---------- RÉGUA DE MARÉ ---------- */
  const regua = $(".regua"), mare = $("#mare");
  function nivel() {
    const m = Number(mare.value) / 10; // 0.0 a 2.0 m
    $("#regua-agua").style.setProperty("--nivel", (6 + (m / 2) * 88) + "%");
    $("#regua-nivel").textContent = m.toFixed(1) + " m";
    const aberta = m <= 0.5;
    regua.classList.toggle("fechada", !aberta);
    $("#regua-txt").textContent = aberta ? "Maré baixa: piscinas abertas." : m <= 1 ? "Maré subindo: piscinas fechando." : "Maré cheia: piscinas debaixo d'água.";
    $("#regua-sub").textContent = aberta ? "A jangada sai." : "A jangada espera a próxima baixa-mar.";
  }
  mare.addEventListener("input", nivel); nivel();

  /* ---------- FEEDBACK: estrelas-do-mar ---------- */
  const NOTAS = ["", "Não curti", "Dava pra ser melhor", "Foi bom", "Muito bom!", "Perfeito, quero voltar!"];
  const ESTRELA = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4c2 0 3 7 5 11s10 3 11 5-6 6-7 10 2 11 0 12-7-4-9-4-7 5-9 4 1-8 0-12-8-8-7-10 9-1 11-5 3-11 5-11z" stroke-linejoin="round"/></svg>';
  let nota = 0;
  $("#estrelas").innerHTML = [1, 2, 3, 4, 5].map((n) => '<button type="button" class="estrela" data-n="' + n + '" aria-label="' + n + ' de 5">' + ESTRELA + "</button>").join("");
  const pintaEstrelas = (n) => $$(".estrela").forEach((b) => b.classList.toggle("on", Number(b.dataset.n) <= n));
  $$(".estrela").forEach((b) => {
    b.addEventListener("click", () => { nota = Number(b.dataset.n); pintaEstrelas(nota); $("#estrelas-txt").textContent = NOTAS[nota]; });
    b.addEventListener("mouseenter", () => pintaEstrelas(Number(b.dataset.n)));
    b.addEventListener("mouseleave", () => pintaEstrelas(nota));
  });
  $("#fb-passeio").innerHTML = P.map((p) => "<option>" + esc(p.nome) + "</option>").join("");
  $("#fb-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!nota) { $("#estrelas-txt").textContent = "Escolhe uma nota primeiro 🙂"; return; }
    const nome = $("#fb-nome").value.trim(), txt = $("#fb-texto").value.trim();
    abrirWhats("Feedback do passeio *" + $("#fb-passeio").value + "*\nNota: " + "⭐".repeat(nota) + " (" + nota + "/5)" + (nome ? "\nNome: " + nome : "") + (txt ? "\n\n" + txt : ""));
  });

  /* ---------- revela ao rolar ---------- */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".sobe").forEach((el) => io.observe(el));
  } else $$(".sobe").forEach((el) => el.classList.add("visto"));
})();
