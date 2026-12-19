// "O meu painel": semáforo, "E se eu…?", medicação com lembretes e resumo para a consulta.
// Não calcula o risco individual: compara valores com metas publicadas e mostra resultados de estudos.
function criarPainel(c) {
  "use strict";
  const { esc, num, dataTxt, hoje, dLocal, guardar, lerJson } = c;
  const T = {
    pt: {
      titulo: "O meu painel", intro: "Os cinco pontos que mais contam para proteger o coração, a sua medicação e o que levar à consulta. Tudo fica só neste telemóvel.",
      subs: { semaforo: "Semáforo", ese: "E se eu…?", meds: "Medicação", consulta: "Consulta" }, nav: "Partes do painel",
      cores: { verde: "Na meta", amarelo: "A melhorar", vermelho: "Prioridade", cinza: "Falta registar", na: "Não se aplica" },
      resumo: (a, b) => `${a} de ${b} na meta`, resumo0: "Registe os seus valores para ver as cores.",
      comecar: "Comece por aqui", proximo: "Próximo passo", tudo: "Está tudo na meta. Continue assim.",
      ldl: "Colesterol LDL", pa: "Tensão arterial", tabaco: "Tabaco", ativ: "Atividade física", toma: "Tomar a medicação",
      meta: "Meta", registar: "Registar valor", saber: "Saber mais",
      ldlP: { verde: "Está na meta. Mantenha o tratamento e repita a análise quando o médico indicar.", amarelo: "Está perto da meta. Pergunte ao médico se vale a pena reforçar o tratamento.", vermelho: "Está longe da meta. Marque consulta para rever o tratamento: há várias formas de baixar o LDL.", cinza: "Escreva o LDL da sua última análise ao sangue." },
      ldlVelho: "Este valor tem mais de um ano. Peça ao médico uma análise nova.",
      paP: { verde: "Está na meta. Continue a medir, sobretudo na semana antes da consulta.", amarelo: "Um pouco acima da meta. Reduza o sal, mexa-se e mostre as medições ao médico.", vermelho: "Está alta para medições em casa. Fale com o médico em breve e leve os registos.", cinza: "Meça a tensão em casa e registe no diário." },
      paBaixa: "Valor baixo (menos de 90/60). Se tiver tonturas, desmaios ou fraqueza, fale com o médico. Não pare os medicamentos por sua iniciativa.",
      paVelho: "A última medição tem mais de 3 meses. Meça de novo.", paMedia: (n) => `média de 7 dias, ${n === 1 ? "1 medição" : n + " medições"}`, paUma: "última medição",
      tabacoQ: "Fuma?", tabacoO: { nunca: "Nunca fumei", ex: "Já deixei", vapor: "Só cigarro eletrónico ou tabaco aquecido", fumo: "Fumo" },
      tabacoP: { nunca: "Muito bem. Evite também o fumo dos outros.", ex: "Parabéns. Foi um dos passos mais importantes pelo seu coração.", vapor: "Não é inofensivo para o coração. O objetivo final é deixar toda a nicotina.", fumo: "Deixar de fumar é o passo com mais impacto. Peça ao médico de família uma consulta para deixar de fumar.", cinza: "Escolha a opção que se aplica a si." },
      ativQ: "Minutos de atividade moderada nos últimos 7 dias", ativAjuda: "Moderada: caminhar depressa, bicicleta, dançar. Consegue falar, mas não cantar. Se foi intensa, conte o dobro.",
      ativMeta: "150 minutos ou mais por semana", min: "min por semana",
      ativP: { verde: "Está na meta. Junte treino de força 2 dias por semana.", amarelo: "Qualquer quantidade conta. Tente juntar mais 10 minutos por dia, aos poucos.", vermelho: "Comece devagar, com 5 a 10 minutos por dia. Se teve um enfarte, stent ou bypass há pouco tempo, fale primeiro com o médico e peça reabilitação cardíaca.", cinza: "Some os minutos da última semana." },
      tomaQ: "Nos últimos 7 dias, falhou alguma toma?", tomaO: { 0: "Nenhuma", 1: "Uma", 2: "Duas ou mais", na: "Não tomo medicamentos" },
      tomaP: { 0: "Muito bem. A regularidade é o que faz o tratamento funcionar.", 1: "Acontece. Uma caixa semanal e um lembrete no telemóvel ajudam.", 2: "Fale com o médico ou farmacêutico sobre o que está a dificultar. Nunca pare os antiagregantes depois de um stent sem falar com o cardiologista.", na: "Sem medicação para registar.", cinza: "Responda com sinceridade: só você vê a resposta." },
      tomaMeta: "nenhuma falha", atualize: "Já passaram mais de 2 semanas. Atualize esta resposta.",
      coresT: "Como são escolhidas as cores",
      coresL: ["Verde: está na meta recomendada pelas diretrizes europeias (ESC) e pela Organização Mundial da Saúde, para o risco que escolheu em «Análises».",
        "Colesterol LDL: amarelo se ultrapassa a sua meta mas ainda está abaixo da meta do nível de risco seguinte (190 mg/dL no risco baixo); vermelho a partir daí.",
        "Tensão em casa: verde abaixo de 130/80, amarelo até 134/84, vermelho a partir de 135/85. Valores abaixo de 90/60 ficam a amarelo.",
        "Atividade: verde a partir de 150 minutos por semana, amarelo de 1 a 149, vermelho se for zero.",
        "Medicação: verde sem falhas, amarelo com uma, vermelho com duas ou mais.",
        "A divisão entre amarelo e vermelho é um critério da app para o ajudar a organizar-se. Não é um diagnóstico nem uma previsão do seu risco."],
      irAnalises: "Ver todas as análises",
      perfT: "As minhas metas são para", perfEsc: "Escolha…", perfN: "Enquanto não escolher, as cores usam as metas de risco muito alto, que são as de quem já teve enfarte, stent ou bypass.", porConf: "por confirmar", proxima: (d) => `próxima: ${d}`,
      eseT: "E se eu…?", eseJ: "E se eu", eseI: "Escolha uma mudança e veja o que aconteceu às pessoas que a fizeram, em estudos publicados.",
      eseEscolha: "Escolha uma mudança", eseAviso: "Estes números são médias de grupos de pessoas. Não são o seu risco pessoal, não garantem um resultado e não se somam uns aos outros. O seu médico pode explicar o que significam no seu caso.",
      eseSim: (n) => `${n} aconteceram na mesma`, eseNao: (n) => `${n} a menos`, eseAlt: (n) => `Em cada 100, menos ${n}`,
      ensaio: "Ensaio clínico", meta1: "Vários ensaios clínicos", obs: "Estudos de observação", obsN: "Os estudos de observação mostram uma ligação forte, mas não provam sozinhos a causa.", quem: "Quem participou", fontes: "Fontes",
      medT: "A minha medicação", medI: "Escreva os medicamentos tal como estão na receita. A app não verifica doses nem interações: em caso de dúvida, pergunte ao médico ou farmacêutico.",
      medVazio: "Ainda não há medicamentos na lista.", medNovo: "Juntar medicamento", medEditar: "Alterar medicamento",
      nome: "Nome", dose: "Dose", dosePh: "por exemplo, 1 comprimido de 80 mg", freq: "Com que frequência",
      freqs: { dia: "Todos os dias", sem: "Uma vez por semana", s2: "De 2 em 2 semanas", s4: "De 4 em 4 semanas", m6: "De 6 em 6 meses", sos: "Só em SOS" },
      horas: "Horas das tomas", horaN: (n) => `${n}.ª toma`, inicio: "Data da próxima toma", ate: "Até quando (opcional)", ateAjuda: "Útil para medicamentos com fim marcado pelo médico, como o segundo antiagregante. Deixe em branco se for para sempre.",
      guardar: "Guardar", cancelar: "Cancelar", editar: "Alterar", apagar: "Apagar", ateTxt: (d) => `até ${d}`, terminou: (d) => `Terminou em ${d}. Confirme com o médico.`,
      erroNome: "Escreva o nome do medicamento.", erroHora: "Escreva pelo menos uma hora.", erroAte: "A data de fim não pode ser antes da próxima toma.",
      lembT: "Lembretes no calendário", lembI: "A app cria um ficheiro para o calendário do telemóvel, com um aviso a cada hora de toma. Abra o ficheiro e escolha «Adicionar».",
      lembNomes: "Mostrar o nome dos medicamentos nos lembretes", lembPriv: "Se o seu calendário estiver ligado à Google, à Apple ou a outra conta, os lembretes ficam também guardados nesse serviço. Sem os nomes, o lembrete diz apenas «Tomar a medicação».",
      lembB: "Criar lembretes", lembOk: "Ficheiro criado. Se o calendário não abrir sozinho, procure «omeucoracao-lembretes» nas transferências.", lembMuda: "Se mudar a medicação, apague os lembretes antigos no calendário e crie novos. Se o calendário não abrir o ficheiro, use os alarmes do relógio do telemóvel.",
      evT: "Tomar a medicação", evD: "Lembrete criado na app omeucoração. Siga sempre a receita do seu médico.", evMed: "Medicação",
      conT: "Resumo para a consulta", conI: "Junta numa só página o que o médico precisa de saber. Mostre-a no telemóvel, imprima-a ou guarde em PDF.",
      perT: "As minhas perguntas", perPh: "Escreva uma pergunta", perB: "Juntar", perSug: "Sugestões",
      sug: ["Os meus valores estão na meta?", "Quando devo repetir as análises?", "Até quando tomo o segundo antiagregante?", "Posso fazer reabilitação cardíaca?", "Que exercício posso fazer?", "Como está a força do meu coração (fração de ejeção)?", "Que vacinas devo tomar?"],
      imprimir: "Imprimir ou guardar em PDF", partilhar: "Partilhar texto", copiar: "Copiar texto", copiado: "Texto copiado", falhou: "Não foi possível copiar", partAviso: "O resumo tem dados de saúde. Partilhe-o só com quem confia.",
      rNome: "Nome", rData: "Data", rPerfil: "Perfil", rRisco: "Risco cardiovascular", rDiab: "Diabetes", sim: "sim", rAltura: "Altura",
      riscos: { mto: "muito alto", alto: "alto", mod: "moderado", baixo: "baixo" }, rHab: "Hábitos e tomas", rAn: "Análises e medições", rPa: "Tensão arterial em casa", rMed: "Medicação", rPer: "Perguntas para o médico", rSem: "Sem registos",
      rMedia7: "Média dos últimos 7 dias", rSemana: (d) => `Semana de ${d}`, rRodape: "Valores escritos pelo próprio na app omeucoração (informação educativa, não é um dispositivo médico).", falhas: "Tomas falhadas em 7 dias",
      cartT: "O meu painel", cartS: "Semáforo do coração, «E se eu…?», medicação e resumo para a consulta."
    },
    en: {
      titulo: "My dashboard", intro: "The five things that matter most to protect your heart, your medicines and what to take to your appointment. Everything stays on this phone.",
      subs: { semaforo: "Traffic light", ese: "What if I…?", meds: "Medicines", consulta: "Appointment" }, nav: "Dashboard sections",
      cores: { verde: "On target", amarelo: "To improve", vermelho: "Priority", cinza: "Not recorded", na: "Not applicable" },
      resumo: (a, b) => `${a} of ${b} on target`, resumo0: "Enter your values to see the colours.",
      comecar: "Start here", proximo: "Next step", tudo: "Everything is on target. Keep it up.",
      ldl: "LDL cholesterol", pa: "Blood pressure", tabaco: "Smoking", ativ: "Physical activity", toma: "Taking my medicines",
      meta: "Target", registar: "Enter value", saber: "Learn more",
      ldlP: { verde: "On target. Keep up the treatment and repeat the test when your doctor advises.", amarelo: "Close to target. Ask your doctor whether treatment should be stepped up.", vermelho: "Far from target. Book an appointment to review treatment: there are several ways to lower LDL.", cinza: "Enter the LDL from your latest blood test." },
      ldlVelho: "This value is more than a year old. Ask your doctor for a new test.",
      paP: { verde: "On target. Keep measuring, especially in the week before your appointment.", amarelo: "Slightly above target. Cut down on salt, move more and show the readings to your doctor.", vermelho: "High for home readings. Talk to your doctor soon and take your records.", cinza: "Measure your blood pressure at home and record it in the diary." },
      paBaixa: "Low reading (below 90/60). If you feel dizzy, faint or weak, talk to your doctor. Do not stop medicines on your own.",
      paVelho: "The latest reading is more than 3 months old. Measure again.", paMedia: (n) => `7-day average, ${n === 1 ? "1 reading" : n + " readings"}`, paUma: "latest reading",
      tabacoQ: "Do you smoke?", tabacoO: { nunca: "Never smoked", ex: "I have quit", vapor: "Only e-cigarettes or heated tobacco", fumo: "I smoke" },
      tabacoP: { nunca: "Well done. Avoid other people's smoke too.", ex: "Congratulations. It was one of the most important steps for your heart.", vapor: "Not harmless for the heart. The final goal is to give up all nicotine.", fumo: "Quitting smoking is the step with the biggest impact. Ask your GP for help to stop smoking.", cinza: "Choose the option that applies to you." },
      ativQ: "Minutes of moderate activity in the last 7 days", ativAjuda: "Moderate: brisk walking, cycling, dancing. You can talk but not sing. If it was vigorous, count it double.",
      ativMeta: "150 minutes or more a week", min: "min a week",
      ativP: { verde: "On target. Add strength training 2 days a week.", amarelo: "Any amount counts. Try adding 10 more minutes a day, little by little.", vermelho: "Start slowly, with 5 to 10 minutes a day. If you recently had a heart attack, stent or bypass, talk to your doctor first and ask for cardiac rehabilitation.", cinza: "Add up the minutes from the last week." },
      tomaQ: "Did you miss any doses in the last 7 days?", tomaO: { 0: "None", 1: "One", 2: "Two or more", na: "I take no medicines" },
      tomaP: { 0: "Well done. Regular use is what makes treatment work.", 1: "It happens. A weekly pill box and a phone reminder can help.", 2: "Talk to your doctor or pharmacist about what is making it hard. Never stop antiplatelets after a stent without talking to your cardiologist.", na: "No medicines to record.", cinza: "Answer honestly: only you can see the answer." },
      tomaMeta: "no missed doses", atualize: "More than 2 weeks have passed. Please update this answer.",
      coresT: "How the colours are chosen",
      coresL: ["Green: on the target recommended by European (ESC) and World Health Organization guidelines, for the risk level you chose in “Results”.",
        "LDL cholesterol: amber if above your target but still below the target of the next risk level (190 mg/dL for low risk); red from there.",
        "Home blood pressure: green below 130/80, amber up to 134/84, red from 135/85. Readings below 90/60 are shown in amber.",
        "Activity: green from 150 minutes a week, amber from 1 to 149, red if zero.",
        "Medicines: green with no missed doses, amber with one, red with two or more.",
        "The split between amber and red is the app's own rule to help you get organised. It is not a diagnosis or a prediction of your risk."],
      irAnalises: "See all test results",
      perfT: "My targets are for", perfEsc: "Choose…", perfN: "Until you choose, the colours use the targets for very high risk, which apply to people who have had a heart attack, stent or bypass.", porConf: "to be confirmed", proxima: (d) => `next: ${d}`,
      eseT: "What if I…?", eseJ: "What if I", eseI: "Choose a change and see what happened to people who made it, in published studies.",
      eseEscolha: "Choose a change", eseAviso: "These numbers are averages from groups of people. They are not your personal risk, do not guarantee a result and cannot be added together. Your doctor can explain what they mean for you.",
      eseSim: (n) => `${n} still happened`, eseNao: (n) => `${n} fewer`, eseAlt: (n) => `Out of every 100, ${n} fewer`,
      ensaio: "Clinical trial", meta1: "Several clinical trials", obs: "Observational studies", obsN: "Observational studies show a strong link but do not prove the cause on their own.", quem: "Who took part", fontes: "Sources",
      medT: "My medicines", medI: "Enter your medicines exactly as prescribed. The app does not check doses or interactions: if in doubt, ask your doctor or pharmacist.",
      medVazio: "No medicines in the list yet.", medNovo: "Add a medicine", medEditar: "Edit medicine",
      nome: "Name", dose: "Dose", dosePh: "for example, one 80 mg tablet", freq: "How often",
      freqs: { dia: "Every day", sem: "Once a week", s2: "Every 2 weeks", s4: "Every 4 weeks", m6: "Every 6 months", sos: "Only when needed" },
      horas: "Dose times", horaN: (n) => `Dose ${n}`, inicio: "Date of next dose", ate: "Until when (optional)", ateAjuda: "Useful for medicines with an end date set by your doctor, such as the second antiplatelet. Leave blank if it is for life.",
      guardar: "Save", cancelar: "Cancel", editar: "Edit", apagar: "Delete", ateTxt: (d) => `until ${d}`, terminou: (d) => `Ended on ${d}. Check with your doctor.`,
      erroNome: "Enter the name of the medicine.", erroHora: "Enter at least one time.", erroAte: "The end date cannot be before the next dose.",
      lembT: "Calendar reminders", lembI: "The app creates a file for your phone's calendar, with an alert at each dose time. Open the file and choose “Add”.",
      lembNomes: "Show medicine names in the reminders", lembPriv: "If your calendar is linked to Google, Apple or another account, the reminders are also stored by that service. Without names, the reminder only says “Take my medicines”.",
      lembB: "Create reminders", lembOk: "File created. If your calendar does not open by itself, look for “omeucoracao-lembretes” in your downloads.", lembMuda: "If your medicines change, delete the old reminders in your calendar and create new ones. If your calendar cannot open the file, use your phone's alarms.",
      evT: "Take my medicines", evD: "Reminder created in the omeucoração app. Always follow your doctor's prescription.", evMed: "Medicines",
      conT: "Summary for my appointment", conI: "Puts what your doctor needs to know on one page. Show it on your phone, print it or save it as a PDF.",
      perT: "My questions", perPh: "Type a question", perB: "Add", perSug: "Suggestions",
      sug: ["Are my values on target?", "When should I repeat my blood tests?", "How long do I take the second antiplatelet?", "Can I do cardiac rehabilitation?", "What exercise can I do?", "How well is my heart pumping (ejection fraction)?", "Which vaccines should I have?"],
      imprimir: "Print or save as PDF", partilhar: "Share text", copiar: "Copy text", copiado: "Text copied", falhou: "Could not copy", partAviso: "The summary contains health data. Share it only with people you trust.",
      rNome: "Name", rData: "Date", rPerfil: "Profile", rRisco: "Cardiovascular risk", rDiab: "Diabetes", sim: "yes", rAltura: "Height",
      riscos: { mto: "very high", alto: "high", mod: "moderate", baixo: "low" }, rHab: "Habits and adherence", rAn: "Tests and measurements", rPa: "Home blood pressure", rMed: "Medicines", rPer: "Questions for the doctor", rSem: "No entries",
      rMedia7: "Average of the last 7 days", rSemana: (d) => `Week of ${d}`, rRodape: "Values entered by the user in the omeucoração app (educational information, not a medical device).", falhas: "Missed doses in 7 days",
      cartT: "My dashboard", cartS: "Heart traffic light, “What if I…?”, medicines and a summary for your appointment."
    }
  };

  // Resultados confirmados nos resumos da PubMed em dezembro de 2026. n = redução relativa, em cada 100 acontecimentos.
  const ESE = [
    { id: "fumar", n: 33, tipo: "obs", refs: ["tabWu", "tabCrit"], art: "parar-fumar", ic: "🚭",
      pt: ["deixasse de fumar?", "Por cada 100 novos enfartes ou AVC entre pessoas que continuaram a fumar, houve cerca de 67 entre quem deixou: um terço a menos.", "Pessoas com doença do coração ou das artérias, em 68 estudos com mais de 80 000 participantes.", "Também houve menos mortes por doença cardiovascular, e a qualidade de vida não piorou em quem deixou de fumar."],
      en: ["quit smoking?", "For every 100 new heart attacks or strokes among people who kept smoking, there were about 67 among those who quit: one third fewer.", "People with heart or artery disease, in 68 studies with more than 80,000 participants.", "There were also fewer cardiovascular deaths, and quality of life did not get worse in those who quit."] },
    { id: "ldl", n: 22, tipo: "meta1", refs: ["ctt2010"], art: "estatinas", ic: "🩸",
      pt: ["baixasse o LDL em 39 mg/dL?", "Por cada 100 enfartes, AVC ou intervenções às artérias, houve cerca de 78 no grupo que baixou o LDL em 39 mg/dL (1 mmol/L) com estatina: menos 22.", "Cerca de 170 000 pessoas, com e sem doença do coração, em 26 ensaios.", "Quanto mais o LDL desce, maior o benefício: os autores estimam 40 a 50% a menos com descidas de 77 a 116 mg/dL."],
      en: ["lowered my LDL by 39 mg/dL?", "For every 100 heart attacks, strokes or artery procedures, there were about 78 in the group that lowered LDL by 39 mg/dL (1 mmol/L) with a statin: 22 fewer.", "About 170,000 people, with and without heart disease, in 26 trials.", "The more LDL falls, the greater the benefit: the authors estimate 40 to 50% fewer with reductions of 77 to 116 mg/dL."] },
    { id: "tensao", n: 10, tipo: "meta1", refs: ["bplttc21", "esc24hta"], art: "tensao-meta", ic: "🩺",
      pt: ["baixasse a tensão em 5 mmHg?", "Por cada 100 enfartes, AVC ou outros eventos cardiovasculares graves, houve cerca de 90 no grupo que baixou a tensão máxima em 5 mmHg com medicação: menos 10.", "Mais de 344 000 pessoas, com e sem doença cardiovascular, em 48 ensaios.", "O benefício foi proporcional: quanto maior a descida, menos eventos. Ajuste a medicação sempre com o médico."],
      en: ["lowered my blood pressure by 5 mmHg?", "For every 100 heart attacks, strokes or other major cardiovascular events, there were about 90 in the group that lowered systolic pressure by 5 mmHg with medicines: 10 fewer.", "More than 344,000 people, with and without cardiovascular disease, in 48 trials.", "The benefit was proportional: the larger the reduction, the fewer the events. Always adjust medicines with your doctor."] },
    { id: "reab", n: 28, tipo: "meta1", refs: ["dibben", "esc26rc"], art: "reabilitacao", ic: "🚶",
      pt: ["fizesse reabilitação cardíaca?", "Por cada 100 enfartes entre quem não fez reabilitação, houve cerca de 72 entre quem fez, ao fim de 6 a 12 meses: menos 28.", "Quase 27 000 pessoas com doença coronária, em 107 ensaios.", "Evitou-se 1 enfarte por cada 71 pessoas que fizeram o programa. Houve também menos internamentos e melhor qualidade de vida."],
      en: ["did cardiac rehabilitation?", "For every 100 heart attacks among people who did not do rehabilitation, there were about 72 among those who did, after 6 to 12 months: 28 fewer.", "Almost 27,000 people with coronary disease, in 107 trials.", "One heart attack was avoided for every 71 people who did the programme. There were also fewer hospital admissions and better quality of life."] },
    { id: "dieta", n: 26, tipo: "ensaio", refs: ["cordioprev"], art: "mediterranica", ic: "🥗",
      pt: ["seguisse a dieta mediterrânica?", "Por cada 100 enfartes, AVC ou outros eventos no grupo com dieta pobre em gordura, houve cerca de 74 no grupo com dieta mediterrânica, ao longo de 7 anos: menos 26.", "1002 pessoas com doença coronária, em Córdova (Espanha). Só cerca de 17% eram mulheres.", "O benefício foi claro nos homens. Nas mulheres, que eram poucas no estudo, não se viu diferença."],
      en: ["followed the Mediterranean diet?", "For every 100 heart attacks, strokes or other events in the low-fat diet group, there were about 74 in the Mediterranean diet group, over 7 years: 26 fewer.", "1002 people with coronary disease, in Córdoba (Spain). Only about 17% were women.", "The benefit was clear in men. In women, who were few in the study, no difference was seen."] },
    { id: "toma", n: 24, tipo: "ensaio", refs: ["secure"], art: "adesao", ic: "💊",
      pt: ["juntasse a medicação num só comprimido?", "Por cada 100 enfartes, AVC, mortes cardiovasculares ou intervenções urgentes com o tratamento habitual, houve cerca de 76 com um comprimido que juntava três medicamentos: menos 24.", "2499 pessoas com enfarte há menos de 6 meses, em vários países da Europa.", "Em números reais, aconteceu a 9,5 em cada 100 pessoas com o comprimido único e a 12,7 em cada 100 com o tratamento habitual, em 3 anos. Quem tomou o comprimido único foi mais regular nas tomas. Pergunte ao médico se há uma opção para si."],
      en: ["combined my medicines into one pill?", "For every 100 heart attacks, strokes, cardiovascular deaths or urgent procedures with usual treatment, there were about 76 with one pill combining three medicines: 24 fewer.", "2499 people with a heart attack less than 6 months earlier, in several European countries.", "In actual numbers, it happened to 9.5 in every 100 people with the single pill and 12.7 in every 100 with usual treatment, over 3 years. People on the single pill took their medicines more regularly. Ask your doctor whether there is an option for you."] },
    { id: "vacina", n: 41, tipo: "ensaio", refs: ["iami", "esc24ccs"], art: "vacinas", ic: "💉",
      pt: ["tomasse a vacina da gripe?", "Por cada 100 mortes no grupo sem vacina, houve cerca de 59 no grupo vacinado logo depois do enfarte, ao fim de um ano: menos 41.", "2571 pessoas, quase todas com enfarte recente, em 8 países.", "Em números reais, morreram 2,9 em cada 100 vacinados e 4,9 em cada 100 não vacinados. O estudo parou antes do previsto, por causa da pandemia."],
      en: ["had the flu vaccine?", "For every 100 deaths in the group without the vaccine, there were about 59 in the group vaccinated soon after a heart attack, after one year: 41 fewer.", "2571 people, almost all with a recent heart attack, in 8 countries.", "In actual numbers, 2.9 in every 100 vaccinated people died and 4.9 in every 100 unvaccinated. The study stopped early because of the pandemic."] },
    { id: "passos", n: 40, tipo: "obs", refs: ["passos", "whoAf"], art: "passos", ic: "👟",
      pt: ["andasse mais 2000 passos por dia?", "Por cada 100 mortes entre quem dava cerca de 3500 passos por dia, houve cerca de 60 entre quem dava perto de 5800: menos 40.", "Mais de 47 000 adultos, em 15 estudos de vários países.", "Parte da diferença pode existir porque quem está mais doente anda menos. Aumente aos poucos."],
      en: ["walked 2000 more steps a day?", "For every 100 deaths among people taking about 3500 steps a day, there were about 60 among those taking about 5800: 40 fewer.", "More than 47,000 adults, in 15 studies from several countries.", "Part of the difference may exist because people who are more ill walk less. Build up gradually."] }
  ];
  const NOMES_MED = {
    pt: ["Ácido acetilsalicílico", "Clopidogrel", "Ticagrelor", "Prasugrel", "Atorvastatina", "Rosuvastatina", "Ezetimiba", "Ácido bempedoico", "Evolocumab", "Alirocumab", "Inclisiran", "Bisoprolol", "Metoprolol", "Carvedilol", "Nebivolol", "Ramipril", "Perindopril", "Lisinopril", "Valsartan", "Losartan", "Sacubitril/valsartan", "Amlodipina", "Espironolactona", "Eplerenona", "Furosemida", "Dapagliflozina", "Empagliflozina", "Semaglutido", "Metformina", "Colchicina", "Pantoprazol", "Nitroglicerina", "Apixabano", "Rivaroxabano", "Edoxabano", "Dabigatrano", "Varfarina"],
    en: ["Aspirin", "Clopidogrel", "Ticagrelor", "Prasugrel", "Atorvastatin", "Rosuvastatin", "Ezetimibe", "Bempedoic acid", "Evolocumab", "Alirocumab", "Inclisiran", "Bisoprolol", "Metoprolol", "Carvedilol", "Nebivolol", "Ramipril", "Perindopril", "Lisinopril", "Valsartan", "Losartan", "Sacubitril/valsartan", "Amlodipine", "Spironolactone", "Eplerenone", "Furosemide", "Dapagliflozin", "Empagliflozin", "Semaglutide", "Metformin", "Colchicine", "Pantoprazole", "Nitroglycerin", "Apixaban", "Rivaroxaban", "Edoxaban", "Dabigatran", "Warfarin"]
  };
  const RRULE = { dia: "FREQ=DAILY", sem: "FREQ=WEEKLY", s2: "FREQ=WEEKLY;INTERVAL=2", s4: "FREQ=WEEKLY;INTERVAL=4", m6: "FREQ=MONTHLY;INTERVAL=6" };
  const HASH = { semaforo: "#painel", ese: "#e-se", meds: "#medicacao", consulta: "#consulta" };
  const ORD = ["nunca", "ex", "vapor", "fumo", "0", "1", "2", "na"];

  // ---------- Estado ----------
  const lista = (k) => { const v = lerJson(k, []); return Array.isArray(v) ? v : []; };
  let hab = lerJson("habitos", {}), meds = lista("meds"), perguntas = lista("perguntas");
  let sub = "semaforo", eseSel = "fumar", editar = null, comNomes = false;
  const t = () => T[c.idioma()];
  const gravar = () => { guardar("habitos", JSON.stringify(hab)); guardar("meds", JSON.stringify(meds)); guardar("perguntas", JSON.stringify(perguntas)); };
  const diasDesde = (d) => Math.round((Date.parse(hoje() + "T12:00:00") - Date.parse(d + "T12:00:00")) / 864e5);
  const ultimo = (id) => (c.valores()[id] || []).slice().sort((a, b) => b.d.localeCompare(a.d))[0];

  // ---------- Semáforo ----------
  function pontos() {
    const x = t(), s = c.defs(), r = [];
    const L = { mto: [55, 70], alto: [70, 100], mod: [100, 116], baixo: [116, 190] }[s.risco] || [55, 70];
    const l = ultimo("ldl"), pLdl = { id: "ldl", meta: `< ${L[0]} mg/dL`, ir: "ldl", art: "ldl-meta", cor: "cinza", passo: x.ldlP.cinza };
    if (l) {
      const velho = diasDesde(l.d) > 365, cor = l.v < L[0] ? "verde" : l.v < L[1] ? "amarelo" : "vermelho";
      Object.assign(pLdl, { cor: velho && cor === "verde" ? "amarelo" : cor, valor: `${num(l.v)} mg/dL`, quando: dataTxt(l.d), passo: velho ? x.ldlVelho : x.ldlP[cor] });
    }
    r.push(pLdl);

    const regs = c.regsPa(), u1 = regs[0];
    const pPa = { id: "pa", meta: "< 130/80 mmHg", ir: "pa", art: "tensao-meta", cor: "cinza", passo: x.paP.cinza };
    if (u1) {
      const l7 = dLocal(Date.now() - 6 * 864e5), r7 = regs.filter((q) => q.d >= l7), usa = r7.length ? r7 : [u1];
      const m = { s: c.media(usa.map((q) => q.s)), di: c.media(usa.map((q) => q.di)) };
      const velho = diasDesde(u1.d) > 90;
      const crise = !velho && ((u1.s != null && u1.s >= 180) || (u1.di != null && u1.di >= 120));
      const baixa = (m.s != null && m.s < 90) || (m.di != null && m.di < 60);
      const av = c.avaliarPa(m.s, m.di);
      let cor = crise || av === "alta" ? "vermelho" : av === "fora" || baixa ? "amarelo" : "verde";
      let passo = crise ? c.u().paCrise : av === "alta" ? x.paP.vermelho : av === "fora" ? x.paP.amarelo : baixa ? x.paBaixa : x.paP.verde;
      if (velho) { if (cor === "verde") cor = "amarelo"; passo = x.paVelho; }
      const v = crise ? u1 : m;
      Object.assign(pPa, { cor, crise, passo, valor: `${v.s == null ? "–" : v.s}/${v.di == null ? "–" : v.di} mmHg`, quando: !crise && r7.length ? x.paMedia(r7.length) : `${x.paUma}, ${dataTxt(u1.d)}` });
    }
    r.push(pPa);

    const tb = hab.tabaco;
    r.push({ id: "tabaco", cor: !tb ? "cinza" : tb === "fumo" ? "vermelho" : tb === "vapor" ? "amarelo" : "verde", valor: tb ? x.tabacoO[tb] : "", passo: x.tabacoP[tb || "cinza"], art: tb === "fumo" ? "como-parar" : tb === "vapor" ? "cigarro-eletronico" : "parar-fumar" });

    const at = hab.ativ, atV = at && diasDesde(at.d) > 14;
    const corA = !at || atV ? "cinza" : at.min >= 150 ? "verde" : at.min > 0 ? "amarelo" : "vermelho";
    r.push({ id: "ativ", cor: corA, meta: x.ativMeta, valor: at ? `${at.min} ${x.min}` : "", quando: at ? dataTxt(at.d) : "", passo: atV ? x.atualize : x.ativP[corA], art: "quanto-exercicio" });

    const to = hab.toma, toV = to && to.v !== "na" && diasDesde(to.d) > 14;
    const corT = !to || toV ? "cinza" : to.v === "na" ? "na" : to.v === "0" ? "verde" : to.v === "1" ? "amarelo" : "vermelho";
    r.push({ id: "toma", cor: corT, meta: to && to.v === "na" ? "" : x.tomaMeta, valor: to ? x.tomaO[to.v] : "", quando: to && to.v !== "na" ? dataTxt(to.d) : "", passo: toV ? x.atualize : x.tomaP[to ? to.v : "cinza"], art: "adesao" });
    return r;
  }
  const SINAL = { verde: '<path d="M7 12.5l3.4 3.4L17 9"/>', amarelo: '<path d="M12 6.5v7M12 17.2v.1"/>', vermelho: '<path d="M9 6.5v7M9 17.2v.1M15 6.5v7M15 17.2v.1"/>', cinza: '<path d="M8 12h8"/>', na: '<path d="M8 12h8"/>' };
  const luz = (cor) => `<span class="luz l-${cor}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${SINAL[cor]}</svg></span>`;
  const opcoes = (nome, ops, sel) => `<div class="opcoes" role="group" aria-label="${esc(nome)}">${Object.keys(ops).sort((a, b) => ORD.indexOf(a) - ORD.indexOf(b)).map((k) => `<button type="button" data-op="${k}" aria-pressed="${sel === k}">${esc(ops[k])}</button>`).join("")}</div>`;

  function htmlPerfil() {
    const x = t(), sx = c.u(), s = c.defs(), op = (v, txt, sel) => `<option value="${v}" ${sel ? "selected" : ""}>${esc(txt)}</option>`;
    return `<section class="cartao perfil-p"><h2 class="tit-sub">${x.perfT}</h2>
      <label class="campo"><span class="rotulo">${sx.risco}</span><select id="pp-risco">${s.okRisco ? "" : op("", x.perfEsc, true)}${["mto", "alto", "mod", "baixo"].map((r) => op(r, sx.riscos[r], s.okRisco && s.risco === r)).join("")}</select></label>
      <label class="campo"><span class="rotulo">${sx.sexo}</span><select id="pp-sexo">${s.okSexo ? "" : op("", x.perfEsc, true)}${op("m", sx.homem, s.okSexo && s.sexo === "m")}${op("f", sx.mulher, s.okSexo && s.sexo === "f")}</select></label>
      ${s.okRisco ? "" : `<p class="nota">${x.perfN}</p>`}<p class="pa-n">${sx.riscoAjuda}</p></section>`;
  }
  function htmlSemaforo() {
    const x = t(), p = pontos();
    const contam = p.filter((q) => q.cor !== "cinza" && q.cor !== "na"), ok = contam.filter((q) => q.cor === "verde").length;
    const foco = p.find((q) => q.crise) || ["vermelho", "amarelo", "cinza"].map((k) => p.find((q) => q.cor === k)).find(Boolean);
    const corpo = (q) => {
      if (q.id === "tabaco") return `<p class="rotulo">${x.tabacoQ}</p>${opcoes(x.tabacoQ, x.tabacoO, hab.tabaco)}`;
      if (q.id === "toma") return `<p class="rotulo">${x.tomaQ}</p>${opcoes(x.tomaQ, x.tomaO, hab.toma && hab.toma.v)}`;
      if (q.id === "ativ") return `<div class="ativ-form"><label><span class="rotulo">${x.ativQ}</span><input type="number" inputmode="numeric" min="0" max="5000" id="ativ-min"></label><button type="button" class="btn pequeno" id="ativ-ok">${x.guardar}</button></div><p class="pa-n">${x.ativAjuda}</p>`;
      return `<button type="button" class="btn sec pequeno" data-registar="${q.ir}">${x.registar}</button>`;
    };
    return `
      <section class="cartao sem-topo">
        <div class="luzes">${p.map((q) => luz(q.cor)).join("")}</div>
        <p class="sem-conta">${contam.length ? x.resumo(ok, contam.length) : x.resumo0}</p>
        <p>${foco ? `<strong>${contam.length ? x.proximo : x.comecar}: ${x[foco.id]}.</strong> ${foco.passo}` : x.tudo}</p>
      </section>
      ${htmlPerfil()}
      <section class="lista">${p.map((q) => `
        <div class="marcador ponto p-${q.cor}" data-ponto="${q.id}">
          <div class="ponto-topo">${luz(q.cor)}<div class="ponto-tit"><p class="m-nome">${x[q.id]}</p>${q.meta ? `<p class="m-meta">${x.meta}: ${q.meta}</p>` : ""}</div><span class="estado e-${q.cor}">${x.cores[q.cor]}</span></div>
          ${q.valor ? `<p class="ponto-val"><strong>${esc(q.valor)}</strong>${q.quando ? ` <span class="pa-n">${q.quando}</span>` : ""}</p>` : ""}
          <p${q.crise ? ' class="pa-crise" role="alert"' : ""}>${q.passo}</p>
          ${corpo(q)}
          <a class="saber" href="#${q.art}" data-ir="${q.art}">${x.saber} ›</a>
        </div>`).join("")}</section>
      <details class="cartao cores-exp"><summary>${x.coresT}</summary><ul>${x.coresL.map((k) => `<li>${k}</li>`).join("")}</ul></details>`;
  }

  // ---------- E se eu…? ----------
  function pontos100(n) {
    let s = "";
    for (let i = 0; i < 100; i++) s += `<circle cx="${10 + (i % 20) * 15}" cy="${10 + Math.floor(i / 20) * 15}" r="5.4" class="${i < 100 - n ? "d-sim" : "d-nao"}"/>`;
    return `<svg class="pontos" viewBox="0 0 305 80" role="img" aria-label="${esc(t().eseAlt(n))}">${s}</svg>`;
  }
  function htmlEse() {
    const x = t(), id = c.idioma(), e = ESE.find((q) => q.id === eseSel) || ESE[0], q = e[id];
    return `
      <section class="cartao"><h2 class="tit-sub">${x.eseT}</h2><p class="ajuda">${x.eseI}</p>
        <div class="ese-grelha" role="group" aria-label="${x.eseEscolha}">${ESE.map((k) => `<button type="button" data-ese="${k.id}" aria-pressed="${k.id === e.id}"><span class="ese-ic" aria-hidden="true">${k.ic}</span><span>…${k[id][0]}</span></button>`).join("")}</div>
      </section>
      <section class="cartao" id="ese-res" aria-live="polite">
        <h3>${x.eseJ} ${q[0]}</h3>
        <p class="ese-n"><strong>−${e.n}%</strong> <span class="selo ev ${e.tipo === "obs" ? "ev-talvez" : "ev-sim"}">${x[e.tipo]}</span></p>
        ${pontos100(e.n)}
        <p class="g-legenda"><span class="d-am sim"></span>${x.eseSim(100 - e.n)} <span class="d-am nao"></span>${x.eseNao(e.n)}</p>
        <p>${q[1]}</p><p>${q[3]}</p>
        <p class="pa-n"><strong>${x.quem}:</strong> ${q[2]}${e.tipo === "obs" ? " " + x.obsN : ""}</p>
        <p class="nota">${x.eseAviso}</p>
        <div class="fontes"><strong>${x.fontes}</strong><ol>${e.refs.map((r) => `<li><a href="${esc(REFS[r].url)}" target="_blank" rel="noopener">${esc(REFS[r].txt)}</a></li>`).join("")}</ol></div>
        <a class="saber" href="#${e.art}" data-ir="${e.art}">${x.saber} ›</a>
      </section>`;
  }

  // ---------- Medicação ----------
  const ativo = (m) => !m.ate || m.ate >= hoje();
  function proxima(m) {
    if (!m.ini || m.ini >= hoje()) return m.ini || hoje();
    const z = new Date(m.ini + "T12:00:00"), passo = { sem: 7, s2: 14, s4: 28 }[m.f], dia = z.getDate();
    while (dLocal(z) < hoje()) {
      if (passo) z.setDate(z.getDate() + passo);
      else { z.setDate(1); z.setMonth(z.getMonth() + 6); z.setDate(Math.min(dia, new Date(z.getFullYear(), z.getMonth() + 1, 0).getDate())); }
    }
    return dLocal(z);
  }
  const quandoMed = (m) => { const x = t(); return [x.freqs[m.f] || "", (m.h || []).join(", "), m.f !== "dia" && m.f !== "sos" && m.ini ? x.proxima(dataTxt(proxima(m))) : "", m.ate && ativo(m) ? x.ateTxt(dataTxt(m.ate)) : ""].filter(Boolean).join(" · "); };
  const ordMeds = () => meds.slice().sort((a, b) => (a.f === "sos") - (b.f === "sos") || ((a.h || [])[0] || "").localeCompare((b.h || [])[0] || ""));
  function htmlMeds() {
    const x = t(), m = meds.find((q) => q.id === editar) || { f: "dia", h: ["08:00"] };
    const temLemb = meds.some((q) => ativo(q) && q.f !== "sos" && (q.h || []).length);
    return `
      <section class="cartao" id="med-cartao"><h2 class="tit-sub">${x.medT}</h2><p class="ajuda">${x.medI}</p>
        ${meds.length ? `<ul class="med-lista">${ordMeds().map((q) => `<li${ativo(q) ? "" : ' class="fim"'}><div><strong>${esc(q.n)}</strong>${q.dose ? ` <span>${esc(q.dose)}</span>` : ""}<p class="pa-n">${ativo(q) ? quandoMed(q) : x.terminou(dataTxt(q.ate))}</p></div><div class="med-ac"><button type="button" class="btn texto mini" data-med-ed="${q.id}" aria-label="${x.editar}: ${esc(q.n)}">${x.editar}</button><button type="button" class="btn texto mini" data-med-ap="${q.id}" aria-label="${x.apagar}: ${esc(q.n)}">${x.apagar}</button></div></li>`).join("")}</ul>` : `<p class="vazio">${x.medVazio}</p>`}
      </section>
      <section class="cartao" id="med-form"><h3>${editar ? x.medEditar : x.medNovo}</h3>
        <label class="campo"><span class="rotulo">${x.nome}</span><input id="med-n" type="text" maxlength="60" list="med-nomes" autocomplete="off" value="${esc(m.n || "")}"></label>
        <datalist id="med-nomes">${NOMES_MED[c.idioma()].map((n) => `<option value="${n}">`).join("")}</datalist>
        <label class="campo"><span class="rotulo">${x.dose}</span><input id="med-dose" type="text" maxlength="60" autocomplete="off" placeholder="${x.dosePh}" value="${esc(m.dose || "")}"></label>
        <label class="campo"><span class="rotulo">${x.freq}</span><select id="med-f">${Object.keys(x.freqs).map((k) => `<option value="${k}" ${m.f === k ? "selected" : ""}>${x.freqs[k]}</option>`).join("")}</select></label>
        <div class="campo" id="med-horas" ${m.f === "sos" ? "hidden" : ""}><span class="rotulo">${x.horas}</span><div class="horas">${[0, 1, 2, 3].map((i) => `<label><span>${x.horaN(i + 1)}</span><input type="time" data-hora value="${esc((m.h || [])[i] || "")}"></label>`).join("")}</div></div>
        <label class="campo" id="med-ini-c" ${m.f === "dia" || m.f === "sos" ? "hidden" : ""}><span class="rotulo">${x.inicio}</span><input id="med-ini" type="date" value="${esc(m.ini ? proxima(m) : hoje())}"></label>
        <label class="campo"><span class="rotulo">${x.ate}</span><input id="med-ate" type="date" min="${hoje()}" value="${esc(m.ate || "")}"></label>
        <p class="pa-n">${x.ateAjuda}</p>
        <p class="pa-erro" id="med-erro" role="alert" hidden></p>
        <div class="inst-botoes"><button type="button" class="btn" id="med-ok">${x.guardar}</button>${editar ? `<button type="button" class="btn texto" id="med-cancelar">${x.cancelar}</button>` : ""}</div>
      </section>
      ${temLemb ? `<section class="cartao" id="lemb"><h3>${x.lembT}</h3><p>${x.lembI}</p>
        <label class="check"><input id="lemb-nomes" type="checkbox" ${comNomes ? "checked" : ""}> ${x.lembNomes}</label>
        <p class="nota">${x.lembPriv}</p>
        <button type="button" class="btn" id="lemb-ok">${x.lembB}</button>
        <p class="lemb-aviso" aria-live="polite" id="lemb-aviso"></p>
        <p class="pa-n">${x.lembMuda}</p></section>` : ""}`;
  }
  // Ficheiro de calendário (RFC 5545), com horas locais "flutuantes" para tocar sempre à hora do telemóvel.
  function ics() {
    const x = t(), grupos = {};
    meds.filter((m) => ativo(m) && RRULE[m.f]).forEach((m) => (m.h || []).forEach((h) => {
      const k = [h, m.f, m.f === "dia" ? hoje() : proxima(m), m.ate || ""].join("|");
      (grupos[k] = grupos[k] || []).push(m);
    }));
    const txt = (s) => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
    const enc = new TextEncoder();
    const dobrar = (l) => { let out = "", n = 0; for (const ch of l) { const b = enc.encode(ch).length; if (n + b > 73) { out += "\r\n "; n = 1; } out += ch; n += b; } return out; };
    const agora = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//omeucoracao//lembretes//PT", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
    Object.keys(grupos).sort().forEach((k, i) => {
      const [h, f, ini, ate] = k.split("|");
      const nomes = grupos[k].map((m) => m.n + (m.dose ? ` (${m.dose})` : "")).join(", ");
      L.push("BEGIN:VEVENT", `UID:${agora}-${i}@omeucoracao`, `DTSTAMP:${agora}`, `DTSTART:${ini.replace(/-/g, "")}T${h.replace(":", "")}00`, "DURATION:PT10M",
        `RRULE:${RRULE[f]}${ate ? `;UNTIL=${ate.replace(/-/g, "")}T235959` : ""}`,
        `SUMMARY:${txt(comNomes ? `${x.evMed}: ${nomes}` : x.evT)}`, `DESCRIPTION:${txt(x.evD)}`, "TRANSP:TRANSPARENT", "CLASS:PRIVATE",
        "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:PT0M", `DESCRIPTION:${txt(x.evT)}`, "END:VALARM", "END:VEVENT");
    });
    L.push("END:VCALENDAR");
    return L.map(dobrar).join("\r\n") + "\r\n";
  }
  function descarregar() {
    const a = document.createElement("a"), ios = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const url = ios ? "data:text/calendar;charset=utf-8," + encodeURIComponent(ics()) : URL.createObjectURL(new Blob([ics()], { type: "text/calendar;charset=utf-8" }));
    a.href = url; a.download = "omeucoracao-lembretes.ics"; document.body.appendChild(a); a.click(); a.remove();
    if (!ios) setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  // ---------- Resumo para a consulta ----------
  function dadosResumo() {
    const x = t(), sx = c.u(), id = c.idioma(), s = c.defs(), v = c.valores(), p = pontos();
    const val = (k) => { const q = p.find((z) => z.id === k); return q.valor ? q.valor + (q.quando ? ` (${q.quando})` : "") : x.rSem; };
    const regs = c.regsPa(), l7 = dLocal(Date.now() - 6 * 864e5), r7 = regs.filter((r) => r.d >= l7), pa = [], sem = {};
    const mS = (g) => c.media(g.map((r) => r.s)), mD = (g) => c.media(g.map((r) => r.di));
    const mm = (g) => `${mS(g) == null ? "–" : mS(g)}/${mD(g) == null ? "–" : mD(g)} mmHg (${sx.paMedicoes(g.length)})`;
    const cl = (g) => (c.avaliarPa(mS(g), mD(g)) === "ok" ? "ok" : "fora");
    if (r7.length) pa.push([x.rMedia7, mm(r7), `${x.meta}: < 130/80`, cl(r7)]);
    regs.forEach((r) => ((sem[c.segundaFeira(r.d)] = sem[c.segundaFeira(r.d)] || []).push(r)));
    Object.keys(sem).sort().reverse().slice(0, 6).forEach((k) => pa.push([x.rSemana(dataTxt(k)), mm(sem[k]), "", cl(sem[k])]));
    return [
      [x.rPerfil, [[x.rRisco, s.okRisco ? x.riscos[s.risco] : x.porConf], [sx.sexo, !s.okSexo ? x.porConf : s.sexo === "f" ? sx.mulher : sx.homem]].concat(s.diabetes ? [[x.rDiab, x.sim]] : [], s.altura ? [[x.rAltura, s.altura + " cm"]] : [])],
      [x.rPer, perguntas.map((q, i) => [`${i + 1}. ${q}`, ""])],
      [x.rMed, ordMeds().filter(ativo).map((m) => [m.n + (m.dose ? ", " + m.dose : ""), quandoMed(m)])],
      [x.rPa, pa],
      [x.rAn, c.MARCADORES.filter((m) => (v[m.id] || []).length).map((m) => { const r = ultimo(m.id), a = c.avaliar(m, r.v); return [m[id], `${num(r.v)} ${m.un} (${dataTxt(r.d)})`, a == null ? "" : `${x.meta}: ${c.textoMeta(m)}`, a == null ? "" : a.ok ? "ok" : "fora"]; })],
      [x.rHab, [[x.tabaco, val("tabaco")], [x.ativ, val("ativ")], [x.falhas, val("toma")]]]
    ];
  }
  function textoResumo() {
    const x = t();
    return `${x.conT} · ${dataTxt(hoje())}\n\n` + dadosResumo().map(([tit, ls]) => `${tit.toUpperCase()}\n` + (ls.length ? ls.map((l) => "- " + l[0] + (l[1] ? ": " + l[1] : "") + (l[2] ? ` · ${l[2]}` : "")).join("\n") : "- " + x.rSem)).join("\n\n") + `\n\n${x.rRodape}`;
  }
  function htmlConsulta() {
    const x = t(), sug = x.sug.filter((s) => !perguntas.includes(s));
    return `
      <section class="cartao nao-imprimir"><h2 class="tit-sub">${x.conT}</h2><p class="ajuda">${x.conI}</p>
        <p class="rotulo">${x.perT}</p>
        ${perguntas.length ? `<ul class="per-lista">${perguntas.map((q, i) => `<li><span>${esc(q)}</span><button type="button" class="btn texto mini" data-per-ap="${i}" aria-label="${x.apagar}: ${esc(q)}">${x.apagar}</button></li>`).join("")}</ul>` : ""}
        <form class="per-form" id="per-form"><input id="per-in" type="text" maxlength="200" autocomplete="off" aria-label="${x.perPh}" placeholder="${x.perPh}"><button class="btn pequeno" type="submit">${x.perB}</button></form>
        ${sug.length ? `<p class="rotulo">${x.perSug}</p><div class="opcoes">${sug.map((s) => `<button type="button" data-sug="${esc(s)}">+ ${esc(s)}</button>`).join("")}</div>` : ""}
      </section>
      <section class="cartao folha" id="folha">
        <div class="folha-topo"><img src="icons/logo-emblema.png" alt="" width="34" height="34"><div><h2>${x.conT}</h2><p class="pa-n">omeucoração · ${x.rData}: ${dataTxt(hoje())}</p></div></div>
        <p class="so-imprimir">${x.rNome}: ______________________________________</p>
        ${dadosResumo().map(([tit, ls]) => `<h3>${tit}</h3>${ls.length ? `<ul>${ls.map((l) => `<li><span>${esc(l[0])}</span>${l[1] ? `<span class="f-val${l[3] ? " f-" + l[3] : ""}">${esc(l[1])}${l[2] ? `<small>${esc(l[2])}</small>` : ""}</span>` : ""}</li>`).join("")}</ul>` : `<p class="pa-n">${x.rSem}</p>`}`).join("")}
        <p class="pa-n">${x.rRodape}</p>
      </section>
      <section class="nao-imprimir folha-ac">
        <button type="button" class="btn" id="con-imp">${x.imprimir}</button>
        ${navigator.share ? `<button type="button" class="btn sec" id="con-part">${x.partilhar}</button>` : ""}
        <button type="button" class="btn sec" id="con-cop">${x.copiar}</button>
        <p class="pa-n">${x.partAviso}</p>
      </section>`;
  }

  // ---------- Desenho e ações ----------
  function html() {
    const x = t();
    const dentro = sub === "ese" ? htmlEse() : !c.consentido() ? c.htmlConsent()
      : (sub === "meds" ? htmlMeds() : sub === "consulta" ? htmlConsulta() : htmlSemaforo())
        + `<div class="acoes-metas nao-imprimir"><button type="button" class="btn texto" data-registar="">${x.irAnalises}</button>${c.htmlApagarTudo()}</div>`;
    return `<section class="abertura nao-imprimir"><h1>${x.titulo}</h1><p>${x.intro}</p></section>
      <div class="sub-nav nao-imprimir" role="group" aria-label="${x.nav}">${Object.keys(x.subs).map((k) => `<button type="button" data-sub="${k}" aria-pressed="${sub === k}">${x.subs[k]}</button>`).join("")}</div>
      ${dentro}`;
  }
  function ligar(raiz) {
    const $ = (id) => document.getElementById(id), x = t(), cada = (s, f) => raiz.querySelectorAll(s).forEach(f);
    const topo = (el) => { if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 70); };
    cada("[data-sub]", (b) => (b.onclick = () => { abrir(b.dataset.sub); history.replaceState(null, "", HASH[sub]); c.desenhar(); topo(document.querySelector(".sub-nav")); }));
    cada("[data-ir]", (a) => (a.onclick = (e) => { e.preventDefault(); c.irPara(a.dataset.ir); }));
    cada("[data-registar]", (b) => (b.onclick = () => c.irMetas(b.dataset.registar)));
    if (sub === "ese") { cada("[data-ese]", (b) => (b.onclick = () => { eseSel = b.dataset.ese; c.desenhar(); topo($("ese-res")); })); return; }
    if (!c.consentido()) { c.ligarConsent(); return; }
    c.ligarApagarTudo();
    const redesenhar = (sel) => { const y = window.scrollY; gravar(); c.desenhar(); window.scrollTo(0, y); const f = sel && document.querySelector(sel); if (f) f.focus({ preventScroll: true }); };
    if (sub === "semaforo") {
      $("pp-risco").onchange = (e) => { if (e.target.value) { c.mudarDefs({ risco: e.target.value, okRisco: true }); redesenhar("#pp-risco"); } };
      $("pp-sexo").onchange = (e) => { if (e.target.value) { c.mudarDefs({ sexo: e.target.value, okSexo: true }); redesenhar("#pp-sexo"); } };
      cada('[data-ponto="tabaco"] [data-op]', (b) => (b.onclick = () => { hab.tabaco = b.dataset.op; redesenhar(`[data-ponto="tabaco"] [data-op="${b.dataset.op}"]`); }));
      cada('[data-ponto="toma"] [data-op]', (b) => (b.onclick = () => { hab.toma = { v: b.dataset.op, d: hoje() }; redesenhar(`[data-ponto="toma"] [data-op="${b.dataset.op}"]`); }));
      $("ativ-ok").onclick = () => { const v = parseInt($("ativ-min").value, 10); if (!isFinite(v) || v < 0 || v > 5000) { $("ativ-min").focus(); return; } hab.ativ = { min: v, d: hoje() }; redesenhar("#ativ-ok"); };
    } else if (sub === "meds") {
      const f = $("med-f");
      f.onchange = () => { $("med-horas").hidden = f.value === "sos"; $("med-ini-c").hidden = f.value === "dia" || f.value === "sos"; };
      const erro = (m, el) => { $("med-erro").textContent = m; $("med-erro").hidden = false; if (el) el.focus(); };
      $("med-ok").onclick = () => {
        const n = $("med-n").value.trim(), ate = $("med-ate").value;
        const h = [...new Set([...raiz.querySelectorAll("[data-hora]")].map((i) => i.value).filter((v) => /^\d{2}:\d{2}$/.test(v)))].sort();
        if (!n) return erro(x.erroNome, $("med-n"));
        if (f.value !== "sos" && !h.length) return erro(x.erroHora, raiz.querySelector("[data-hora]"));
        const ini = f.value === "dia" || f.value === "sos" ? "" : $("med-ini").value || hoje();
        if (ate && ate < (ini || hoje())) return erro(x.erroAte, $("med-ate"));
        const m = { id: editar || "m" + Date.now().toString(36), n, dose: $("med-dose").value.trim(), f: f.value, h: f.value === "sos" ? [] : h, ini, ate };
        meds = editar ? meds.map((q) => (q.id === editar ? m : q)) : meds.concat(m);
        editar = null; gravar(); c.desenhar(); topo($("med-cartao"));
      };
      if ($("med-cancelar")) $("med-cancelar").onclick = () => { editar = null; c.desenhar(); topo($("med-cartao")); };
      cada("[data-med-ed]", (b) => (b.onclick = () => { editar = b.dataset.medEd; c.desenhar(); topo($("med-form")); $("med-n").focus({ preventScroll: true }); }));
      cada("[data-med-ap]", (b) => (b.onclick = () => { meds = meds.filter((q) => q.id !== b.dataset.medAp); if (editar === b.dataset.medAp) editar = null; redesenhar(); }));
      if ($("lemb-ok")) { $("lemb-nomes").onchange = (e) => { comNomes = e.target.checked; }; $("lemb-ok").onclick = () => { descarregar(); $("lemb-aviso").textContent = x.lembOk; }; }
    } else {
      const junta = (q) => { q = q.trim(); if (q && !perguntas.includes(q)) perguntas.push(q); };
      $("per-form").onsubmit = (e) => { e.preventDefault(); junta($("per-in").value); redesenhar("#per-in"); };
      cada("[data-sug]", (b) => (b.onclick = () => { junta(b.dataset.sug); redesenhar(); }));
      cada("[data-per-ap]", (b) => (b.onclick = () => { perguntas.splice(+b.dataset.perAp, 1); redesenhar(); }));
      $("con-imp").onclick = () => window.print();
      if ($("con-part")) $("con-part").onclick = () => navigator.share({ title: x.conT, text: textoResumo() }).catch(() => {});
      $("con-cop").onclick = async (e) => { const b = e.currentTarget; try { await navigator.clipboard.writeText(textoResumo()); b.textContent = x.copiado; } catch (err) { b.textContent = x.falhou; } };
    }
  }
  function abrir(s) { if (HASH[s]) sub = s; editar = null; }
  return {
    html, ligar, abrir,
    daHash: (h) => Object.keys(HASH).find((k) => HASH[k] === h) || null,
    hash: () => HASH[sub],
    apagar: () => { hab = {}; meds = []; perguntas = []; editar = null; comNomes = false; ["habitos", "meds", "perguntas"].forEach((k) => { try { localStorage.removeItem("omc-" + k); } catch (e) { } }); },
    cartao: () => { const x = t(); return `<button type="button" class="cartao-resp cartao-painel" data-abrir-painel><span class="mini-luzes" aria-hidden="true"><i></i><i></i><i></i></span><span class="resp-txt"><strong>${x.cartT}</strong><span>${x.cartS}</span></span><span class="resp-seta" aria-hidden="true">›</span></button>`; }
  };
}
