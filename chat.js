// Assistente de IA opcional. Só aparece se CONFIG.chat.ativo for true e houver um endereço https em CONFIG.chat.url.
// Envia apenas o que a pessoa escreve no chat e excertos dos artigos da app. Nunca envia análises, tensão, medicação ou outros registos.
function criarChat(c) {
  "use strict";
  const cfg = (typeof CONFIG !== "undefined" && CONFIG.chat) || {};
  const url = String(cfg.url || "");
  const disponivel = cfg.ativo === true && (/^https:\/\//.test(url) || /^http:\/\/(localhost|127\.0\.0\.1)[:/]/.test(url));
  const T = {
    pt: { tab: "Assistente", tit: "Assistente do omeucoração", intro: "Responde a perguntas gerais com base nos artigos da app. É inteligência artificial: pode enganar-se. Não faz diagnósticos e não substitui o seu médico.",
      cT: "Antes de usar o assistente", cP: (e) => `O que escrever no chat é enviado pela internet para ${e} e para o serviço de inteligência artificial que utiliza. Os seus registos (análises, tensão, medicação) não são enviados. Não escreva o seu nome, contactos ou outros dados que o identifiquem.`, cB: "Compreendo e aceito", pol: "Política de privacidade do assistente",
      ph: "Escreva a sua pergunta", env: "Enviar", espera: "A preparar a resposta…", erro: "O assistente não está disponível agora. Veja as respostas em «Perguntas».", limpar: "Apagar conversa e retirar aceitação", eu: "Eu", ia: "Assistente (IA)",
      sos: "Se tem dor ou aperto no peito, falta de ar, desmaio ou fraqueza súbita, não espere pela resposta: ligue já 112.", ligar: "Ligar 112", entidade: "a entidade responsável por esta app" },
    en: { tab: "Assistant", tit: "omeucoração assistant", intro: "Answers general questions based on the app's articles. It is artificial intelligence: it can make mistakes. It does not diagnose and does not replace your doctor.",
      cT: "Before you use the assistant", cP: (e) => `What you type in the chat is sent over the internet to ${e} and to the artificial intelligence service it uses. Your records (tests, blood pressure, medicines) are not sent. Do not type your name, contact details or anything else that identifies you.`, cB: "I understand and accept", pol: "Assistant privacy policy",
      ph: "Type your question", env: "Send", espera: "Preparing the answer…", erro: "The assistant is not available right now. See the answers under “Questions”.", limpar: "Delete conversation and withdraw acceptance", eu: "Me", ia: "Assistant (AI)",
      sos: "If you have chest pain or tightness, shortness of breath, fainting or sudden weakness, do not wait for the answer: call 112 now.", ligar: "Call 112", entidade: "the organisation responsible for this app" }
  };
  const ALERTA = /dor (no|de) peito|aperto no peito|peito a doer|doi.{0,12}peito|falta de ar|nao consigo respirar|desmai|boca torta|braco dormente|suicid|matar-me|chest (pain|tight)|short(ness)? of breath|can'?t breathe|faint|passed out|kill myself/;
  const t = () => T[c.idioma()];
  let msgs = [], ocupado = false, sos = false;
  const contexto = (q) => {
    const id = c.idioma(), ps = c.normalizar(q).split(/[^a-z0-9]+/).filter((p) => p.length > 3);
    return ARTIGOS.map((a) => ({ a, n: ps.reduce((s, p) => s + (c.indice[a.id].includes(p) ? 1 : 0) + (c.normalizar(a[id].p).includes(p) ? 2 : 0), 0) }))
      .filter((z) => z.n > 0).sort((a, b) => b.n - a.n).slice(0, 4)
      .map(({ a }) => ({ titulo: a[id].p, texto: a[id].r.concat(a[id].l).join("\n") }));
  };
  function html() {
    const x = t(), e = c.esc;
    const topo = `<section class="cartao"><h1>${x.tit}</h1><p class="ajuda">${x.intro}</p></section>`;
    if (!c.ler("chat-consentimento")) return `${topo}<section class="cartao consent"><h2>${x.cT}</h2><p>${e(x.cP(cfg.entidade || x.entidade))}</p><button type="button" class="btn" id="chat-aceitar">${x.cB}</button>${/^https:/.test(cfg.politicaUrl || "") ? `<a href="${e(cfg.politicaUrl)}" target="_blank" rel="noopener">${x.pol}</a>` : ""}</section>`;
    return `${topo}${sos ? `<div class="pa-crise" role="alert"><p>${x.sos}</p><a class="btn b112" href="tel:112">${x.ligar}</a></div>` : ""}
      <section class="chat-msgs" aria-live="polite">${msgs.map((m) => `<div class="msg ${m.papel}"><small>${m.papel === "utilizador" ? x.eu : x.ia}</small>${e(m.texto).split(/\n+/).map((p) => `<p>${p}</p>`).join("")}</div>`).join("")}${ocupado ? `<p class="pa-n">${x.espera}</p>` : ""}</section>
      <form class="per-form" id="chat-form"><input id="chat-in" type="text" maxlength="600" autocomplete="off" aria-label="${x.ph}" placeholder="${x.ph}" ${ocupado ? "disabled" : ""}><button class="btn pequeno" type="submit" ${ocupado ? "disabled" : ""}>${x.env}</button></form>
      <button type="button" class="btn texto perigo" id="chat-limpar">${x.limpar}</button>`;
  }
  let sessao = 0; // muda quando a conversa é apagada, para ignorar respostas que cheguem depois
  async function enviar(q) {
    const s = sessao;
    msgs.push({ papel: "utilizador", texto: q }); sos = ALERTA.test(c.normalizar(q)); ocupado = true; c.desenhar();
    let r = "";
    const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 45000);
    try {
      const resp = await fetch(url, { method: "POST", credentials: "omit", referrerPolicy: "no-referrer", headers: { "Content-Type": "application/json" }, signal: ctl.signal,
        body: JSON.stringify({ idioma: c.idioma(), mensagens: msgs.filter((m) => !m.erro).slice(-8).map(({ papel, texto }) => ({ papel, texto })), artigos: contexto(q) }) });
      if (resp.ok) r = String((await resp.json()).resposta || "").slice(0, 6000);
    } catch (e) { }
    clearTimeout(tm);
    if (s !== sessao) return;
    ocupado = false;
    msgs.push(r ? { papel: "assistente", texto: r } : { papel: "assistente", texto: t().erro, erro: true });
    if (c.aberto()) { c.desenhar(); const i = document.getElementById("chat-in"); if (i) i.focus(); }
  }
  function ligar() {
    const $ = (id) => document.getElementById(id);
    if ($("chat-aceitar")) { $("chat-aceitar").onclick = () => { c.guardar("chat-consentimento", c.hoje()); c.desenhar(); }; return; }
    $("chat-form").onsubmit = (e) => { e.preventDefault(); const q = $("chat-in").value.trim(); if (q && !ocupado) enviar(q); };
    $("chat-limpar").onclick = () => { apagar(); c.desenhar(); };
  }
  function apagar() { sessao++; msgs = []; sos = false; ocupado = false; try { localStorage.removeItem("omc-chat-consentimento"); } catch (e) { } }
  return { disponivel, tab: () => t().tab, html, ligar, apagar };
}
