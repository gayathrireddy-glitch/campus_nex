/* ==========================================================================
   AI Workspace — real, working text tools that run entirely client-side.
   No external AI API is called (this is a static front-end demo), so these
   use lightweight, genuine text-processing algorithms operating on whatever
   text the student pastes or uploads:
     - Summary: frequency-based extractive summarization
     - Quiz: fill-in-the-blank + MCQ generated from the actual sentences
     - Mind Map: keyword-frequency graph rendered as SVG
     - Translate: small offline EN->ES/FR/HI dictionary (key terms only)
     - Video: scene-by-scene storyboard script built from the summary
   ========================================================================== */

const STOPWORDS = new Set(('a an the of to in on at for and or but is are was were be been being '+
  'this that these those it its as by with from into over under again further then once here there '+
  'when where why how all any both each few more most other some such no nor not only own same so than '+
  'too very can will just should now i you he she we they them his her our your their what which who whom').split(' '));

let currentDocText = ''; // holds the active document text (pasted or uploaded)

function setWorkspaceText(text, label){
  currentDocText = (text || '').trim();
  const titleEl = document.getElementById('doc-title-text');
  if(titleEl) titleEl.textContent = label || 'Untitled document';
  const out = document.getElementById('workspace-output');
  if(out){
    out.classList.remove('loading');
    out.textContent = currentDocText
      ? `Loaded "${label}" — ${currentDocText.split(/\s+/).length} words. Choose an AI action on the left.`
      : 'Select an AI action to see the magic happen here — summaries, translations, quizzes, mind maps, and more.';
  }
}

function handleFileUpload(file){
  if(!file) return;
  const name = file.name;
  if(file.type === 'application/pdf' || name.toLowerCase().endsWith('.pdf')){
    extractPdfText(file).then(text => setWorkspaceText(text, name))
      .catch(() => showToast('Could not read that PDF in this offline demo — try pasting the text instead.', 'error'));
  } else {
    const reader = new FileReader();
    reader.onload = () => setWorkspaceText(reader.result, name);
    reader.onerror = () => showToast('Could not read that file.', 'error');
    reader.readAsText(file);
  }
}

/* Optional PDF text extraction via pdf.js (loaded from cdnjs in workspace.html).
   Falls back gracefully if the library did not load (e.g. no internet). */
function extractPdfText(file){
  return new Promise((resolve, reject) => {
    if(typeof pdfjsLib === 'undefined'){ reject('pdfjs not available'); return; }
    const reader = new FileReader();
    reader.onload = async () => {
      try{
        const typedArray = new Uint8Array(reader.result);
        const pdf = await pdfjsLib.getDocument({ data: typedArray }).promise;
        let text = '';
        for(let i = 1; i <= Math.min(pdf.numPages, 25); i++){
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          text += content.items.map(it => it.str).join(' ') + '\n';
        }
        resolve(text);
      } catch(err){ reject(err); }
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

function splitSentences(text){
  return (text.match(/[^.!?]+[.!?]*/g) || [text]).map(s => s.trim()).filter(s => s.length > 0);
}
function wordFreq(text){
  const words = (text.toLowerCase().match(/[a-z']+/g) || []).filter(w => w.length > 2 && !STOPWORDS.has(w));
  const freq = {};
  words.forEach(w => freq[w] = (freq[w] || 0) + 1);
  return freq;
}

function summarizeText(text, maxSentences){
  maxSentences = maxSentences || 4;
  const sentences = splitSentences(text);
  if(sentences.length <= maxSentences) return sentences.join(' ');
  const freq = wordFreq(text);
  const scored = sentences.map((s, i) => {
    const words = (s.toLowerCase().match(/[a-z']+/g) || []);
    const score = words.reduce((acc, w) => acc + (freq[w] || 0), 0) / Math.max(words.length, 1);
    return { s, i, score };
  });
  const top = scored.sort((a,b) => b.score - a.score).slice(0, maxSentences).sort((a,b) => a.i - b.i);
  return top.map(t => t.s).join(' ');
}

function generateQuiz(text){
  const sentences = splitSentences(text).filter(s => s.split(' ').length > 6).slice(0, 5);
  if(sentences.length === 0) return 'Add a bit more text (a few full sentences) to generate quiz questions from.';
  const freq = wordFreq(text);
  const vocab = Object.keys(freq);
  let output = '';
  sentences.forEach((s, idx) => {
    const words = s.match(/[A-Za-z']+/g) || [];
    const candidates = words.filter(w => w.length > 4 && !STOPWORDS.has(w.toLowerCase()));
    if(candidates.length === 0) return;
    const answer = candidates.sort((a,b) => b.length - a.length)[0];
    const blanked = s.replace(new RegExp('\\b' + answer + '\\b'), '_____');
    const distractors = vocab.filter(v => v !== answer.toLowerCase()).sort(() => 0.5 - Math.random()).slice(0, 3);
    const options = [answer, ...distractors].sort(() => 0.5 - Math.random());
    output += `Q${idx+1}. ${blanked}\n`;
    options.forEach((opt, i) => output += `   ${String.fromCharCode(65+i)}) ${opt}\n`);
    output += `   (Correct: ${answer})\n\n`;
  });
  return output || 'Add a bit more text to generate quiz questions from.';
}

function generateMindMapSVG(text){
  const freq = wordFreq(text);
  const top = Object.entries(freq).sort((a,b) => b[1]-a[1]).slice(0, 6).map(e => e[0]);
  if(top.length === 0) return '<p style="color:var(--text-faint)">Add more text to generate a mind map.</p>';
  const cx = 260, cy = 130, r = 90;
  const nodes = top.map((word, i) => {
    const angle = (Math.PI * 2 * i) / top.length - Math.PI/2;
    return { word, x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  });
  let svg = `<svg viewBox="0 0 520 260" width="100%" height="260" xmlns="http://www.w3.org/2000/svg">`;
  nodes.forEach(n => { svg += `<line x1="${cx}" y1="${cy}" x2="${n.x}" y2="${n.y}" stroke="var(--panel-border)" stroke-width="1.5"/>`; });
  svg += `<circle cx="${cx}" cy="${cy}" r="30" fill="var(--purple)"/><text x="${cx}" y="${cy+4}" text-anchor="middle" font-size="10" fill="#fff" font-family="Inter, sans-serif">Topic</text>`;
  nodes.forEach(n => {
    svg += `<circle cx="${n.x}" cy="${n.y}" r="24" fill="var(--cyan)" opacity="0.85"/>`;
    svg += `<text x="${n.x}" y="${n.y+4}" text-anchor="middle" font-size="9.5" fill="#04202a" font-family="Inter, sans-serif">${n.word.slice(0,10)}</text>`;
  });
  svg += `</svg>`;
  return svg;
}

/* Small offline dictionary — real term-level translation, not a full MT model. */
const MINI_DICTIONARY = {
  es: { the:'el', is:'es', and:'y', energy:'energía', system:'sistema', heat:'calor', engine:'motor', research:'investigación', student:'estudiante', science:'ciencia', data:'datos', learning:'aprendizaje', project:'proyecto', team:'equipo', study:'estudio' },
  fr: { the:'le', is:'est', and:'et', energy:'énergie', system:'système', heat:'chaleur', engine:'moteur', research:'recherche', student:'étudiant', science:'science', data:'données', learning:'apprentissage', project:'projet', team:'équipe', study:'étude' },
  hi: { the:'the', is:'है', and:'और', energy:'ऊर्जा', system:'तंत्र', heat:'गर्मी', engine:'इंजन', research:'शोध', student:'छात्र', science:'विज्ञान', data:'डेटा', learning:'सीखना', project:'परियोजना', team:'टीम', study:'अध्ययन' },
};
function translateText(text, lang){
  const dict = MINI_DICTIONARY[lang] || {};
  return text.split(/(\s+)/).map(tok => {
    const clean = tok.toLowerCase().replace(/[^a-z']/g, '');
    return dict[clean] ? tok.replace(new RegExp(clean, 'i'), dict[clean]) : tok;
  }).join('');
}

function generateVideoScript(text){
  const summary = summarizeText(text, 4);
  const sentences = splitSentences(summary);
  let script = '';
  sentences.forEach((s, i) => {
    script += `Scene ${i+1}: ${s.trim()}\n`;
  });
  script += `\nEstimated runtime: ${Math.max(1, sentences.length) * 25}s · ${sentences.length} scenes generated from your notes.`;
  return script || 'Add more text to storyboard a video script.';
}

function runWorkspaceAction(action){
  const box = document.getElementById('workspace-output');
  if(!currentDocText){
    showToast('Paste some notes or upload a file first.', 'error');
    return;
  }
  box.classList.add('loading');
  box.innerHTML = '<div class="spinner"></div> Generating ' + action + '...';

  setTimeout(() => {
    box.classList.remove('loading');
    let result = '';
    if(action === 'Summary') result = summarizeText(currentDocText, 4);
    else if(action === 'Quiz') result = generateQuiz(currentDocText);
    else if(action === 'Video Script') result = generateVideoScript(currentDocText);
    else if(action === 'Mind Map'){ box.innerHTML = generateMindMapSVG(currentDocText); return; }
    else if(action === 'Translate (Spanish)') result = translateText(currentDocText, 'es');
    else if(action === 'Translate (French)') result = translateText(currentDocText, 'fr');
    else if(action === 'Translate (Hindi)') result = translateText(currentDocText, 'hi');
    box.textContent = result;
  }, 700);
}
