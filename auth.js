/* ==========================================================================
   Campus Nexus AI — client-side authentication
   Real signup / login / logout / session handling, persisted in the
   browser's localStorage. There is no server here: this is a fully
   front-end demo, so "storage" means this device's browser only.
   Passwords are lightly encoded (not encrypted) — good enough for a demo,
   NOT something to reuse for a real production login system.
   ========================================================================== */

const AUTH_USERS_KEY = 'cnai_users_v1';
const AUTH_SESSION_KEY = 'cnai_session_v1';

function _encode(pw){ try { return btoa(unescape(encodeURIComponent(pw))); } catch(e){ return pw; } }

function getUsers(){
  try { return JSON.parse(localStorage.getItem(AUTH_USERS_KEY)) || []; }
  catch(e){ return []; }
}
function saveUsers(users){
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}

function getSession(){
  try { return JSON.parse(localStorage.getItem(AUTH_SESSION_KEY)); }
  catch(e){ return null; }
}
function setSession(email){
  localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ email, at: Date.now() }));
}
function clearSession(){
  localStorage.removeItem(AUTH_SESSION_KEY);
}

function getCurrentUser(){
  const session = getSession();
  if(!session) return null;
  return getUsers().find(u => u.email === session.email) || null;
}

/* Redirect helpers used at the top of each page */
function requireAuth(){
  if(!getSession() || !getCurrentUser()){
    window.location.href = 'login.html';
  }
}
function redirectIfAuthed(){
  if(getSession() && getCurrentUser()){
    window.location.href = 'dashboard.html';
  }
}

function isValidEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* Returns {ok:true} or {ok:false, message} */
function signupUser({ name, email, password, university }){
  name = (name || '').trim();
  email = (email || '').trim().toLowerCase();
  university = (university || '').trim();

  if(!name || name.length < 2) return { ok:false, message:'Please enter your full name.' };
  if(!isValidEmail(email)) return { ok:false, message:'Please enter a valid email address.' };
  if(!password || password.length < 6) return { ok:false, message:'Password must be at least 6 characters.' };

  const users = getUsers();
  if(users.some(u => u.email === email)){
    return { ok:false, message:'An account with this email already exists. Try logging in instead.' };
  }

  const initials = name.split(/\s+/).map(p => p[0]).slice(0,2).join('').toUpperCase();
  const newUser = {
    name, email, university: university || 'Nexus University',
    password: _encode(password),
    initials,
    createdAt: Date.now(),
    stats: { streak: 1, notes: 0, achievements: 0, progress: 12 },
    skills: ['Python','Problem Solving'],
  };
  users.push(newUser);
  saveUsers(users);
  setSession(email);
  return { ok:true };
}

/* Returns {ok:true} or {ok:false, message} */
function loginUser(email, password){
  email = (email || '').trim().toLowerCase();
  const users = getUsers();
  const user = users.find(u => u.email === email);
  if(!user) return { ok:false, message:'No account found with that email. Try signing up first.' };
  if(user.password !== _encode(password)) return { ok:false, message:'Incorrect password. Please try again.' };
  setSession(email);
  return { ok:true };
}

function logoutUser(){
  clearSession();
  window.location.href = 'index.html';
}

/* Seed a demo account so "everything works" the first time, with no setup. */
function ensureDemoAccount(){
  const users = getUsers();
  if(!users.some(u => u.email === 'demo@campusnexus.ai')){
    users.push({
      name:'Ada Lovelace', email:'demo@campusnexus.ai', university:'Nexus University',
      password:_encode('demo1234'), initials:'AL', createdAt: Date.now(),
      stats:{ streak:27, notes:42, achievements:14, progress:82 },
      skills:['Python','Machine Learning','React','Data Structures','Research Writing','UI/UX Design'],
    });
    saveUsers(users);
  }
}
