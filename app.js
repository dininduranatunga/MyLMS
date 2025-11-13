
const COURSES = [
  { id:'c1', title:'Course 1', tag:'General', mins:12, price:0,
    desc:'First YouTube course provided by user.',
    youtubeId:'', youtubeUrl:'https://www.youtube.com/watch?v=iKakZZTGbEo',
    syllabus:['Intro','Topic A','Topic B','Recap'] },
  { id:'c2', title:'Course 2', tag:'General', mins:15, price:0,
    desc:'Second YouTube course provided by user.',
    youtubeId:'', youtubeUrl:'https://www.youtube.com/watch?v=ImP0RKhdp2Q&t=1s',
    syllabus:['Part 1','Part 2','Part 3'] },
  { id:'c3', title:'Course 3', tag:'General', mins:18, price:0,
    desc:'Third YouTube course provided by user.',
    youtubeId:'', youtubeUrl:'https://www.youtube.com/watch?v=ZUG8FfYV4S8',
    syllabus:['Module 1','Module 2','Module 3'] },
];

function ytIdFromUrl(u=''){
  if(!u) return '';
  const m1 = u.match(/youtu\.be\/([A-Za-z0-9_-]{6,})/);
  const m2 = u.match(/[?&]v=([A-Za-z0-9_-]{6,})/);
  const m3 = u.match(/embed\/([A-Za-z0-9_-]{6,})/);
  return (m1?.[1] || m2?.[1] || m3?.[1] || '').trim();
}
COURSES.forEach(c => { if(!c.youtubeId) c.youtubeId = ytIdFromUrl(c.youtubeUrl||'') });

function getUser(){ try{ return JSON.parse(localStorage.getItem('user')) }catch{return null} }
function requireAuth(){ if(!getUser()) location.href='login.html' }
function enroll(id){ const set = new Set(JSON.parse(localStorage.getItem('enrolled')||'[]')); set.add(id); localStorage.setItem('enrolled', JSON.stringify([...set])) }
function isEnrolled(id){ const arr = JSON.parse(localStorage.getItem('enrolled')||'[]'); return arr.includes(id) }
function progressKey(id){ return 'yt:'+id }
function q(sel){ return document.querySelector(sel) }

function renderNav(active){
  const user = getUser();
  const nav = document.getElementById('app-nav');
  if (!nav) return;
  if (user){
    nav.innerHTML = `
      <a class="brand" href="index.html"><div class="logo">U</div><span>MyLMS</span></a>
      <div class="spacer"></div>
      <a href="index.html" class="${active==='home'?'active':''}">🏠 Home</a>
      <a href="mycourses.html" class="${active==='my'?'active':''}">📚 My Courses</a>
      <a href="account.html" class="${active==='acct'?'active':''}">👤 Account</a>
      <button id="logoutBtn">🚪 Logout</button>
    `;
    document.getElementById('logoutBtn')?.addEventListener('click', () => { localStorage.removeItem('user'); location.href='login.html' });
  } else {
    nav.innerHTML = `
      <a class="brand" href="login.html"><div class="logo">U</div><span>MyLMS</span></a>
      <div class="spacer"></div>
      <a href="login.html">Login</a>
    `;
  }
}
