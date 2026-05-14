const prompts = {
  xray: {
    tag: 'review',
    title: 'CAREER proposal x-ray',
    desc: 'Extracts the core architecture of a CAREER concept and reveals what is missing.',
    text: `You are an experienced NSF CAREER proposal mentor. I am going to paste a rough concept summary. Do not rewrite it yet. First, diagnose it. Create a table with these rows: research vision, central research question, intellectual merit, education plan, integration of research and education, broader impacts, assessment plan, institutional fit, likely reviewer concern, and strongest opportunity. For each row, quote or paraphrase the evidence you see in my draft, then identify what is missing or unclear. End with the three highest-leverage revisions I should make next. Here is the draft:`
  },
  burden: {
    tag: 'review',
    title: 'Reviewer burden audit',
    desc: 'Finds places where the draft makes reviewers work too hard.',
    text: `Act as a skeptical but fair NSF panelist reading quickly. Review the following proposal passage for reviewer burden. Mark: 1) claims that require too much inference, 2) undefined technical terms, 3) unsupported novelty or significance claims, 4) unclear transitions, 5) places where intellectual merit and broader impacts blur, and 6) sentences that sound generic. For each issue, explain why it may slow or weaken review. Then propose a more concrete revision strategy without inventing facts. Passage:`
  },
  triangle: {
    tag: 'revision',
    title: 'So what, why me, why now',
    desc: 'Stress-tests the proposal rationale.',
    text: `I am preparing an NSF CAREER proposal. Evaluate the following three claims: SO WHAT: [paste claim]. WHY ME: [paste claim]. WHY NOW: [paste claim]. For each, rate persuasiveness from 1-5 for an interdisciplinary NSF reviewer, identify the missing evidence or specificity, and suggest a sharper version that remains accurate and appropriately modest. Do not add accomplishments, data, partners, or promises I have not supplied.`
  },
  biStudio: {
    tag: 'broader',
    title: 'AI-era broader impacts studio',
    desc: 'Turns a broad idea into an assessable plan.',
    text: `Help me design a broader impacts activity for an NSF CAREER proposal that responds to an AI-era challenge without becoming generic AI hype. My research area is [field/topic]. My likely audience is [audience]. The AI-era challenge they face is [challenge]. Suggest three activity concepts. For each, include: audience, need, activity, connection to my research, partner or setting, deliverable, assessment mechanism, sustainability plan, and one risk. Make sure the activity is open and broadly available, and do not frame participation in a way that excludes people based on protected characteristics.`
  },
  detox: {
    tag: 'revision',
    title: 'AI text tell detox',
    desc: 'Removes generic or inflated AI-shaped prose.',
    text: `Review the following paragraph for signs of generic AI-assisted prose: inflated adjectives, balanced but empty phrasing, vague stakeholder language, abstract nouns, unsupported transformation claims, repetitive sentence structure, and lack of concrete evidence. Create a two-column table: “pattern” and “revision move.” Then rewrite the paragraph in a clearer, more PI-owned voice. Do not invent facts. Paragraph:`
  },
  disclosure: {
    tag: 'ethics',
    title: 'AI use boundary statement',
    desc: 'Helps draft a responsible internal AI-use note.',
    text: `Help me draft a concise AI-use boundary statement for my NSF CAREER proposal process. The statement should say that AI may be used for brainstorming, outlining, editing, critique, and accessibility of language; that I will not use it to fabricate citations, preliminary data, results, collaborator commitments, institutional resources, or claims; that I will verify all factual content; and that I will follow NSF and University of Mississippi guidance on confidentiality and responsible use. Provide a polished version and a shorter checklist version.`
  },
  redteam: {
    tag: 'review',
    title: 'CAREER red team review',
    desc: 'Generates a tough but useful panel-style critique.',
    text: `Act as a fair but demanding NSF CAREER reviewer. Using only the draft text I provide, identify the five most serious risks to competitiveness. Separate concerns into Intellectual Merit, Broader Impacts, CAREER integration, feasibility, and clarity. For each concern, explain what a reviewer might write, what evidence would reduce the concern, and what revision I should make. Do not praise generally. Be specific and actionable. Draft:`
  },
  integration: {
    tag: 'revision',
    title: 'Integration thesis builder',
    desc: 'Connects research and education into a CAREER identity.',
    text: `Help me develop a one-sentence integration thesis for an NSF CAREER proposal. My research investigates [research focus]. My education plan involves [education/outreach plan]. My long-term professional identity is [identity/trajectory]. Generate 10 possible integration thesis statements. Each should show why the education plan grows from the research rather than being an add-on. Avoid grandiose language and do not mention “transformative” unless clearly justified.`
  },
  aims: {
    tag: 'review',
    title: 'Aim coherence check',
    desc: 'Tests whether aims cohere across five years.',
    text: `Evaluate these proposed CAREER aims for coherence, sequence, and feasibility over five years. For each aim, identify its role in the larger argument, dependencies on other aims, likely reviewer questions, and whether the aim sounds too broad, too incremental, or under-supported. Then suggest a cleaner aim structure without changing the underlying science. Aims:`
  }
};

const promptCards = document.getElementById('promptCards');
const activePrompt = document.getElementById('activePrompt');
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
}

function copyText(text) {
  navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard'));
}

function renderPrompts(filter = 'all') {
  promptCards.innerHTML = '';
  Object.entries(prompts)
    .filter(([, p]) => filter === 'all' || p.tag === filter)
    .forEach(([id, p]) => {
      const card = document.createElement('article');
      card.className = 'prompt-card';
      card.innerHTML = `<div><span class="tag">${p.tag}</span><h3>${p.title}</h3><p>${p.desc}</p><pre>${p.text}</pre></div><div class="row-actions"><button class="small-button" data-use="${id}">Use</button><button class="small-button" data-copy-prompt="${id}">Copy</button></div>`;
      promptCards.appendChild(card);
    });
}

renderPrompts();

document.addEventListener('click', (e) => {
  const target = e.target;
  if (target.matches('[data-prompt-id]')) {
    const id = target.getAttribute('data-prompt-id');
    activePrompt.value = prompts[id].text;
    document.getElementById('prompt-workbench').scrollIntoView({ behavior: 'smooth' });
  }
  if (target.matches('[data-use]')) {
    activePrompt.value = prompts[target.getAttribute('data-use')].text;
    document.getElementById('prompt-workbench').scrollIntoView({ behavior: 'smooth' });
  }
  if (target.matches('[data-copy-prompt]')) {
    copyText(prompts[target.getAttribute('data-copy-prompt')].text);
  }
  if (target.matches('[data-copy]')) {
    copyText(target.getAttribute('data-copy'));
  }
  if (target.matches('.filter')) {
    document.querySelectorAll('.filter').forEach(btn => btn.classList.remove('active'));
    target.classList.add('active');
    renderPrompts(target.getAttribute('data-filter'));
  }
});

document.getElementById('copyActive').addEventListener('click', () => copyText(activePrompt.value));
document.getElementById('clearPrompt').addEventListener('click', () => { activePrompt.value = ''; });

document.getElementById('saveNotes').addEventListener('click', () => {
  localStorage.setItem('careerWorkshopNotes', document.getElementById('reflectionNotes').value);
  showToast('Notes saved in this browser');
});

document.getElementById('downloadNotes').addEventListener('click', () => {
  const notes = document.getElementById('reflectionNotes').value;
  const blob = new Blob([notes], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'nsf-career-ai-workshop-notes.txt';
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('reflectionNotes').value = localStorage.getItem('careerWorkshopNotes') || '';

document.getElementById('buildBI').addEventListener('click', () => {
  const audience = document.getElementById('biAudience').value || '[audience]';
  const challenge = document.getElementById('biChallenge').value || '[AI-era challenge]';
  const activity = document.getElementById('biActivity').value || '[activity]';
  const partner = document.getElementById('biPartner').value || '[partner/setting]';
  const assess = document.getElementById('biAssess').value || '[assessment method]';
  document.getElementById('biOutput').value = `Draft broader impacts plan:\n\nThis CAREER project will extend its research contribution through ${activity} for ${audience}. The activity responds to the AI-era challenge of ${challenge} by helping participants practice evidence-based judgment rather than passive reliance on automated output. In partnership with ${partner}, the PI will develop reusable materials connected to the project’s research questions, facilitate structured engagement, and assess outcomes through ${assess}. This plan is designed to be open, specific, assessable, and sustainable beyond a single outreach event.`;
});

document.getElementById('menuToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});
