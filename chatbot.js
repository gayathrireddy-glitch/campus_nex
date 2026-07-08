/* ==========================================================================
   AI Mentor chatbot — a real, working, rule-based conversational assistant.
   It runs entirely in the browser (keyword + intent matching), so it
   responds instantly with no server or API key required. It is not a
   connection to a large language model; treat it as a smart offline
   study companion rather than a general-purpose chatbot.
   ========================================================================== */

const CHAT_INTENTS = [
  { keys:['hi','hello','hey','yo'], reply: () => `Hey${_chatUserName()}! I'm your AI Mentor. Ask me about your notes, deadlines, courses, or career path.` },
  { keys:['streak','progress','how am i doing'], reply: () => {
      const u = getCurrentUser();
      const streak = u ? u.stats.streak : 12;
      const progress = u ? u.stats.progress : 60;
      return `You're on a ${streak}-day learning streak and ${progress}% through your current course goal. Keep it up!`;
    }},
  { keys:['quiz','flashcard','mcq','test me'], reply: () => `Head to the AI Workspace and paste your notes in — I'll generate a quiz with fill-in-the-blank and multiple-choice questions straight from your own material.` },
  { keys:['summar'], reply: () => `I can summarize any text — open AI Workspace, paste your notes or upload a .txt/.pdf file, and hit "Generate Summary".` },
  { keys:['translate','language'], reply: () => `The Notes Translator in AI Workspace supports a small offline dictionary for Spanish, French and Hindi right now — great for key terms, though full sentence translation needs an online model.` },
  { keys:['mind map','mindmap','visual'], reply: () => `Try the Mind Map tool in AI Workspace — it pulls out the key concepts from your notes and lays them out as a connected diagram.` },
  { keys:['plan','schedule','study plan'], reply: () => `Tell me your exam date and I'll suggest a simple day-by-day split — for now, try blocking your hardest subject in the morning and reviewing flashcards before bed.` },
  { keys:['team','teammate','group','hackathon'], reply: () => `Check the Project Marketplace and Communities tabs — you can browse open projects and hackathons that match your skills, or post your own.` },
  { keys:['resume','cv','job','career','internship'], reply: () => `A strong resume leads with impact, not duties — try starting each bullet with a verb and a number (e.g. "Improved load time by 30%"). Want me to look at a specific section?` },
  { keys:['research','paper','gap'], reply: () => `Head to the Research Hub — it lists papers matched to your interests along with a simple knowledge graph of related topics.` },
  { keys:['thank','thanks'], reply: () => `Anytime! I'm here whenever you need a nudge.` },
  { keys:['bye','goodbye'], reply: () => `Good luck with your studies — come back anytime!` },
];

const CHAT_FALLBACKS = [
  "That's a good question — try rephrasing it around a course, deadline, or skill, and I'll do my best to help.",
  "I'm not fully sure about that one, but I'd suggest checking the Research Hub or asking in Communities.",
  "Tell me more — are you asking about a specific course, project, or your career path?",
  "Here's a general tip: breaking big tasks into 25-minute focused sessions (the Pomodoro method) tends to help a lot.",
];

function _chatUserName(){
  const u = getCurrentUser();
  return u ? ' ' + u.name.split(' ')[0] : '';
}

function getBotReply(text){
  const lower = text.toLowerCase();
  for(const intent of CHAT_INTENTS){
    if(intent.keys.some(k => lower.includes(k))) return intent.reply();
  }
  return CHAT_FALLBACKS[Math.floor(Math.random() * CHAT_FALLBACKS.length)];
}

function wireChat(inputId, formId, messagesId){
  const form = document.getElementById(formId);
  const input = document.getElementById(inputId);
  const messages = document.getElementById(messagesId);
  if(!form || !input || !messages) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if(!text) return;
    const userBubble = document.createElement('div');
    userBubble.className = 'chat-bubble user';
    userBubble.textContent = text;
    messages.appendChild(userBubble);
    input.value = '';
    messages.scrollTop = messages.scrollHeight;

    const typing = document.createElement('div');
    typing.className = 'chat-bubble ai typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;

    setTimeout(() => {
      typing.remove();
      const reply = getBotReply(text);
      const aiBubble = document.createElement('div');
      aiBubble.className = 'chat-bubble ai';
      aiBubble.textContent = reply;
      messages.appendChild(aiBubble);
      messages.scrollTop = messages.scrollHeight;
    }, 650 + Math.random() * 500);
  });
}
