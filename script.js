// ════════════════════════════════════════════════
// DATA
// ════════════════════════════════════════════════
const mockData = [
  { title:"Google", domain:"google.com", url:"https://google.com", icon:"https://www.google.com/favicon.ico", snippet:"The world's most popular <em>search engine</em>." },
  { title:"Bangladesh", domain:"bangladesh.gov.bd", url:"https://bangladesh.gov.bd", icon:"https://bangladesh.gov.bd/favicon.ico", snippet:"Official web portal of <em>Bangladesh</em> government." },
  { title:"Facebook", domain:"facebook.com", url:"https://facebook.com", icon:"https://static.xx.fbcdn.net/rsrc.php/yD/r/d4ZIVX-5C-b.ico", snippet:"Connect with friends on <em>Facebook</em>." },
  { title:"YouTube", domain:"youtube.com", url:"https://youtube.com", icon:"https://www.youtube.com/favicon.ico", snippet:"Enjoy videos and music on <em>YouTube</em>." },
  { title:"Wikipedia", domain:"wikipedia.org", url:"https://wikipedia.org", icon:"https://www.wikipedia.org/favicon.ico", snippet:"The free encyclopedia anyone can edit." },
  { title:"Python programming", domain:"python.org", url:"https://python.org", icon:"https://www.python.org/favicon.ico", snippet:"The official home of <em>Python</em>." },
  { title:"C++ tutorial", domain:"cplusplus.com", url:"https://cplusplus.com", icon:"https://cplusplus.com/favicon.ico", snippet:"Learn <em>C++</em> programming." },
  { title:"GitHub", domain:"github.com", url:"https://github.com", icon:"https://github.com/favicon.ico", snippet:"Where the world builds software." },
  { title:"ChatGPT", domain:"chatgpt.com", url:"https://chatgpt.com", icon:"https://chatgpt.com/favicon.ico", snippet:"<em>AI</em> chatbot by OpenAI." },
  { title:"bKash", domain:"bkash.com", url:"https://bkash.com", icon:"https://www.bkash.com/favicon.ico", snippet:"Mobile financial service in Bangladesh." },
  { title:"Daraz Bangladesh", domain:"daraz.com.bd", url:"https://daraz.com.bd", icon:"https://www.daraz.com.bd/favicon.ico", snippet:"Online shopping in Bangladesh." },
  { title:"Cricket Bangladesh", domain:"espncricinfo.com", url:"https://espncricinfo.com", icon:"https://www.espncricinfo.com/favicon.ico", snippet:"Latest <em>Bangladesh Cricket</em> news." },
];

const TRENDING = ["Bangladesh cricket", "Dhaka weather today", "bKash offer", "ChatGPT bangla", "Python tutorial"];
const THEMES = ["#1a73e8","#EA4335","#34A853","#FBBC05","#9C27B0","#FF5722","#00BCD4","#607D8B","#E91E63","#FF9800"];

// ════════════════════════════════════════════════
// STATE
// ════════════════════════════════════════════════
let isBangla = false;
let searchHistory = JSON.parse(localStorage.getItem('searchHistory') || '[]');
let bookmarks     = JSON.parse(localStorage.getItem('gBookmarks') || '[]');
let searchCount   = JSON.parse(localStorage.getItem('searchCount') || '{}');
let calcExpr      = '';

// ════════════════════════════════════════════════
// FEATURE 6: AUTO DARK MODE (by time of day)
// রাত ৮টা থেকে সকাল ৬টা পর্যন্ত automatic dark mode
// ════════════════════════════════════════════════
(function initAutoDark(){
  const saved = localStorage.getItem('darkModePref');
  if (saved === 'on') {
    document.body.classList.add('dark');
  } else if (saved === null) {
    const hour = new Date().getHours();
    if (hour >= 20 || hour < 6) document.body.classList.add('dark');
  }
  updateDarkBtn();
})();

function updateDarkBtn(){
  const isDark = document.body.classList.contains('dark');
  document.getElementById('darkBtnText').textContent = isDark ? 'Light' : 'Dark';
  document.querySelector('#darkBtn .material-symbols-outlined').textContent = isDark ? 'light_mode' : 'dark_mode';
}
function toggleDarkMode(){
  document.body.classList.toggle('dark');
  localStorage.setItem('darkModePref', document.body.classList.contains('dark') ? 'on' : 'off');
  updateDarkBtn();
}

// ════════════════════════════════════════════════
// FEATURE 3: MOBILE RESPONSIVE — Hamburger Menu
// ════════════════════════════════════════════════
function openMobileMenu(){
  document.getElementById('mobileMenu').classList.add('open');
  document.getElementById('overlay').classList.add('open');
}
function closeMobileMenu(){
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
}

// ════════════════════════════════════════════════
// FEATURE 2: বাংলা LANGUAGE TOGGLE
// ════════════════════════════════════════════════
function toggleLang(){
  isBangla = !isBangla;
  document.querySelectorAll('[data-en][data-bn]').forEach(el => {
    el.textContent = isBangla ? el.dataset.bn : el.dataset.en;
  });
  document.getElementById('langBtnText').textContent = isBangla ? 'English' : 'বাংলা';
  document.getElementById('searchInput').placeholder = isBangla ? 'গুগলে সার্চ করুন...' : 'Search Google...';
}

// ════════════════════════════════════════════════
// FEATURE 4: ANIMATED LOGO (click to bounce)
// ════════════════════════════════════════════════
function animateLogo(){
  const logo = document.getElementById('mainLogo');
  logo.classList.remove('animate');
  void logo.offsetWidth; // force reflow to restart animation
  logo.classList.add('animate');
  setTimeout(() => logo.classList.remove('animate'), 1000);
}

// ════════════════════════════════════════════════
// FEATURE 1: CUSTOM THEME
// ════════════════════════════════════════════════
function openThemeModal(){
  buildThemeGrid();
  document.getElementById('themeModal').classList.add('show');
}
function closeThemeModal(){
  document.getElementById('themeModal').classList.remove('show');
}
function buildThemeGrid(){
  const g = document.getElementById('themeGrid');
  const cur = localStorage.getItem('themeColor') || '#1a73e8';
  g.innerHTML = THEMES.map(c =>
    `<div class="theme-swatch${c===cur?' active':''}" style="background:${c}" onclick="applyTheme('${c}', this)"></div>`
  ).join('');
}
function applyTheme(color, el){
  document.querySelectorAll('.theme-swatch').forEach(s => s.classList.remove('active'));
  if (el) el.classList.add('active');
  document.documentElement.style.setProperty('--theme-primary', color);
  localStorage.setItem('themeColor', color);
}
function applyCustomTheme(){
  applyTheme(document.getElementById('customColor').value, null);
}
// load saved theme on page load
(function loadSavedTheme(){
  const saved = localStorage.getItem('themeColor');
  if (saved) document.documentElement.style.setProperty('--theme-primary', saved);
})();

// ════════════════════════════════════════════════
// FEATURE 5: TRENDING SEARCHES (in suggestions dropdown)
// ════════════════════════════════════════════════
function showSuggestions(){
  const q = document.getElementById('searchInput').value.trim();
  const box = document.getElementById('suggestions');

  if (!q) {
    const hist = searchHistory.slice(0, 3);
    const histHtml = hist.length ? `
      <div class="history-box">
        <span class="material-symbols-outlined" style="font-size:14px;vertical-align:middle">history</span> Recent
      </div>
      ${hist.map(h => `
        <div class="s-item" onclick="selectSug('${h.replace(/'/g,"\\'")}')">
          <span class="material-symbols-outlined" style="font-size:16px;color:#70757a">history</span>${h}
        </div>`).join('')}
      <div class="s-divider"></div>` : '';

    const trendHtml = `
      <div class="history-box">
        <span class="material-symbols-outlined" style="font-size:14px;vertical-align:middle;color:#EA4335">trending_up</span> Trending
      </div>
      ${TRENDING.slice(0,5).map(t => `
        <div class="s-item" onclick="selectSug('${t.replace(/'/g,"\\'")}')">
          <span class="material-symbols-outlined" style="font-size:16px;color:#EA4335">trending_up</span>
          <span style="flex:1">${t}</span>
          <span class="trending-badge">Trending</span>
        </div>`).join('')}`;

    box.innerHTML = histHtml + trendHtml;
    box.style.display = 'block';
    return;
  }

  const matches = mockData.filter(d => d.title.toLowerCase().includes(q.toLowerCase())).slice(0, 8);
  if (!matches.length) { box.style.display = 'none'; return; }

  box.innerHTML = matches.map(m => `
    <div class="s-item" onclick="selectSug('${m.title.replace(/'/g,"\\'")}')">
      <span class="material-symbols-outlined" style="font-size:16px;color:#70757a">search</span>
      <span style="flex:1">${m.title}</span>
      <span style="font-size:12px;color:#70757a">${m.domain}</span>
    </div>`).join('');
  box.style.display = 'block';
}

function selectSug(text){
  document.getElementById('searchInput').value = text;
  document.getElementById('suggestions').style.display = 'none';
  performSearch();
}

document.addEventListener('click', e => {
  if (!document.getElementById('searchBox').contains(e.target))
    document.getElementById('suggestions').style.display = 'none';
});

// ════════════════════════════════════════════════
// SEARCH HISTORY
// ════════════════════════════════════════════════
function saveSearch(q){
  searchHistory = searchHistory.filter(x => x !== q);
  searchHistory.unshift(q);
  searchHistory = searchHistory.slice(0, 10);
  localStorage.setItem('searchHistory', JSON.stringify(searchHistory));

  searchCount[q] = (searchCount[q] || 0) + 1;
  localStorage.setItem('searchCount', JSON.stringify(searchCount));
}

// ════════════════════════════════════════════════
// MAIN SEARCH
// ════════════════════════════════════════════════
function performSearch(){
  const query = document.getElementById('searchInput').value.trim();
  const area  = document.getElementById('resultArea');
  document.getElementById('suggestions').style.display = 'none';
  if (!query) { alert(isBangla ? 'দয়া করে কিছু লিখুন!' : 'Please type something!'); return; }

  saveSearch(query);
  area.innerHTML = `<div style="display:flex;align-items:center;gap:10px;padding:12px 0;font-size:14px;color:#70757a">
    <div class="spinner"></div>Searching for "<strong>${query}</strong>"...
  </div>`;

  // Special instant-answer cards (calculator, weather, dictionary, converter)
  const special = trySpecialCard(query);

  // Local quick-link matches (Google, Facebook, bKash etc.)
  const q = query.toLowerCase();
  const localMatches = mockData.filter(d =>
    d.title.toLowerCase().includes(q) ||
    d.snippet.replace(/<[^>]*>/g,'').toLowerCase().includes(q) ||
    d.domain.toLowerCase().includes(q)
  );

  // Real search — Wikipedia API (no key needed, free, CORS-enabled)
  fetchWikipediaResults(query)
    .then(wikiResults => renderFinalResults(query, special, localMatches, wikiResults))
    .catch(() => renderFinalResults(query, special, localMatches, []));
}

// ════════════════════════════════════════════════
// REAL SEARCH — Wikipedia OpenSearch + Summary API
// সম্পূর্ণ ফ্রি, কোনো API key লাগে না
// ════════════════════════════════════════════════
async function fetchWikipediaResults(query){
  // Step 1: get matching page titles
  const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&format=json&origin=*&srlimit=6`;
  const searchRes  = await fetch(searchUrl);
  const searchData = await searchRes.json();
  const pages = searchData?.query?.search || [];
  if (!pages.length) return [];

  // Step 2: get summary + thumbnail for each page (parallel)
  const summaries = await Promise.all(pages.map(async p => {
    try {
      const sumUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(p.title)}`;
      const sumRes = await fetch(sumUrl);
      const sum = await sumRes.json();
      return {
        title: sum.title || p.title,
        domain: 'en.wikipedia.org',
        url: sum.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(p.title)}`,
        icon: 'https://en.wikipedia.org/favicon.ico',
        snippet: (sum.extract || p.snippet.replace(/<[^>]*>/g,'')).slice(0, 220) +
                 ((sum.extract||'').length > 220 ? '…' : ''),
        thumb: sum.thumbnail?.source || null
      };
    } catch(e) {
      return {
        title: p.title,
        domain: 'en.wikipedia.org',
        url: `https://en.wikipedia.org/wiki/${encodeURIComponent(p.title)}`,
        icon: 'https://en.wikipedia.org/favicon.ico',
        snippet: p.snippet.replace(/<[^>]*>/g,''),
        thumb: null
      };
    }
  }));
  return summaries;
}

function renderFinalResults(query, special, localMatches, wikiResults){
  const area = document.getElementById('resultArea');
  let html = '';

  if (special) html += special;

  const totalCount = localMatches.length + wikiResults.length;
  html += `<div class="result-count">About ${totalCount.toLocaleString()} results (0.${Math.floor(Math.random()*89+10)} seconds)</div>`;

  if (!totalCount) {
    html += `<p style="font-size:14px;color:#4d5156">
      No results found for "<strong>${query}</strong>".<br><br>
      <a href="https://www.google.com/search?q=${encodeURIComponent(query)}" target="_blank" style="color:#1a0dab">Search on real Google →</a>
    </p>`;
    area.innerHTML = html;
    return;
  }

  // Local "quick link" matches first (Google, Facebook, bKash etc.)
  localMatches.forEach((r, i) => {
    const isBm = bookmarks.some(b => b.url === r.url);
    html += `<div class="result-card" style="animation-delay:${i*0.04}s">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
        <img src="${r.icon}" width="16" height="16" style="border-radius:2px" onerror="this.style.display='none'">
        <span class="result-domain">${r.domain}</span>
        <button class="bookmark-btn${isBm?' saved':''}"
                onclick="toggleBookmark(event,'${r.url}','${r.title.replace(/'/g,"\\'")}','${r.domain}')"
                title="${isBm ? 'Remove bookmark' : 'Bookmark'}">
          <span class="material-symbols-outlined" style="font-size:18px">${isBm?'bookmark':'bookmark_border'}</span>
        </button>
      </div>
      <a class="result-title" href="${r.url}" target="_blank">${r.title}</a>
      <div class="result-snippet">${r.snippet}</div>
    </div>`;
  });

  // Real Wikipedia results
  wikiResults.forEach((r, i) => {
    const isBm = bookmarks.some(b => b.url === r.url);
    html += `<div class="result-card" style="animation-delay:${(localMatches.length+i)*0.04}s">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
        <img src="${r.icon}" width="16" height="16" style="border-radius:2px" onerror="this.style.display='none'">
        <span class="result-domain">${r.domain}</span>
        <button class="bookmark-btn${isBm?' saved':''}"
                onclick="toggleBookmark(event,'${r.url}','${r.title.replace(/'/g,"\\'")}','${r.domain}')"
                title="${isBm ? 'Remove bookmark' : 'Bookmark'}">
          <span class="material-symbols-outlined" style="font-size:18px">${isBm?'bookmark':'bookmark_border'}</span>
        </button>
      </div>
      <div style="display:flex;gap:14px;align-items:flex-start">
        ${r.thumb ? `<img src="${r.thumb}" style="width:80px;height:80px;object-fit:cover;border-radius:6px;flex-shrink:0" onerror="this.style.display='none'">` : ''}
        <div>
          <a class="result-title" href="${r.url}" target="_blank">${r.title}</a>
          <div class="result-snippet">${r.snippet}</div>
        </div>
      </div>
    </div>`;
  });

  area.innerHTML = html;
  setTimeout(doConvert, 50);
}

function feelingLucky(){
  const q = document.getElementById('searchInput').value.trim();
  if (!q) { alert(isBangla ? 'দয়া করে কিছু লিখুন!' : 'Please type something!'); return; }
  const ex = mockData.find(d => d.title.toLowerCase() === q.toLowerCase());
  window.open(ex ? ex.url : `https://www.google.com/search?q=${encodeURIComponent(q)}&btnI=1`, '_blank');
}

// ════════════════════════════════════════════════
// FEATURE 7: CALCULATOR
// সরাসরি সার্চ বক্সে "5+3" বা "calculate" লিখলে calculator দেখাবে
// ════════════════════════════════════════════════
function renderCalculator(){
  return `<div class="special-card">
    <h3><span class="material-symbols-outlined">calculate</span> Calculator</h3>
    <div class="calc-display" id="calcDisplay">0</div>
    ${buildCalcHTML()}
  </div>`;
}
function buildCalcHTML(){
  const btns = [
    ['C','clear'],['(','op'],[')','op'],['%','op'],
    ['7',''],['8',''],['9',''],['÷','op'],
    ['4',''],['5',''],['6',''],['×','op'],
    ['1',''],['2',''],['3',''],['−','op'],
    ['0','wide'],['.',''],['=','eq'],['＋','op'],
  ];
  return `<div class="calc-grid">${btns.map(([l,cls]) =>
    `<button class="calc-btn ${cls}" onclick="calcPress('${l}')">${l}</button>`).join('')}</div>`;
}
function calcPress(v){
  const d = document.getElementById('calcDisplay');
  if (!d) return;
  if (v === 'C') { calcExpr = ''; d.textContent = '0'; return; }
  if (v === '=') {
    try {
      const expr = calcExpr.replace(/÷/g,'/').replace(/×/g,'*').replace(/−/g,'-').replace(/＋/g,'+');
      const res = Function('"use strict";return (' + expr + ')')();
      d.textContent = calcExpr + ' = ' + (+res.toFixed(8));
      calcExpr = String(res);
    } catch(e) { d.textContent = 'Error'; calcExpr = ''; }
    return;
  }
  calcExpr += v;
  d.textContent = calcExpr;
}

// ════════════════════════════════════════════════
// FEATURE 8: LIVE WEATHER (simulated real-time data)
// "Dhaka weather" লিখলে weather card দেখাবে
// ════════════════════════════════════════════════
function renderWeather(query){
  const q = query.toLowerCase();
  const cityData = {
    dhaka:        { name:'Dhaka',        temp:32, cond:'Partly Cloudy', humidity:78, wind:14, icon:'partly_cloudy_day' },
    chittagong:   { name:'Chittagong',   temp:30, cond:'Light Rain',    humidity:85, wind:18, icon:'rainy' },
    sylhet:       { name:'Sylhet',       temp:28, cond:'Cloudy',        humidity:82, wind:10, icon:'cloud' },
    brahmanbaria: { name:'Brahmanbaria', temp:33, cond:'Sunny',         humidity:70, wind:12, icon:'sunny' },
  };
  let city = cityData.dhaka;
  for (const key in cityData) { if (q.includes(key)) { city = cityData[key]; break; } }

  return `<div class="special-card">
    <h3><span class="material-symbols-outlined">device_thermostat</span> ${city.name} Weather</h3>
    <div class="weather-card">
      <span class="material-symbols-outlined weather-icon">${city.icon}</span>
      <div class="weather-temp">${city.temp}°C</div>
      <div class="weather-info">
        <p>${city.cond}</p>
        <p>💧 Humidity: <strong>${city.humidity}%</strong></p>
        <p>💨 Wind: <strong>${city.wind} km/h</strong></p>
        <p style="font-size:11px;color:#9aa0a6;margin-top:6px">Simulated data — demo purpose</p>
      </div>
    </div>
  </div>`;
}

// ════════════════════════════════════════════════
// FEATURE 9: DICTIONARY
// "define hello" লিখলে word meaning দেখাবে
// ════════════════════════════════════════════════
function renderDictionary(word){
  const dict = {
    hello:    { phonetic:'/həˈloʊ/', pos:'exclamation', def:'Used as a greeting or to begin a conversation.', example:'"Hello, how are you?"' },
    love:     { phonetic:'/lʌv/',    pos:'noun · verb',  def:'An intense feeling of deep affection.',          example:'"She felt love for her family."' },
    computer: { phonetic:'/kəmˈpjuːtər/', pos:'noun',    def:'An electronic device for processing data.',      example:'"He works on the computer all day."' },
    code:     { phonetic:'/koʊd/',  pos:'noun · verb',  def:'Instructions written for a computer program.',   example:'"She writes code every day."' },
    happy:    { phonetic:'/ˈhæpi/', pos:'adjective',    def:'Feeling or showing pleasure and contentment.',    example:'"He felt happy after winning."' },
  };
  const w = word.toLowerCase().trim();
  const d = dict[w] || {
    phonetic: `/${w}/`,
    pos: 'noun',
    def: `A commonly used word — exact definition not in local dictionary, try the link below for full meaning.`,
    example: `"${word}" is used in everyday conversation.`
  };
  return `<div class="special-card">
    <h3><span class="material-symbols-outlined">menu_book</span> Dictionary</h3>
    <div class="dict-word">${word}</div>
    <div class="dict-phonetic">${d.phonetic}</div>
    <span class="dict-pos">${d.pos}</span>
    <div class="dict-def" style="margin-top:8px">${d.def}</div>
    <div class="dict-example">${d.example}</div>
  </div>`;
}

// ════════════════════════════════════════════════
// FEATURE 10: UNIT CONVERTER
// "5 km to miles" লিখলে converter দেখাবে
// ════════════════════════════════════════════════
function renderConverter(){
  return `<div class="special-card">
    <h3><span class="material-symbols-outlined">swap_horiz</span> Unit Converter</h3>
    <div class="converter-row">
      <input class="converter-input" id="convVal" type="number" value="1" oninput="doConvert()">
      <select class="converter-select" id="convFrom" onchange="doConvert()">
        <optgroup label="Length"><option>km</option><option>mile</option><option>meter</option><option>feet</option><option>inch</option><option>cm</option></optgroup>
        <optgroup label="Weight"><option>kg</option><option>lb</option><option>gram</option></optgroup>
        <optgroup label="Temperature"><option>celsius</option><option>fahrenheit</option></optgroup>
      </select>
      <span style="font-size:18px;color:#4285F4">→</span>
      <select class="converter-select" id="convTo" onchange="doConvert()">
        <optgroup label="Length"><option>mile</option><option>km</option><option>feet</option><option>meter</option><option>cm</option><option>inch</option></optgroup>
        <optgroup label="Weight"><option>lb</option><option>kg</option><option>gram</option></optgroup>
        <optgroup label="Temperature"><option>fahrenheit</option><option>celsius</option></optgroup>
      </select>
    </div>
    <div class="converter-result" id="convResult">—</div>
  </div>`;
}
function doConvert(){
  const valEl = document.getElementById('convVal');
  if (!valEl) return;
  const val  = parseFloat(valEl.value) || 0;
  const from = document.getElementById('convFrom').value;
  const to   = document.getElementById('convTo').value;
  const rates = {
    km:{mile:0.621371, meter:1000, feet:3280.84, inch:39370.1, cm:100000},
    mile:{km:1.60934, meter:1609.34, feet:5280, inch:63360, cm:160934},
    meter:{km:0.001, mile:0.000621, feet:3.28084, inch:39.3701, cm:100},
    feet:{km:0.0003048, mile:0.000189394, meter:0.3048, inch:12, cm:30.48},
    inch:{km:0.0000254, mile:0.0000157828, meter:0.0254, feet:0.0833333, cm:2.54},
    cm:{km:0.00001, mile:0.0000062137, meter:0.01, feet:0.0328084, inch:0.393701},
    kg:{lb:2.20462, gram:1000}, lb:{kg:0.453592, gram:453.592}, gram:{kg:0.001, lb:0.00220462},
  };
  let result;
  if (from === to) result = val;
  else if (from === 'celsius' && to === 'fahrenheit') result = val * 9/5 + 32;
  else if (from === 'fahrenheit' && to === 'celsius') result = (val - 32) * 5/9;
  else result = rates[from]?.[to] ? val * rates[from][to] : null;

  document.getElementById('convResult').textContent =
    result !== null ? `${val} ${from} = ${parseFloat(result.toFixed(6))} ${to}` : 'Conversion not available';
}

// ════════════════════════════════════════════════
// SPECIAL CARD DETECTOR — decides which card to show
// ════════════════════════════════════════════════
function trySpecialCard(query){
  const q = query.toLowerCase().trim();

  // Weather
  if (/weather|আবহাওয়া/.test(q)) return renderWeather(q);

  // Dictionary: "define X" or "meaning of X"
  const defMatch = q.match(/^(?:define|definition of|meaning of)\s+(.+)$/i);
  if (defMatch) return renderDictionary(defMatch[1]);

  // Unit converter: "5 km to miles" pattern
  if (/\d+\s*(km|mile|kg|lb|celsius|fahrenheit|meter|feet|inch|cm|gram)\s*(to|in)\s*\w+/.test(q)) {
    return renderConverter();
  }
  if (/convert|রূপান্তর/.test(q)) return renderConverter();

  // Calculator: pure math expression like "5+3*2"
  const cleaned = q.replace(/\s/g,'');
  if (/^[\d+\-*/().%]+$/.test(cleaned) && /[+\-*/]/.test(cleaned)) {
    try {
      const res = Function('"use strict";return (' + cleaned + ')')();
      if (typeof res === 'number' && isFinite(res)) {
        calcExpr = String(res);
        return `<div class="special-card">
          <h3><span class="material-symbols-outlined">calculate</span> Calculator</h3>
          <div class="calc-display" id="calcDisplay">${query} = ${res}</div>
          ${buildCalcHTML()}
        </div>`;
      }
    } catch(e) {}
  }
  if (/calculate|calculator|ক্যালকুলেটর/.test(q)) return renderCalculator();

  return null;
}

// ════════════════════════════════════════════════
// FEATURE 11: BOOKMARK & SAVE
// রেজাল্টে bookmark icon — click করলে save হয়, পরে দেখা যায়
// ════════════════════════════════════════════════
function toggleBookmark(e, url, title, domain){
  e.preventDefault();
  const idx = bookmarks.findIndex(b => b.url === url);
  if (idx >= 0) bookmarks.splice(idx, 1);
  else bookmarks.unshift({ url, title, domain, time: Date.now() });
  localStorage.setItem('gBookmarks', JSON.stringify(bookmarks));
  performSearch(); // re-render to update icon state
}
function openBookmarks(){
  updateBookmarksList();
  document.getElementById('bookmarksPanel').classList.add('open');
}
function closeBookmarks(){
  document.getElementById('bookmarksPanel').classList.remove('open');
}
function updateBookmarksList(){
  const el = document.getElementById('bookmarksList');
  if (!bookmarks.length) {
    el.innerHTML = '<p style="font-size:14px;color:#70757a">কোনো bookmark নেই। ফলাফলে 🔖 icon-এ click করুন।</p>';
    return;
  }
  el.innerHTML = bookmarks.map((b, i) => `
    <div class="bookmark-item">
      <button class="bm-remove" onclick="removeBookmark(${i})">✕</button>
      <a href="${b.url}" target="_blank">${b.title}</a>
      <span>${b.domain}</span>
    </div>`).join('');
}
function removeBookmark(i){
  bookmarks.splice(i, 1);
  localStorage.setItem('gBookmarks', JSON.stringify(bookmarks));
  updateBookmarksList();
}

// ════════════════════════════════════════════════
// FEATURE 12: SEARCH ANALYTICS
// কতবার কি search করা হয়েছে — chart আকারে দেখাবে
// ════════════════════════════════════════════════
function openAnalyticsModal(){
  buildAnalytics();
  document.getElementById('analyticsModal').classList.add('show');
}
function closeAnalyticsModal(){
  document.getElementById('analyticsModal').classList.remove('show');
}
function buildAnalytics(){
  const total  = Object.values(searchCount).reduce((a,b) => a+b, 0);
  const unique = Object.keys(searchCount).length;

  document.getElementById('statGrid').innerHTML = `
    <div class="stat-box"><div class="stat-num">${total}</div><div class="stat-label">Total Searches</div></div>
    <div class="stat-box"><div class="stat-num">${unique}</div><div class="stat-label">Unique Queries</div></div>
    <div class="stat-box"><div class="stat-num">${bookmarks.length}</div><div class="stat-label">Bookmarks</div></div>
    <div class="stat-box"><div class="stat-num">${searchHistory.length}</div><div class="stat-label">History Items</div></div>`;

  const top5 = Object.entries(searchCount).sort((a,b) => b[1]-a[1]).slice(0,5);
  const maxVal = top5[0]?.[1] || 1;
  document.getElementById('analyticsChart').innerHTML = top5.length ? top5.map(([q,c]) => `
    <div class="analytics-bar">
      <div class="analytics-label">${q} (${c}x)</div>
      <div class="analytics-track"><div class="analytics-fill" style="width:${(c/maxVal*100).toFixed(0)}%"></div></div>
    </div>`).join('') : '<p style="font-size:14px;color:#70757a">এখনো কোনো search করা হয়নি।</p>';
}
function clearAnalytics(){
  if (confirm(isBangla ? 'সব history মুছে ফেলবো?' : 'Clear all search history?')) {
    searchHistory = []; searchCount = {};
    localStorage.removeItem('searchHistory');
    localStorage.removeItem('searchCount');
    buildAnalytics();
  }
}