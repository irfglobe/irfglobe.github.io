(function(){
if(window.__mirraPresence)return;window.__mirraPresence=true;
var css=document.createElement('style');
css.textContent='#mirraBtn{position:fixed;right:14px;bottom:14px;z-index:9999;background:#ffd166;color:#111;border:0;border-radius:999px;padding:12px 16px;font-weight:800;box-shadow:0 4px 18px #0008;font-family:system-ui}'
+'#mirraPanel{position:fixed;right:14px;bottom:68px;z-index:9999;width:min(92vw,340px);background:#151c33;color:#eef2ff;border:1px solid #2a355c;border-radius:16px;padding:14px;display:none;font-family:system-ui;line-height:1.5}'
+'#mirraPanel button,#mirraPanel a{display:block;width:100%;box-sizing:border-box;margin:7px 0;padding:10px;border-radius:10px;border:1px solid #2a355c;background:#0b1020;color:#8ecae6;font-weight:700;text-align:left;text-decoration:none}'
+'#mirraMsg{font-size:.95em;opacity:.95}';
document.head.appendChild(css);
var btn=document.createElement('button');btn.id='mirraBtn';btn.textContent='🕯️ Mirra';
var panel=document.createElement('div');panel.id='mirraPanel';
panel.innerHTML='<b style="color:#ffd166">Mirra guards. Minto calculates. Nuru decides.</b>'
+'<p id="mirraMsg">I am here, calm. I suggest, you decide. No tracking, no data leaves your phone.</p>'
+'<button id="mRead">🔊 Read Page Aloud</button>'
+'<button id="mBig">A+ Make Text Bigger</button>'
+'<button id="mCheck">✓ Check This Page</button>'
+'<a href="index.html">🏠 IRF Globe Home</a>'
+'<a href="arrival-guard.html">🛡️ Arrival Guard</a>'
+'<a href="partner.html">🤝 Partner With Us</a>'
+'<a href="mirra.html">🕯️ Mirra Live</a>';
document.body.appendChild(panel);document.body.appendChild(btn);
btn.onclick=function(){panel.style.display=panel.style.display==='block'?'none':'block'};
function say(t){document.getElementById('mirraMsg').textContent=t}
document.getElementById('mRead').onclick=function(){
 var t=(document.querySelector('main')||document.body).innerText.slice(0,1800);
 speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(t));say('Reading aloud. Tap again in browser to stop, or close panel.')};
var big=false;
document.getElementById('mBig').onclick=function(){big=!big;document.body.style.fontSize=big?'120%':'';say(big?'Text bigger for elders.':'Text normal.')};
document.getElementById('mCheck').onclick=function(){
 var notes=[],links=[].slice.call(document.querySelectorAll('a'));
 if(!document.title)notes.push('Missing page title');
 if(!document.querySelector('h1'))notes.push('Missing main heading');
 if(!links.some(function(a){return /index\.html|Home/i.test(a.href+a.textContent)}))notes.push('No Home link');
 if(!links.some(function(a){return /arrival-guard/.test(a.href)}))notes.push('No Arrival Guard link');
 if(!links.some(function(a){return /partner/.test(a.href)}))notes.push('No Partner link');
 var txt=document.body.innerText;
 if(/partner|sponsor/i.test(txt)&&!/receipt|report|transparent/i.test(txt))notes.push('Partner page: add receipt and public reporting guard');
 if(/arrival|traveller/i.test(txt)&&!/Keeper/i.test(txt))notes.push('Arrival page: add Keeper escort step');
 if(/guaranteed returns|double your money/i.test(txt))notes.push('DANGER: remove false money promise');
 say(notes.length?('Self-correct suggestions, human decides: '+notes.join(' • ')):'This page passes Mirra basic check. Approach perfection, step by step. ✓');
};
})();
