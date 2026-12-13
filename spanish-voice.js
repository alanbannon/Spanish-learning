// Shared speech voice preference for the handbook and application.
(function(){
'use strict';
const key='speaking-spanish-voice-v1',available=()=>('speechSynthesis' in window)&&('SpeechSynthesisUtterance' in window);
let preference='';try{preference=localStorage.getItem(key)||'';}catch(e){}
const lang=v=>String(v.lang||'').toLowerCase().replace(/_/g,'-');
const identity=v=>JSON.stringify([v.voiceURI,v.name,v.lang]);
function voices(){if(!available())return [];try{return window.speechSynthesis.getVoices().filter(v=>/^es(?:-|$)/.test(lang(v))).sort((a,b)=>Number(lang(b)==='es-es')-Number(lang(a)==='es-es')||a.name.localeCompare(b.name));}catch(e){return [];}}
function choose(){const list=voices();return list.find(v=>identity(v)===preference)||list.find(v=>lang(v)==='es-es')||list[0]||null;}
window.SpanishVoice={choose};
function init(){
 const select=document.getElementById('spanishVoiceSelect'),preview=document.getElementById('spanishVoicePreview'),status=document.getElementById('spanishVoiceStatus');if(!select||!preview||!status)return;
 function refresh(){
  const list=voices();select.replaceChildren();const auto=document.createElement('option');auto.value='';auto.textContent='Automatic — prefer Spanish from Spain';select.append(auto);
  list.forEach(v=>{const o=document.createElement('option');o.value=identity(v);o.textContent=v.name+' — '+v.lang+(lang(v)==='es-es'?' (Spain)':'');select.append(o);});
  select.value=list.some(v=>identity(v)===preference)?preference:'';
  select.disabled=!available()||!list.length;preview.disabled=!available();
  status.textContent=!available()?'Speech synthesis is unavailable in this browser.':!list.length?'No Spanish voices listed yet. Try refreshing, or add a Spanish voice in your device settings.':preference&&!list.some(v=>identity(v)===preference)?'Your saved voice is unavailable on this device; using the automatic Spanish voice.':list.length+' Spanish voice'+(list.length===1?'':'s')+' available. Speech speed remains 65%.';
 }
 select.addEventListener('change',()=>{preference=select.value;try{localStorage.setItem(key,preference);}catch(e){status.textContent='Voice selected for this page. Browser storage is unavailable.';return;}status.textContent='Voice preference saved for the handbook and learning app.';});
 preview.addEventListener('click',()=>{if(!available())return;try{window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance('Hola, buenos días. Me llamo Ana. ¿Qué tal? Vamos a practicar español juntos.');u.lang='es-ES';u.rate=.65;const v=choose();if(v){u.voice=v;u.lang=v.lang;}status.textContent='Playing '+(v?v.name:'the default Spanish voice')+'…';u.onend=()=>{status.textContent='Preview finished. Choose another voice if you prefer.';};u.onerror=()=>{status.textContent='Preview could not play. Check your device speech settings.';};window.speechSynthesis.speak(u);}catch(e){status.textContent='Preview unavailable.';}});
 if(available()){window.speechSynthesis.addEventListener?.('voiceschanged',refresh);setTimeout(refresh,600);}
 window.addEventListener('storage',e=>{if(e.key===key){preference=e.newValue||'';refresh();}});
 window.addEventListener('pageshow',()=>{try{preference=localStorage.getItem(key)||'';}catch(e){}refresh();});refresh();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();