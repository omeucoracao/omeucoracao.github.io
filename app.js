(function () {
  "use strict";

  const VERSAO_APP = "1.4.0";
  const UI = {
    pt: {
      app: "omeucoração",
      titulo: "O seu coração, com base na ciência",
      intro: "Prevenção do enfarte e cuidados depois de um enfarte, stent ou bypass: sintomas, medicamentos, alimentação, álcool, tabaco, suplementos, exercício e análises. Com base nas diretrizes das sociedades europeia (ESC) e americanas (ACC/AHA) de cardiologia e nos melhores estudos.",
      emergencia: "Emergência", ligar112: "Ligar 112", sns: "SNS 24", numSns: "808 24 24 24",
      tabGuia: "Perguntas", tabPainel: "Painel", tabMetas: "Análises",
      pesquisa: "Pesquisar", placeholder: "Escreva, por exemplo: dor no peito, sal, ómega-3, LDL…",
      perfil: "Para quem", todosPerfis: "Todos", temas: "Temas", todos: "Todos",
      semResultados: "Não encontrámos respostas para esta pesquisa. Experimente outras palavras ou veja os temas. Em caso de dúvida, fale com o seu médico ou ligue SNS 24 (808 24 24 24).",
      fontes: "Fontes",
      n112: "Ligar 112", nUrg: "Urgência hoje", nMed: "Falar com o médico em breve",
      aviso: "Informação educativa, baseada em diretrizes clínicas e evidência científica. Não faz diagnósticos, não é um dispositivo médico e não substitui o cardiologista, o médico de família ou uma consulta. Nunca altere nem pare medicamentos sem falar com o seu médico.",
      desenvolvido: "Desenvolvido por João Martins",
      direitos: "© 2026 João Martins. Todos os direitos reservados.",
      sobre: "Conteúdo revisto em dezembro de 2026 com base nas diretrizes ESC (2019 a 2026), ACC/AHA (2023 a 2026), OMS e estudos publicados.",
      privacidade: "Privacidade e RGPD", resultados: (n) => n === 1 ? "1 resposta" : n + " respostas",
      instTitulo: "Instale a app no telemóvel", instBotao: "Instalar app", instFechar: "Agora não",
      instAndroid: "Toque em “Instalar app”. A app fica no ecrã principal e funciona sem internet.",
      instAndroidManual: "No Chrome, toque no menu ⋮ (canto superior direito) e escolha “Instalar app” ou “Adicionar ao ecrã principal”.",
      instIos: "No Safari, toque no botão Partilhar (o quadrado com a seta para cima) e escolha “Adicionar ao ecrã principal”.",
      instIosOutro: "No iPhone, a instalação só funciona no Safari. Copie o endereço e abra-o no Safari.",
      instEmbutido: "Abriu esta página dentro de outra app (por exemplo o WhatsApp), que não permite instalar. Toque no menu ⋮ ou … e escolha “Abrir no Chrome” ou “Abrir no Safari”.",
      copiar: "Copiar endereço", copiado: "Endereço copiado",
      // Metas
      metasTitulo: "As minhas análises e metas",
      metasIntro: "Escreva os valores das suas últimas análises e medições para os comparar com as metas recomendadas. Os valores ficam guardados apenas neste telemóvel e não são enviados para lado nenhum. As metas finais são sempre definidas pelo seu médico.",
      risco: "O meu risco cardiovascular",
      riscos: { mto: "Muito alto: já tive enfarte, stent, bypass, AVC ou doença arterial; ou diabetes com lesão de órgão", alto: "Alto", mod: "Moderado", baixo: "Baixo" },
      riscoAjuda: "Se não sabe, pergunte ao seu médico. Depois de enfarte, stent ou bypass, o risco é sempre muito alto.",
      sexo: "Sexo", homem: "Homem", mulher: "Mulher", diabetes: "Tenho diabetes", altura: "Altura (cm)",
      valor: "Valor", data: "Data", guardar: "Guardar", apagar: "Apagar", historico: "Registos anteriores",
      meta: "Meta", naMeta: "Na meta", foraMeta: "Acima da meta", abaixoMeta: "Abaixo do desejável", semMeta: "Sem meta definida",
      semValor: "Ainda sem registos", saberMais: "Saber mais", imprimir: "Imprimir ou guardar em PDF",
      apagarTudo: "Apagar todos os registos", confirmarApagar: "Toque de novo para confirmar",
      temaParaClaro: "Mudar para modo claro", temaParaEscuro: "Mudar para modo escuro",
      verTodos: "Ver todos os temas",
      respCartaoTit: "Respire comigo", respCartaoSub: "Um exercício guiado de 1 a 5 minutos para acalmar o corpo e a mente.",
      respAbrir: "Fazer um exercício de respiração",
      respTitulo: "Respire comigo", respFechar: "Fechar",
      respModo: "Exercício", respLenta: "Respiração lenta", respLentaDesc: "Inspire 5 segundos, expire 5 segundos. Cerca de 6 respirações por minuto.",
      respCalma: "Respiração 4-7-8", respCalmaDesc: "Inspire 4, sustenha 7, expire 8. Para relaxar ou adormecer.",
      respDuracao: "Duração", respMin: (n) => n + " min",
      respComecar: "Começar", respParar: "Parar", respDeNovo: "Repetir",
      respInsp: "Inspire", respSeg: "Sustenha", respExp: "Expire", respPronto: "Pronto?",
      respFim: "Muito bem. Repare como se sente agora.",
      respRestante: "Tempo restante",
      respAviso: "Respire pelo nariz, sem forçar. Se sentir tonturas, pare e respire normalmente. Se tiver dor no peito, ligue 112.",
      grafico: (n, a, b) => `Evolução: ${n} registos, de ${a} a ${b}`, metaLinha: "meta", zonaMeta: "Zona da meta",
      consTitulo: "Antes de começar: os seus dados",
      consTexto: "No «Painel» e em «Análises» vai escrever dados pessoais de saúde: valores de análises, tensão arterial, peso, altura, sexo, tabaco, atividade física, medicação e perguntas para o médico.",
      consLista: ["Ficam guardados apenas neste telemóvel ou navegador.", "Não são enviados ao autor nem partilhados com ninguém, e não são usados para publicidade. Só saem daqui se for você a partilhar o resumo ou a criar lembretes no calendário.", "Pode apagá-los a qualquer momento com o botão «Apagar todos os registos», o que retira também esta aceitação."],
      consAceito: "Ao tocar em «Compreendo e aceito», declara que compreende e aceita introduzir e guardar estes dados pessoais neste aparelho, nos termos da política de privacidade e do RGPD, e que eles não serão partilhados.",
      consBotao: "Compreendo e aceito",
      consOk: (d) => `Os seus dados ficam só neste aparelho e não são partilhados. Aceite em ${d}.`,
      notaLdl2: "Se teve um segundo evento em menos de 2 anos, o médico pode propor menos de 40 mg/dL.",
      grupoLip: "Colesterol e gorduras", grupoPa: "Tensão arterial", grupoGlic: "Açúcar no sangue", grupoCorpo: "Peso e cintura", grupoRim: "Rins e inflamação",
      atualizado: "Guardado",
      paTitulo: "Diário da tensão arterial",
      paIntro: "Registe aqui cada medição feita em casa, todos os dias ou só na semana antes da consulta. A app calcula a média dos últimos 7 dias e a média de cada semana, que é o que o médico precisa de ver.",
      paDica: "Como medir: sentado há 5 minutos, 2 medições de manhã (antes dos medicamentos) e 2 à noite, com 1 minuto de intervalo.",
      paMeta: "menos de 130/80 mmHg (ideal 120–129 / 70–79)",
      paSis: "Máxima (sistólica)", paDia: "Mínima (diastólica)", paPulso: "Pulso", paHora: "Hora",
      paErro: "Escreva a máxima e a mínima. A máxima tem de ser maior do que a mínima.",
      paUltima: "Última medição", paMedia7: "Média dos últimos 7 dias",
      paMedicoes: (n) => n === 1 ? "1 medição" : n + " medições",
      paSem7: "Ainda não há medições nos últimos 7 dias.",
      paAlta: "Tensão alta: fale com o médico",
      paAltaNota: "Em casa, uma média de 135/85 ou mais é considerada tensão alta.",
      paCrise: "Valor muito alto (180/120 ou mais). Descanse 5 minutos e meça de novo. Se continuar assim, contacte o médico hoje. Se tiver dor no peito, falta de ar, fraqueza, dificuldade em falar ou alterações da visão, ligue 112.",
      paSemanas: "Médias por semana", paSemanaDe: (d) => "Semana de " + d,
      paTodas: "Todas as medições", paSis1: "Máxima", paDia1: "Mínima",
      paPeriodo: { manha: "manhã", tarde: "tarde", noite: "noite" },
      paGrafico: (n) => `Médias diárias da tensão arterial em ${n} dias`
    },
    en: {
      app: "omeucoração",
      titulo: "Your heart, guided by science",
      intro: "Heart attack prevention and care after a heart attack, stent or bypass: symptoms, medicines, food, alcohol, smoking, supplements, exercise and blood tests. Based on European (ESC) and American (ACC/AHA) cardiology guidelines and the best studies.",
      emergencia: "Emergency", ligar112: "Call 112", sns: "Health advice", numSns: "SNS 24 (Portugal) 808 24 24 24",
      tabGuia: "Questions", tabPainel: "Dashboard", tabMetas: "Results",
      pesquisa: "Search", placeholder: "Type, for example: chest pain, salt, omega-3, LDL…",
      perfil: "For whom", todosPerfis: "Everyone", temas: "Topics", todos: "All",
      semResultados: "We could not find answers for this search. Try other words or browse the topics. If in doubt, talk to your doctor or call your local health advice line.",
      fontes: "Sources",
      n112: "Call emergency services", nUrg: "Emergency department today", nMed: "See your doctor soon",
      aviso: "Educational information based on clinical guidelines and scientific evidence. It does not diagnose, is not a medical device and does not replace your cardiologist, GP or a consultation. Never change or stop medicines without talking to your doctor.",
      desenvolvido: "Developed by João Martins",
      direitos: "© 2026 João Martins. All rights reserved.",
      sobre: "Content reviewed in December 2026 based on ESC (2019 to 2026), ACC/AHA (2023 to 2026) and WHO guidelines and published studies.",
      privacidade: "Privacy and GDPR", resultados: (n) => n === 1 ? "1 answer" : n + " answers",
      instTitulo: "Install the app on your phone", instBotao: "Install app", instFechar: "Not now",
      instAndroid: "Tap “Install app”. The app goes on your home screen and works offline.",
      instAndroidManual: "In Chrome, tap the ⋮ menu (top right) and choose “Install app” or “Add to Home screen”.",
      instIos: "In Safari, tap the Share button (the square with an arrow pointing up) and choose “Add to Home Screen”.",
      instIosOutro: "On iPhone, installing only works in Safari. Copy the address and open it in Safari.",
      instEmbutido: "You opened this page inside another app (for example WhatsApp), which cannot install apps. Tap the ⋮ or … menu and choose “Open in Chrome” or “Open in Safari”.",
      copiar: "Copy address", copiado: "Address copied",
      metasTitulo: "My test results and targets",
      metasIntro: "Enter the values from your latest tests and measurements to compare them with the recommended targets. Values are stored only on this phone and are never sent anywhere. Your doctor always sets your final targets.",
      risco: "My cardiovascular risk",
      riscos: { mto: "Very high: I've had a heart attack, stent, bypass, stroke or arterial disease; or diabetes with organ damage", alto: "High", mod: "Moderate", baixo: "Low" },
      riscoAjuda: "If you don't know, ask your doctor. After a heart attack, stent or bypass, risk is always very high.",
      sexo: "Sex", homem: "Male", mulher: "Female", diabetes: "I have diabetes", altura: "Height (cm)",
      valor: "Value", data: "Date", guardar: "Save", apagar: "Delete", historico: "Previous entries",
      meta: "Target", naMeta: "On target", foraMeta: "Above target", abaixoMeta: "Below desirable", semMeta: "No set target",
      semValor: "No entries yet", saberMais: "Learn more", imprimir: "Print or save as PDF",
      apagarTudo: "Delete all entries", confirmarApagar: "Tap again to confirm",
      temaParaClaro: "Switch to light mode", temaParaEscuro: "Switch to dark mode",
      verTodos: "See all topics",
      respCartaoTit: "Breathe with me", respCartaoSub: "A guided 1 to 5 minute exercise to calm body and mind.",
      respAbrir: "Do a breathing exercise",
      respTitulo: "Breathe with me", respFechar: "Close",
      respModo: "Exercise", respLenta: "Slow breathing", respLentaDesc: "Breathe in 5 seconds, out 5 seconds. About 6 breaths a minute.",
      respCalma: "4-7-8 breathing", respCalmaDesc: "Breathe in 4, hold 7, out 8. To relax or fall asleep.",
      respDuracao: "Duration", respMin: (n) => n + " min",
      respComecar: "Start", respParar: "Stop", respDeNovo: "Again",
      respInsp: "Breathe in", respSeg: "Hold", respExp: "Breathe out", respPronto: "Ready?",
      respFim: "Well done. Notice how you feel now.",
      respRestante: "Time left",
      respAviso: "Breathe through your nose, without forcing. If you feel dizzy, stop and breathe normally. If you have chest pain, call emergency services.",
      grafico: (n, a, b) => `Trend: ${n} entries, from ${a} to ${b}`, metaLinha: "target", zonaMeta: "Target zone",
      consTitulo: "Before you start: your data",
      consTexto: "Under “Dashboard” and “Results” you will enter personal health data: test results, blood pressure, weight, height, sex, smoking, physical activity, medicines and questions for your doctor.",
      consLista: ["They are stored only on this phone or browser.", "They are not sent to the author or shared with anyone, and are not used for advertising. They only leave it if you choose to share the summary or create calendar reminders.", "You can delete them at any time with the “Delete all entries” button, which also withdraws this acceptance."],
      consAceito: "By tapping “I understand and accept”, you confirm that you understand and accept entering and storing this personal data on this device, under the privacy policy and the GDPR, and that it will not be shared.",
      consBotao: "I understand and accept",
      consOk: (d) => `Your data stay only on this device and are not shared. Accepted on ${d}.`,
      notaLdl2: "If you had a second event within 2 years, your doctor may suggest below 40 mg/dL.",
      grupoLip: "Cholesterol and fats", grupoPa: "Blood pressure", grupoGlic: "Blood sugar", grupoCorpo: "Weight and waist", grupoRim: "Kidneys and inflammation",
      atualizado: "Saved",
      paTitulo: "Blood pressure diary",
      paIntro: "Record every home reading here, every day or just in the week before your appointment. The app works out the average of the last 7 days and of each week, which is what your doctor needs to see.",
      paDica: "How to measure: seated for 5 minutes, 2 readings in the morning (before medicines) and 2 in the evening, 1 minute apart.",
      paMeta: "below 130/80 mmHg (ideally 120–129 / 70–79)",
      paSis: "Top (systolic)", paDia: "Bottom (diastolic)", paPulso: "Pulse", paHora: "Time",
      paErro: "Enter the top and bottom numbers. The top number must be higher than the bottom one.",
      paUltima: "Latest reading", paMedia7: "Average of the last 7 days",
      paMedicoes: (n) => n === 1 ? "1 reading" : n + " readings",
      paSem7: "No readings in the last 7 days yet.",
      paAlta: "High blood pressure: talk to your doctor",
      paAltaNota: "At home, an average of 135/85 or more is considered high blood pressure.",
      paCrise: "Very high reading (180/120 or more). Rest for 5 minutes and measure again. If it stays this high, contact your doctor today. If you have chest pain, shortness of breath, weakness, difficulty speaking or changes in vision, call 112.",
      paSemanas: "Weekly averages", paSemanaDe: (d) => "Week of " + d,
      paTodas: "All readings", paSis1: "Top", paDia1: "Bottom",
      paPeriodo: { manha: "morning", tarde: "afternoon", noite: "evening" },
      paGrafico: (n) => `Daily average blood pressure over ${n} days`
    }
  };

  // ---------- Marcadores e metas (ESC 2019/2025, ESC 2024 HTA, ESC 2021, ESC 2026 DRC) ----------
  // lt: valor deve ser menor que; ge: maior ou igual a. Função recebe as definições (risco, sexo, diabetes).
  const MARCADORES = [
    { id: "ldl", g: "grupoLip", pt: "Colesterol LDL", en: "LDL cholesterol", un: "mg/dL", art: "ldl-meta",
      lt: (s) => ({ mto: 55, alto: 70, mod: 100, baixo: 116 }[s.risco]), nota: (s) => s.risco === "mto" ? "notaLdl2" : null },
    { id: "naohdl", g: "grupoLip", pt: "Colesterol não-HDL", en: "Non-HDL cholesterol", un: "mg/dL", art: "naohdl-apob",
      lt: (s) => ({ mto: 85, alto: 100, mod: 130, baixo: null }[s.risco]) },
    { id: "apob", g: "grupoLip", pt: "Apolipoproteína B", en: "Apolipoprotein B", un: "mg/dL", art: "naohdl-apob",
      lt: (s) => ({ mto: 65, alto: 80, mod: 100, baixo: null }[s.risco]) },
    { id: "tg", g: "grupoLip", pt: "Triglicéridos", en: "Triglycerides", un: "mg/dL", art: "trigliceridos", lt: () => 150 },
    { id: "hdl", g: "grupoLip", pt: "Colesterol HDL (não é meta)", en: "HDL cholesterol (not a target)", un: "mg/dL", art: "hdl",
      ge: (s) => (s.sexo === "f" ? 50 : 40) },
    { id: "lpa", g: "grupoLip", pt: "Lipoproteína(a) (uma vez na vida)", en: "Lipoprotein(a) (once in a lifetime)", un: "mg/dL", art: "lpa", lt: () => 50 },
    { id: "glic", g: "grupoGlic", pt: "Glicose em jejum", en: "Fasting glucose", un: "mg/dL", art: "glicose", lt: (s) => (s.diabetes ? null : 100) },
    { id: "hba1c", g: "grupoGlic", pt: "Hemoglobina glicada (HbA1c)", en: "Glycated haemoglobin (HbA1c)", un: "%", art: "glicose", lt: (s) => (s.diabetes ? 7 : 5.7) },
    { id: "peso", g: "grupoCorpo", pt: "Peso", en: "Weight", un: "kg", art: "peso", imc: true },
    { id: "cintura", g: "grupoCorpo", pt: "Perímetro da cintura", en: "Waist circumference", un: "cm", art: "cintura", lt: (s) => (s.sexo === "f" ? 80 : 94) },
    { id: "tfg", g: "grupoRim", pt: "Filtração renal (TFG)", en: "Kidney filtration (eGFR)", un: "mL/min/1,73 m²", art: "rim-analises", ge: () => 60 },
    { id: "acr", g: "grupoRim", pt: "Albumina/creatinina na urina", en: "Urine albumin/creatinine", un: "mg/g", art: "rim-analises", lt: () => 30 },
    { id: "pcr", g: "grupoRim", pt: "PCR de alta sensibilidade", en: "High-sensitivity CRP", un: "mg/L", art: "pcr", lt: () => 2 }
  ];
  const GRUPOS = ["grupoLip", "grupoPa", "grupoGlic", "grupoCorpo", "grupoRim"];
  const CURTOS = {
    urgencia: { pt: "Sintomas e emergência", en: "Symptoms and emergency" }, doenca: { pt: "A doença", en: "The disease" },
    prevencao: { pt: "Prevenção", en: "Prevention" }, depois: { pt: "Depois do enfarte", en: "After a heart attack" },
    analises: { pt: "Análises", en: "Tests" }, exercicio: { pt: "Atividade física", en: "Physical activity" }
  };
  const ARTIGOS_RESP = new Set(["respiracao", "emocoes", "medo-pos-enfarte", "stress", "ansiedade-coracao"]);

  // ---------- Estado ----------
  const guardar = (k, v) => { try { localStorage.setItem("omc-" + k, v); } catch (e) { } };
  const ler = (k) => { try { return localStorage.getItem("omc-" + k); } catch (e) { return null; } };
  const lerJson = (k, d) => { try { const v = JSON.parse(ler(k)); return v && typeof v === "object" ? v : d; } catch (e) { return d; } };
  let idioma = (() => { const g = ler("idioma"); if (g === "pt" || g === "en") return g; return /^pt/i.test(navigator.language || "") ? "pt" : "en"; })();
  let categoria = "todos";
  let perfil = ler("perfil") || "todos";
  let pesquisa = "";
  let vistaAtual = location.hash === "#metas" ? "metas" : ["#painel", "#e-se", "#medicacao", "#consulta"].includes(location.hash) ? "painel" : "guia";
  const abertos = new Set(location.hash && vistaAtual === "guia" ? [location.hash.slice(1)] : []);
  let defs = Object.assign({ risco: "mto", sexo: "m", diabetes: false, altura: "" }, lerJson("defs", {}));
  let valores = lerJson("valores", {});
  if (valores.pas || valores.pad) {
    const porData = {};
    (valores.pas || []).forEach((r) => ((porData[r.d] = porData[r.d] || { s: [], di: [] }).s.push(r.v)));
    (valores.pad || []).forEach((r) => ((porData[r.d] = porData[r.d] || { s: [], di: [] }).di.push(r.v)));
    valores.pa = valores.pa || [];
    Object.keys(porData).forEach((d) => {
      const g = porData[d], n = Math.max(g.s.length, g.di.length);
      for (let i = 0; i < n; i++) valores.pa.push({ s: g.s[i] != null ? g.s[i] : null, di: g.di[i] != null ? g.di[i] : null, d, h: "" });
    });
    delete valores.pas; delete valores.pad;
    try { localStorage.setItem("omc-valores", JSON.stringify(valores)); } catch (e) { }
  }
  let consentimento = ler("consentimento");
  const consentidoPainel = () => !!consentimento && ler("consentimento-v") === "2"; // a versão 2 inclui hábitos, medicação e perguntas
  let tema = ler("tema"); // "claro", "escuro" ou null (segue o telemóvel)
  const sistemaEscuro = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : { matches: false };
  const ICONE_SOL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const ICONE_LUA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  function aplicarTema() {
    if (tema) document.documentElement.setAttribute("data-tema", tema); else document.documentElement.removeAttribute("data-tema");
    const escuro = tema ? tema === "escuro" : sistemaEscuro.matches;
    const b = document.getElementById("btn-tema"), x = u();
    b.innerHTML = escuro ? ICONE_SOL : ICONE_LUA;
    b.setAttribute("aria-label", escuro ? x.temaParaClaro : x.temaParaEscuro); b.title = b.getAttribute("aria-label");
    document.getElementById("cor-tema").setAttribute("content", escuro ? "#23171D" : "#FFFFFF");
  }
  let confirmarApagarTudo = false;

  const vista = document.getElementById("vista");
  const u = () => UI[idioma];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const normalizar = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const INDICE = Object.fromEntries(ARTIGOS.map((a) => [a.id, normalizar([a.pt.p, ...a.pt.r, ...a.pt.l, a.en.p, ...a.en.r, ...a.en.l].join(" "))]));
  const num = (x) => idioma === "pt" ? String(x).replace(".", ",") : String(x);
  const dLocal = (t) => { const z = new Date(t); return `${z.getFullYear()}-${String(z.getMonth() + 1).padStart(2, "0")}-${String(z.getDate()).padStart(2, "0")}`; };
  const hoje = () => dLocal(Date.now());
  const agoraHora = () => { const z = new Date(); return `${String(z.getHours()).padStart(2, "0")}:${String(z.getMinutes()).padStart(2, "0")}`; };
  const dataTxt = (d) => { const [a, m, dd] = d.split("-"); return `${dd}/${m}/${a}`; };

  function filtrados() {
    const termos = normalizar(pesquisa).split(/\s+/).filter((t) => t.length > 1);
    return ARTIGOS.filter((a) =>
      (categoria === "todos" || a.cat === categoria) &&
      (perfil === "todos" || a.perfil.includes(perfil)) &&
      termos.every((t) => INDICE[a.id].includes(t)));
  }

  // ---------- Instalação ----------
  let pedidoInstalar = null;
  let instFechado = ler("inst-fechado") === "1";
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); pedidoInstalar = e; desenhar(); });
  window.addEventListener("appinstalled", () => { pedidoInstalar = null; instFechado = true; desenhar(); });
  const ua = navigator.userAgent || "";
  const instalada = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const ehIos = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const ehAndroid = /Android/i.test(ua);
  const embutido = /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|Messenger|Snapchat|TikTok|LinkedInApp|\bwv\b/i.test(ua);
  const ehSafariIos = ehIos && /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua) && !embutido;

  function cartaoInstalar() {
    const x = u();
    if (instalada() || instFechado || (!ehIos && !ehAndroid && !pedidoInstalar)) return "";
    let texto, botao = "", copiar = false;
    if (embutido) { texto = x.instEmbutido; copiar = true; }
    else if (pedidoInstalar) { texto = x.instAndroid; botao = `<button class="btn" id="inst-sim" type="button">${x.instBotao}</button>`; }
    else if (ehIos) { texto = ehSafariIos ? x.instIos : x.instIosOutro; copiar = !ehSafariIos; }
    else texto = x.instAndroidManual;
    return `<section class="cartao instalar"><p class="rotulo">${x.instTitulo}</p><p>${texto}</p>
      <div class="inst-botoes">${botao}${copiar ? `<button class="btn sec" id="inst-copiar" type="button">${x.copiar}</button>` : ""}<button class="btn texto" id="inst-nao" type="button">${x.instFechar}</button></div></section>`;
  }
  function ligarInstalar() {
    const sim = document.getElementById("inst-sim");
    if (sim) sim.onclick = async () => { pedidoInstalar.prompt(); try { await pedidoInstalar.userChoice; } catch (e) { } pedidoInstalar = null; desenhar(); };
    const nao = document.getElementById("inst-nao");
    if (nao) nao.onclick = () => { instFechado = true; guardar("inst-fechado", "1"); desenhar(); };
    const cp = document.getElementById("inst-copiar");
    if (cp) cp.onclick = async () => { const url = location.href.split("#")[0]; try { await navigator.clipboard.writeText(url); cp.textContent = u().copiado; } catch (e) { cp.textContent = url; } };
  }

  // ---------- Guia ----------
  function selo(nivel) {
    const x = u();
    if (nivel === "112") return `<span class="selo s112">${x.n112}</span>`;
    if (nivel === "urgencia") return `<span class="selo surg">${x.nUrg}</span>`;
    if (nivel === "medico") return `<span class="selo smed">${x.nMed}</span>`;
    return "";
  }
  const seloEv = (ev) => ev ? `<span class="selo ev ev-${ev}">${esc(EVIDENCIA[ev][idioma])}</span>` : "";
  const seloPerfil = (a) => a.perfil.length === 1 ? `<span class="perfil-tag">${esc(PERFIS.find((p) => p.id === a.perfil[0])[idioma])}</span>` : "";

  function cartao(a, poucos) {
    const x = a[idioma];
    const aberto = abertos.has(a.id) || poucos;
    const meta = selo(a.nivel) + seloEv(a.ev) + seloPerfil(a);
    return `
      <details class="artigo${a.nivel ? " nivel-" + a.nivel : ""}" id="${a.id}" ${aberto ? "open" : ""}>
        <summary><span class="q">${esc(x.p)}</span>${meta ? `<span class="meta">${meta}</span>` : ""}</summary>
        <div class="corpo">
          ${x.r.map((p) => `<p>${esc(p)}</p>`).join("")}
          ${x.l.length ? `<ul>${x.l.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
          ${a.nivel === "112" ? `<a class="btn b112" href="tel:112">${u().ligar112}</a>` : ""}
          ${ARTIGOS_RESP.has(a.id) ? `<button type="button" class="btn" data-respirar>${u().respAbrir}</button>` : ""}
          ${a.refs.length ? `<div class="fontes"><strong>${u().fontes}</strong><ol>${a.refs.map((r) => REFS[r] ? `<li><a href="${esc(REFS[r].url)}" target="_blank" rel="noopener">${esc(REFS[r].txt)}</a></li>` : "").join("")}</ol></div>` : ""}
        </div>
      </details>`;
  }

  function htmlGuia() {
    const x = u();
    const lista = filtrados();
    const poucos = !!pesquisa && lista.length <= 3;
    return `
      <button type="button" class="cartao-resp" data-respirar>
        <span class="resp-mini" aria-hidden="true"><span></span></span>
        <span class="resp-txt"><strong>${x.respCartaoTit}</strong><span>${x.respCartaoSub}</span></span>
        <span class="resp-seta" aria-hidden="true">›</span>
      </button>
      ${painel.cartao()}
      <section class="pesquisa">
        <label class="rotulo" for="campo-pesquisa">${x.pesquisa}</label>
        <input id="campo-pesquisa" type="search" autocomplete="off" placeholder="${x.placeholder}" value="${esc(pesquisa)}">
        <p class="rotulo">${x.perfil}</p>
        <div class="temas" role="group" aria-label="${x.perfil}">
          <button type="button" data-perfil="todos" aria-pressed="${perfil === "todos"}">${x.todosPerfis}</button>
          ${PERFIS.map((p) => `<button type="button" data-perfil="${p.id}" aria-pressed="${perfil === p.id}">${esc(p[idioma])}</button>`).join("")}
        </div>
        <div class="tit-linha"><p class="rotulo">${x.temas}</p>${categoria !== "todos" ? `<button type="button" class="btn texto mini" data-cat="todos">${x.verTodos}</button>` : ""}</div>
        <div class="grelha-temas" role="group" aria-label="${x.temas}">
          ${CATEGORIAS.map((c) => `<button type="button" class="tema-cartao${c.id === "urgencia" ? " urg" : ""}" data-cat="${c.id}" aria-pressed="${categoria === c.id}">${ICONES[c.id] || ""}<span>${esc((CURTOS[c.id] || c)[idioma])}</span></button>`).join("")}
        </div>
      </section>
      <p class="contagem" aria-live="polite">${x.resultados(lista.length)}</p>
      <section class="lista">
        ${lista.length ? CATEGORIAS.filter((c) => lista.some((a) => a.cat === c.id)).map((c) => `
          <h2 class="tit-cat">${esc(c[idioma])}</h2>
          ${lista.filter((a) => a.cat === c.id).map((a) => cartao(a, poucos)).join("")}`).join("")
        : `<div class="vazio"><p>${x.semResultados}</p></div>`}
      </section>`;
  }

  // ---------- Metas ----------
  function avaliar(m, v) {
    if (m.imc) {
      const h = parseFloat(defs.altura) / 100;
      if (!h) return null;
      const imc = v / (h * h);
      return { ok: imc >= 20 && imc < 25, extra: `IMC ${num(imc.toFixed(1))} kg/m²`, baixo: imc < 20 };
    }
    if (m.ge) { const g = m.ge(defs); return g == null ? null : { ok: v >= g, baixo: v < g }; }
    if (m.lt) { const l = m.lt(defs); return l == null ? null : { ok: v < l }; }
    return null;
  }
  function textoMeta(m) {
    const x = u();
    if (m.imc) return idioma === "pt" ? "IMC 20 a 25 kg/m²" : "BMI 20 to 25 kg/m²";
    if (m.txt) return `${m.txt} ${m.un}`;
    if (m.ge) { const g = m.ge(defs); return g == null ? x.semMeta : `≥ ${num(g)} ${m.un}`; }
    if (m.lt) { const l = m.lt(defs); return l == null ? x.semMeta : `< ${num(l)} ${m.un}`; }
    return x.semMeta;
  }

  function limitesMeta(m) {
    if (m.imc) { const h = parseFloat(defs.altura) / 100; return h ? { min: 20 * h * h, max: 25 * h * h } : null; }
    if (m.ge) { const g = m.ge(defs); return g == null ? null : { min: g }; }
    if (m.lt) { const l = m.lt(defs); return l == null ? null : { max: l }; }
    return null;
  }
  function grafico(m, regs) {
    const x = u();
    const pts = regs.slice().sort((a, b) => a.d.localeCompare(b.d));
    if (pts.length < 2) return "";
    const lim = limitesMeta(m);
    const vals = pts.map((p) => p.v).concat(lim ? [lim.min, lim.max].filter((v) => v != null) : []);
    let lo = Math.min(...vals), hi = Math.max(...vals);
    const pad = (hi - lo) * 0.15 || Math.abs(hi) * 0.1 || 1; lo -= pad; hi += pad;
    const W = 320, H = 110, L = 8, R = 8, T = 10, B = 22;
    const X = (i) => L + (pts.length === 1 ? 0 : (i * (W - L - R)) / (pts.length - 1));
    const Y = (v) => T + ((hi - v) * (H - T - B)) / (hi - lo);
    let zona = "", linhas = "";
    if (lim) {
      const y1 = lim.max != null ? Y(lim.max) : T, y2 = lim.min != null ? Y(lim.min) : H - B;
      zona = `<rect class="g-zona" x="${L}" y="${Math.min(y1, y2)}" width="${W - L - R}" height="${Math.abs(y2 - y1)}" rx="4"/>`;
      [lim.max, lim.min].filter((v) => v != null).forEach((v) => {
        linhas += `<line class="g-meta" x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}"/>`;
      });
    }
    const caminho = pts.map((p, i) => `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(p.v).toFixed(1)}`).join(" ");
    const pontos = pts.map((p, i) => { const av = avaliar(m, p.v); const cls = av == null ? "" : av.ok ? " ok" : " fora";
      return `<circle class="g-pt${cls}" cx="${X(i).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="4.5"><title>${dataTxt(p.d)}: ${num(p.v)} ${esc(m.un)}</title></circle>`; }).join("");
    const etiqueta = (i, ancora) => { const y = Y(pts[i].v); const yy = y - 9 < T + 2 ? y + 17 : y - 9;
      return `<text class="g-val" x="${X(i).toFixed(1)}" y="${yy.toFixed(1)}" text-anchor="${ancora}">${num(pts[i].v)}</text>`; };
    const valores = etiqueta(0, "start") + etiqueta(pts.length - 1, "end");
    const rotulos = valores + `<text class="g-data" x="${L}" y="${H - 6}">${dataTxt(pts[0].d)}</text><text class="g-data" x="${W - R}" y="${H - 6}" text-anchor="end">${dataTxt(pts[pts.length - 1].d)}</text>`;
    const legenda = lim ? `<p class="g-legenda"><span class="g-amostra"></span>${x.zonaMeta}</p>` : "";
    return `<div class="g-caixa"><svg class="grafico" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(x.grafico(pts.length, dataTxt(pts[0].d), dataTxt(pts[pts.length - 1].d)))}">${zona}${linhas}<path class="g-linha" d="${caminho}"/>${pontos}${rotulos}</svg>${legenda}</div>`;
  }

  // ---------- Diário da tensão arterial ----------
  const chavePa = (r) => r.d + " " + (r.h || "");
  const regsPa = () => (valores.pa || []).slice().sort((a, b) => chavePa(b).localeCompare(chavePa(a)));
  const media = (arr) => { const v = arr.filter((n) => n != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };
  const paTxt = (s, di) => `${s == null ? "–" : s}/${di == null ? "–" : di}`;
  function avaliarPa(s, di) {
    if (s == null && di == null) return null;
    if ((s != null && s >= 135) || (di != null && di >= 85)) return "alta";
    if ((s != null && s >= 130) || (di != null && di >= 80)) return "fora";
    return "ok";
  }
  function estadoPa(s, di) {
    const x = u(), a = avaliarPa(s, di);
    if (!a) return "";
    return `<span class="estado ${a === "ok" ? "ok" : "fora"}${a === "alta" ? " alta" : ""}">${a === "ok" ? x.naMeta : a === "alta" ? x.paAlta : x.foraMeta}</span>`;
  }
  const periodo = (h) => { if (!h) return ""; const hh = parseInt(h, 10); return u().paPeriodo[hh < 12 ? "manha" : hh < 18 ? "tarde" : "noite"]; };
  function segundaFeira(d) { const z = new Date(d + "T12:00:00"); z.setDate(z.getDate() - ((z.getDay() + 6) % 7)); return dLocal(z); }
  function graficoPa(regs) {
    const x = u();
    const dias = {};
    regs.forEach((r) => ((dias[r.d] = dias[r.d] || []).push(r)));
    const pts = Object.keys(dias).sort().slice(-60).map((d) => ({ d, s: media(dias[d].map((r) => r.s)), di: media(dias[d].map((r) => r.di)) }));
    if (pts.length < 2) return "";
    const vals = pts.flatMap((p) => [p.s, p.di]).filter((v) => v != null).concat([130, 80]);
    let lo = Math.min(...vals), hi = Math.max(...vals);
    const pad = (hi - lo) * 0.12 || 5; lo -= pad; hi += pad;
    const W = 320, H = 150, L = 8, R = 8, T = 10, B = 22;
    const X = (i) => L + (i * (W - L - R)) / (pts.length - 1);
    const Y = (v) => T + ((hi - v) * (H - T - B)) / (hi - lo);
    const linhaMeta = (v) => `<line class="g-meta" x1="${L}" x2="${W - R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"/>`;
    const serie = (k, cls) => {
      const p = pts.map((q, i) => ({ i, v: q[k] })).filter((q) => q.v != null);
      if (!p.length) return "";
      const caminho = p.map((q, j) => `${j ? "L" : "M"}${X(q.i).toFixed(1)} ${Y(q.v).toFixed(1)}`).join(" ");
      const lim = k === "s" ? 130 : 80;
      const circ = p.map((q) => `<circle class="g-pt ${q.v < lim ? "ok" : "fora"} ${cls}" cx="${X(q.i).toFixed(1)}" cy="${Y(q.v).toFixed(1)}" r="3.5"><title>${dataTxt(pts[q.i].d)}: ${q.v} mmHg</title></circle>`).join("");
      const ult = p[p.length - 1];
      return `<path class="g-linha ${cls}" d="${caminho}"/>${circ}<text class="g-val" x="${X(ult.i).toFixed(1)}" y="${(Y(ult.v) + (k === "s" ? -8 : 16)).toFixed(1)}" text-anchor="end">${ult.v}</text>`;
    };
    const rotulos = `<text class="g-data" x="${L}" y="${H - 6}">${dataTxt(pts[0].d)}</text><text class="g-data" x="${W - R}" y="${H - 6}" text-anchor="end">${dataTxt(pts[pts.length - 1].d)}</text>`;
    const legenda = `<p class="g-legenda"><span class="g-traco sis"></span>${x.paSis1} <span class="g-traco dia"></span>${x.paDia1} <span class="g-amostra"></span>${x.metaLinha} 130/80</p>`;
    return `<div class="g-caixa"><svg class="grafico pa" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(x.paGrafico(pts.length))}">${linhaMeta(130)}${linhaMeta(80)}${serie("s", "sis")}${serie("di", "dia")}${rotulos}</svg>${legenda}</div>`;
  }
  function htmlTensao() {
    const x = u();
    const regs = regsPa();
    const ult = regs[0];
    const limite7 = dLocal(Date.now() - 6 * 864e5);
    const r7 = regs.filter((r) => r.d >= limite7);
    const m7 = { s: media(r7.map((r) => r.s)), di: media(r7.map((r) => r.di)) };
    const crise = ult && ((ult.s != null && ult.s >= 180) || (ult.di != null && ult.di >= 120));
    const semanas = {};
    regs.forEach((r) => ((semanas[segundaFeira(r.d)] = semanas[segundaFeira(r.d)] || []).push(r)));
    const listaSem = Object.keys(semanas).sort().reverse().map((k) => {
      const g = semanas[k], s = media(g.map((r) => r.s)), di = media(g.map((r) => r.di));
      return `<li><span>${x.paSemanaDe(dataTxt(k))}</span><span class="pa-num">${paTxt(s, di)}</span><span class="pa-n">${x.paMedicoes(g.length)}</span>${estadoPa(s, di)}</li>`;
    }).join("");
    const listaTodas = regs.map((r, i) => `<li><span>${dataTxt(r.d)}${r.h ? ` · ${r.h} <small>(${periodo(r.h)})</small>` : ""}</span><span class="pa-num">${paTxt(r.s, r.di)}${r.p ? ` <small>· ${r.p} bpm</small>` : ""}</span><button type="button" class="btn texto mini" data-apagar-pa="${i}">${x.apagar}</button></li>`).join("");
    return `
      <div class="marcador pa-diario" data-m="pa">
        <div class="m-topo">
          <div><p class="m-nome">${x.paTitulo}</p><p class="m-meta">${x.meta}: ${x.paMeta}</p></div>
          <div class="m-estado">${ult ? `<span class="valor-ult">${paTxt(ult.s, ult.di)} <small>mmHg</small></span>${estadoPa(ult.s, ult.di)}<span class="data-ult">${x.paUltima}: ${dataTxt(ult.d)}${ult.h ? " " + ult.h : ""}</span>` : `<span class="estado vazio-e">${x.semValor}</span>`}</div>
        </div>
        <p class="ajuda">${x.paIntro}</p>
        ${crise ? `<p class="pa-crise" role="alert">${x.paCrise}</p>` : ""}
        ${regs.length ? `<div class="pa-media">
          <p class="rotulo">${x.paMedia7}</p>
          ${r7.length ? `<p><span class="valor-ult">${paTxt(m7.s, m7.di)} <small>mmHg</small></span> ${estadoPa(m7.s, m7.di)} <span class="pa-n">${x.paMedicoes(r7.length)}</span></p>` : `<p class="pa-n">${x.paSem7}</p>`}
          <p class="pa-n">${x.paAltaNota}</p>
        </div>` : ""}
        ${graficoPa(regs)}
        <div class="m-form pa-form">
          <label><span>${x.paSis}</span><input type="number" inputmode="numeric" min="50" max="300" id="pa-s"></label>
          <label><span>${x.paDia}</span><input type="number" inputmode="numeric" min="30" max="200" id="pa-di"></label>
          <label><span>${x.paPulso}</span><input type="number" inputmode="numeric" min="20" max="250" id="pa-p"></label>
          <label class="largo"><span>${x.data}</span><input type="date" value="${hoje()}" max="${hoje()}" id="pa-d"></label>
          <label class="largo"><span>${x.paHora}</span><input type="time" value="${agoraHora()}" id="pa-h"></label>
          <button type="button" class="btn pequeno" id="pa-guardar">${x.guardar}</button>
        </div>
        <p class="pa-erro" id="pa-erro" role="alert" hidden>${x.paErro}</p>
        <p class="nota">${x.paDica}</p>
        ${regs.length ? `<details class="hist" open><summary>${x.paSemanas}</summary><ul class="pa-lista">${listaSem}</ul></details>
        <details class="hist" data-hist="pa"><summary>${x.paTodas} (${regs.length})</summary><ul class="pa-lista">${listaTodas}</ul></details>` : ""}
        <a class="saber" href="#tensao-meta" data-ir="tensao-meta">${x.saberMais} ›</a>
      </div>`;
  }

  function htmlConsent() {
    const x = u();
    return `<section class="cartao consent" aria-labelledby="cons-tit">
        <h2 id="cons-tit">${x.consTitulo}</h2>
        <p>${x.consTexto}</p>
        <ul>${x.consLista.map((t) => `<li>${t}</li>`).join("")}</ul>
        <p class="ajuda">${x.consAceito}</p>
        <button type="button" class="btn" id="btn-aceitar">${x.consBotao}</button>
        <a href="privacidade.html#${idioma}">${x.privacidade}</a>
      </section>`;
  }
  function ligarConsent() {
    document.getElementById("btn-aceitar").onclick = () => { consentimento = hoje(); guardar("consentimento", consentimento); guardar("consentimento-v", "2"); desenhar(); window.scrollTo(0, 0); };
  }
  const htmlApagarTudo = () => `<button type="button" class="btn texto perigo" id="btn-apagar-tudo">${confirmarApagarTudo ? u().confirmarApagar : u().apagarTudo}</button>`;
  function htmlMetas() {
    const x = u();
    const linha = (m) => {
      const regs = (valores[m.id] || []).slice().sort((a, b) => b.d.localeCompare(a.d));
      const ult = regs[0];
      const av = ult ? avaliar(m, ult.v) : null;
      let estado = `<span class="estado vazio-e">${x.semValor}</span>`;
      if (ult) {
        const cls = av == null ? "neutro" : av.ok ? "ok" : "fora";
        const txt = av == null ? "" : av.ok ? x.naMeta : (av.baixo ? x.abaixoMeta : x.foraMeta);
        estado = `<span class="valor-ult">${num(ult.v)} <small>${esc(m.un)}</small></span>${txt ? `<span class="estado ${cls}">${txt}</span>` : ""}${av && av.extra ? `<span class="extra">${av.extra}</span>` : ""}<span class="data-ult">${dataTxt(ult.d)}</span>`;
      }
      const nota = m.nota && m.nota(defs) ? `<p class="nota">${x[m.nota(defs)]}</p>` : "";
      return `
        <div class="marcador" data-m="${m.id}">
          <div class="m-topo">
            <div><p class="m-nome">${esc(m[idioma])}</p><p class="m-meta">${x.meta}: ${textoMeta(m)}</p></div>
            <div class="m-estado">${estado}</div>
          </div>
          ${nota}
          ${grafico(m, regs)}
          <div class="m-form">
            <label><span>${x.valor} (${esc(m.un)})</span><input type="number" inputmode="decimal" step="any" min="0" data-v="${m.id}"></label>
            <label><span>${x.data}</span><input type="date" value="${hoje()}" max="${hoje()}" data-d="${m.id}"></label>
            <button type="button" class="btn pequeno" data-guardar="${m.id}">${x.guardar}</button>
          </div>
          ${regs.length ? `<details class="hist"><summary>${x.historico} (${regs.length})</summary><ul>${regs.map((r, i) => `<li><span>${dataTxt(r.d)}</span><span>${num(r.v)} ${esc(m.un)}</span><button type="button" class="btn texto mini" data-apagar="${m.id}" data-i="${i}">${x.apagar}</button></li>`).join("")}</ul></details>` : ""}
          <a class="saber" href="#${m.art}" data-ir="${m.art}">${x.saberMais} ›</a>
        </div>`;
    };
    const abertura = `<section class="abertura"><h1>${x.metasTitulo}</h1><p>${x.metasIntro}</p></section>`;
    if (!consentimento) return `
      ${abertura}
      ${htmlConsent()}`;
    return `
      ${abertura}
      <p class="consent-ok">${x.consOk(dataTxt(consentimento))} <a href="privacidade.html#${idioma}">${x.privacidade}</a></p>
      <section class="cartao defs">
        <label class="rotulo" for="sel-risco">${x.risco}</label>
        <select id="sel-risco">${["mto", "alto", "mod", "baixo"].map((r) => `<option value="${r}" ${defs.risco === r ? "selected" : ""}>${esc(x.riscos[r])}</option>`).join("")}</select>
        <p class="ajuda">${x.riscoAjuda}</p>
        <div class="defs-linha">
          <label><span class="rotulo">${x.sexo}</span>
            <select id="sel-sexo"><option value="m" ${defs.sexo === "m" ? "selected" : ""}>${x.homem}</option><option value="f" ${defs.sexo === "f" ? "selected" : ""}>${x.mulher}</option></select></label>
          <label><span class="rotulo">${x.altura}</span><input id="in-altura" type="number" inputmode="numeric" min="100" max="230" value="${esc(defs.altura)}"></label>
        </div>
        <label class="check"><input id="chk-diab" type="checkbox" ${defs.diabetes ? "checked" : ""}> ${x.diabetes}</label>
      </section>
      ${GRUPOS.map((g) => `<h2 class="tit-cat">${x[g]}</h2><section class="lista">${g === "grupoPa" ? htmlTensao() : MARCADORES.filter((m) => m.g === g).map(linha).join("")}</section>`).join("")}
      <div class="acoes-metas">
        <button type="button" class="btn sec" id="btn-imprimir">${x.imprimir}</button>
        ${htmlApagarTudo()}
      </div>`;
  }

  // ---------- Respiração guiada ----------
  const PADROES = { lenta: [["insp", 5], ["exp", 5]], calma: [["insp", 4], ["seg", 7], ["exp", 8]] };
  const resp = { aberto: false, modo: ler("resp-modo") || "lenta", min: parseInt(ler("resp-min"), 10) || 3, ativo: false, fimTotal: 0, fimFase: 0, timer: null, relogio: null, origem: null, terminou: false };
  const painelResp = document.getElementById("respirar");
  const mmss = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  function desenharResp() {
    const x = u();
    painelResp.innerHTML = `
      <div class="resp-caixa">
        <div class="resp-topo"><h2 id="resp-tit">${x.respTitulo}</h2><button type="button" class="btn-fechar" id="resp-fechar" aria-label="${x.respFechar}">×</button></div>
        <div class="resp-opcoes" ${resp.ativo ? "hidden" : ""}>
          <p class="rotulo">${x.respModo}</p>
          <div class="temas" role="group" aria-label="${x.respModo}">
            <button type="button" data-rmodo="lenta" aria-pressed="${resp.modo === "lenta"}">${x.respLenta}</button>
            <button type="button" data-rmodo="calma" aria-pressed="${resp.modo === "calma"}">${x.respCalma}</button>
          </div>
          <p class="resp-desc">${resp.modo === "lenta" ? x.respLentaDesc : x.respCalmaDesc}</p>
          <p class="rotulo">${x.respDuracao}</p>
          <div class="temas" role="group" aria-label="${x.respDuracao}">${[1, 3, 5].map((n) => `<button type="button" data-rmin="${n}" aria-pressed="${resp.min === n}">${x.respMin(n)}</button>`).join("")}</div>
        </div>
        <div class="resp-palco">
          <div class="bolha" id="bolha"></div><div class="bolha-in"><span id="resp-fase">${resp.terminou ? "" : x.respPronto}</span><span id="resp-seg" class="resp-seg"></span></div>
        </div>
        <p class="resp-fim" id="resp-fim" aria-live="polite">${resp.terminou ? x.respFim : ""}</p>
        <p class="resp-total" ${resp.ativo ? "" : "hidden"}>${x.respRestante}: <span id="resp-total"></span></p>
        <button type="button" class="btn" id="resp-acao">${resp.ativo ? x.respParar : resp.terminou ? x.respDeNovo : x.respComecar}</button>
        <p class="resp-aviso">${x.respAviso}</p>
      </div>`;
    painelResp.querySelector("#resp-fechar").onclick = fecharResp;
    painelResp.querySelectorAll("[data-rmodo]").forEach((b) => (b.onclick = () => { resp.modo = b.dataset.rmodo; guardar("resp-modo", resp.modo); resp.terminou = false; desenharResp(); }));
    painelResp.querySelectorAll("[data-rmin]").forEach((b) => (b.onclick = () => { resp.min = parseInt(b.dataset.rmin, 10); guardar("resp-min", String(resp.min)); resp.terminou = false; desenharResp(); }));
    painelResp.querySelector("#resp-acao").onclick = () => (resp.ativo ? pararResp(false) : comecarResp());
  }
  function abrirResp(origem) {
    resp.aberto = true; resp.origem = origem || document.activeElement; resp.terminou = false;
    painelResp.hidden = false; document.body.classList.add("sem-scroll");
    desenharResp(); painelResp.querySelector("#resp-fechar").focus();
  }
  function fecharResp() {
    pararResp(false); resp.aberto = false; resp.terminou = false;
    painelResp.hidden = true; painelResp.innerHTML = ""; document.body.classList.remove("sem-scroll");
    if (location.hash === "#respirar") history.replaceState(null, "", location.pathname + location.search);
    if (resp.origem && resp.origem.focus) resp.origem.focus();
  }
  function fase(i) {
    if (!resp.ativo) return;
    const padrao = PADROES[resp.modo];
    if (i === 0 && Date.now() >= resp.fimTotal) { pararResp(true); return; }
    const [nome, seg] = padrao[i];
    const x = u(), b = document.getElementById("bolha");
    document.getElementById("resp-fase").textContent = nome === "insp" ? x.respInsp : nome === "exp" ? x.respExp : x.respSeg;
    if (b) { b.style.transitionDuration = seg + "s"; b.classList.toggle("cheia", nome !== "exp"); }
    resp.fimFase = Date.now() + seg * 1000;
    if (navigator.vibrate) { try { navigator.vibrate(25); } catch (e) { } }
    resp.timer = setTimeout(() => fase((i + 1) % padrao.length), seg * 1000);
  }
  function relogio() {
    const s = document.getElementById("resp-seg"), t = document.getElementById("resp-total");
    if (s) s.textContent = Math.max(1, Math.ceil((resp.fimFase - Date.now()) / 1000));
    if (t) t.textContent = mmss(resp.fimTotal - Date.now());
  }
  function comecarResp() {
    resp.ativo = true; resp.terminou = false; resp.fimTotal = Date.now() + resp.min * 60000;
    desenharResp(); relogio(); resp.relogio = setInterval(relogio, 250);
    setTimeout(() => fase(0), 60);
  }
  function pararResp(terminou) {
    clearTimeout(resp.timer); clearInterval(resp.relogio); resp.timer = resp.relogio = null;
    const estava = resp.ativo; resp.ativo = false; resp.terminou = !!terminou;
    if (resp.aberto && (estava || terminou)) desenharResp();
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && resp.aberto) fecharResp(); });
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-respirar]"); if (b) { e.preventDefault(); abrirResp(b); } });

  // ---------- Desenho ----------
  function desenhar(manterFoco) {
    const x = u();
    document.documentElement.lang = idioma === "pt" ? "pt-PT" : "en";
    document.title = x.app;
    document.getElementById("nome-app").textContent = x.app;
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === idioma)));
    aplicarTema();

    vista.innerHTML = `
      ${cartaoInstalar()}
      ${vistaAtual === "guia" ? `<section class="abertura"><h1>${x.titulo}</h1><p>${x.intro}</p></section>` : ""}
      <section class="faixa-urgencia" aria-label="${x.emergencia}">
        <a class="btn b112" href="tel:112">${x.ligar112}</a>
        <a class="btn bsns" href="tel:808242424">${x.sns} · ${x.numSns}</a>
      </section>
      <nav class="separadores" aria-label="${x.app}">
        <button type="button" data-vista="guia" aria-pressed="${vistaAtual === "guia"}">${x.tabGuia}</button>
        <button type="button" data-vista="painel" aria-pressed="${vistaAtual === "painel"}">${x.tabPainel}</button>
        <button type="button" data-vista="metas" aria-pressed="${vistaAtual === "metas"}">${x.tabMetas}</button>
        ${chat.disponivel ? `<button type="button" data-vista="chat" aria-pressed="${vistaAtual === "chat"}">${chat.tab()}</button>` : ""}
      </nav>
      ${vistaAtual === "guia" ? htmlGuia() : vistaAtual === "painel" ? painel.html() : vistaAtual === "chat" ? chat.html() : htmlMetas()}
      <p class="aviso-final">${x.aviso}</p>`;

    document.getElementById("rodape").innerHTML = `
      <div class="rodape-marca"><img src="icons/logo-emblema.png" alt="" width="40" height="40"><strong>omeucoração</strong></div>
      <p class="desenvolvido">${x.desenvolvido}</p>
      <p>${x.direitos}</p>
      <p>${x.sobre}</p>
      <p><a href="privacidade.html#${idioma}">${x.privacidade}</a> · v${VERSAO_APP}</p>`;

    ligar();
    ligarInstalar();
    if (manterFoco) { const c = document.getElementById("campo-pesquisa"); if (c) { c.focus(); c.setSelectionRange(c.value.length, c.value.length); } }
  }

  function irPara(id) {
    vistaAtual = "guia"; categoria = "todos"; perfil = "todos"; pesquisa = "";
    abertos.add(id);
    history.replaceState(null, "", "#" + id);
    desenhar();
    const el = document.getElementById(id); if (el) el.scrollIntoView({ block: "start" });
  }

  function gravarValores() { guardar("valores", JSON.stringify(valores)); }
  function gravarDefs() { guardar("defs", JSON.stringify(defs)); }

  function ligarApagarTudo() {
    document.getElementById("btn-apagar-tudo").onclick = () => {
      if (!confirmarApagarTudo) { confirmarApagarTudo = true; const y = window.scrollY; desenhar(); window.scrollTo(0, y); return; }
      valores = {}; gravarValores(); confirmarApagarTudo = false;
      consentimento = null; defs = { risco: "mto", sexo: "m", diabetes: false, altura: "" };
      painel.apagar(); chat.apagar();
      try { ["consentimento", "consentimento-v", "defs"].forEach((k) => localStorage.removeItem("omc-" + k)); } catch (e) { }
      desenhar(); window.scrollTo(0, 0);
    };
  }
  function irMetas(id) {
    vistaAtual = "metas"; confirmarApagarTudo = false; history.replaceState(null, "", "#metas"); desenhar();
    const el = id && vista.querySelector(`[data-m="${id}"]`);
    window.scrollTo(0, el ? el.getBoundingClientRect().top + window.scrollY - 70 : 0);
  }
  const painel = criarPainel({
    idioma: () => idioma, u, esc, num, dataTxt, hoje, dLocal, guardar, lerJson, media, regsPa, avaliarPa, segundaFeira, MARCADORES, avaliar, textoMeta,
    defs: () => defs, mudarDefs: (o) => { Object.assign(defs, o); gravarDefs(); }, valores: () => valores, consentido: consentidoPainel, htmlConsent, ligarConsent, htmlApagarTudo, ligarApagarTudo, desenhar: () => desenhar(), irPara, irMetas
  });
  if (vistaAtual === "painel") painel.abrir(painel.daHash(location.hash));
  const chat = criarChat({ idioma: () => idioma, esc, normalizar, indice: INDICE, guardar, ler, hoje, desenhar: () => desenhar(), aberto: () => vistaAtual === "chat" });

  function ligar() {
    vista.querySelectorAll("[data-vista]").forEach((b) => (b.onclick = () => {
      vistaAtual = b.dataset.vista; confirmarApagarTudo = false;
      history.replaceState(null, "", vistaAtual === "metas" ? "#metas" : vistaAtual === "painel" ? painel.hash() : location.pathname + location.search);
      desenhar(); window.scrollTo(0, 0);
    }));

    if (vistaAtual === "painel") { painel.ligar(vista); return; }
    if (vistaAtual === "chat") { chat.ligar(); return; }
    if (vistaAtual === "guia") {
      vista.querySelector("[data-abrir-painel]").onclick = () => { painel.abrir("semaforo"); vistaAtual = "painel"; history.replaceState(null, "", "#painel"); desenhar(); window.scrollTo(0, 0); };
      const campo = document.getElementById("campo-pesquisa");
      let t;
      campo.oninput = (e) => { clearTimeout(t); t = setTimeout(() => { pesquisa = e.target.value; desenhar(true); }, 200); };
      vista.querySelectorAll("[data-cat]").forEach((b) => (b.onclick = () => { categoria = b.dataset.cat === categoria ? "todos" : b.dataset.cat; desenhar(); }));
      vista.querySelectorAll("[data-perfil]").forEach((b) => (b.onclick = () => { perfil = b.dataset.perfil; guardar("perfil", perfil); desenhar(); }));
      vista.querySelectorAll("details.artigo").forEach((d) => d.addEventListener("toggle", () => { if (d.open) abertos.add(d.id); else abertos.delete(d.id); }));
      return;
    }

    if (!consentimento) {
      ligarConsent();
      return;
    }
    document.getElementById("sel-risco").onchange = (e) => { defs.risco = e.target.value; defs.okRisco = true; gravarDefs(); desenhar(); };
    document.getElementById("sel-sexo").onchange = (e) => { defs.sexo = e.target.value; defs.okSexo = true; gravarDefs(); desenhar(); };
    document.getElementById("chk-diab").onchange = (e) => { defs.diabetes = e.target.checked; gravarDefs(); desenhar(); };
    document.getElementById("in-altura").onchange = (e) => { defs.altura = e.target.value; gravarDefs(); desenhar(); };
    vista.querySelectorAll("[data-guardar]").forEach((b) => (b.onclick = () => {
      const id = b.dataset.guardar;
      const vIn = vista.querySelector(`[data-v="${id}"]`), dIn = vista.querySelector(`[data-d="${id}"]`);
      const v = parseFloat(String(vIn.value).replace(",", "."));
      if (!isFinite(v) || v < 0) { vIn.focus(); return; }
      const d = /^\d{4}-\d{2}-\d{2}$/.test(dIn.value) ? dIn.value : hoje();
      (valores[id] = valores[id] || []).push({ v, d });
      gravarValores(); confirmarApagarTudo = false; desenhar();
      const el = vista.querySelector(`[data-m="${id}"] .m-estado`); if (el) el.classList.add("pulsar");
    }));
    vista.querySelectorAll("[data-apagar]").forEach((b) => (b.onclick = () => {
      const id = b.dataset.apagar, i = +b.dataset.i;
      const ord = (valores[id] || []).slice().sort((a, c) => c.d.localeCompare(a.d));
      const alvo = ord[i];
      valores[id] = (valores[id] || []).filter((r) => r !== alvo);
      gravarValores(); desenhar();
      const h = vista.querySelector(`[data-m="${id}"] details.hist`); if (h) h.open = true;
    }));
    document.getElementById("pa-guardar").onclick = () => {
      const lerN = (id) => { const v = parseInt(document.getElementById(id).value, 10); return isFinite(v) ? v : null; };
      const s = lerN("pa-s"), di = lerN("pa-di"), p = lerN("pa-p");
      if (s == null || di == null || s <= di || s < 50 || s > 300 || di < 30 || di > 200) {
        document.getElementById("pa-erro").hidden = false; document.getElementById(s == null || s < 50 || s > 300 ? "pa-s" : "pa-di").focus(); return;
      }
      const dv = document.getElementById("pa-d").value, hv = document.getElementById("pa-h").value;
      const reg = { s, di, d: /^\d{4}-\d{2}-\d{2}$/.test(dv) ? dv : hoje(), h: /^\d{2}:\d{2}$/.test(hv) ? hv : agoraHora() };
      if (p != null && p >= 20 && p <= 250) reg.p = p;
      (valores.pa = valores.pa || []).push(reg);
      gravarValores(); confirmarApagarTudo = false; desenhar();
      const el = vista.querySelector('[data-m="pa"] .m-estado'); if (el) el.classList.add("pulsar");
    };
    vista.querySelectorAll("[data-apagar-pa]").forEach((b) => (b.onclick = () => {
      const alvo = regsPa()[+b.dataset.apagarPa];
      valores.pa = (valores.pa || []).filter((r) => r !== alvo);
      gravarValores(); desenhar();
      const h = vista.querySelector('[data-hist="pa"]'); if (h) h.open = true;
    }));
    vista.querySelectorAll("[data-ir]").forEach((a) => (a.onclick = (e) => { e.preventDefault(); irPara(a.dataset.ir); }));
    document.getElementById("btn-imprimir").onclick = () => { vista.querySelectorAll("details.hist").forEach((d) => (d.open = true)); window.print(); };
    ligarApagarTudo();
  }

  document.getElementById("btn-tema").onclick = () => {
    const escuro = tema ? tema === "escuro" : sistemaEscuro.matches;
    tema = escuro ? "claro" : "escuro"; guardar("tema", tema); aplicarTema();
  };
  if (sistemaEscuro.addEventListener) sistemaEscuro.addEventListener("change", aplicarTema);
  document.querySelectorAll("[data-lang]").forEach((b) => (b.onclick = () => { idioma = b.dataset.lang; guardar("idioma", idioma); desenhar(); }));
  window.addEventListener("hashchange", () => {
    if (location.hash === "#respirar") { if (!resp.aberto) abrirResp(); return; }
    if (location.hash === "#metas") { vistaAtual = "metas"; desenhar(); }
    else if (painel.daHash(location.hash)) { painel.abrir(painel.daHash(location.hash)); vistaAtual = "painel"; desenhar(); }
    else if (location.hash && ARTIGOS.some((a) => a.id === location.hash.slice(1))) irPara(location.hash.slice(1));
  });
  desenhar();
  if (location.hash === "#respirar") abrirResp();
  if (vistaAtual === "guia" && location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
  }
})();
