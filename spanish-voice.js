// Shared narration and two-speaker Spanish dialogues.
(function(){
'use strict';
const keys={main:'speaking-spanish-voice-v1',A:'speaking-spanish-voice-A',B:'speaking-spanish-voice-B'};
const available=()=>('speechSynthesis' in window)&&('SpeechSynthesisUtterance' in window);
const preference={main:'',A:'',B:''};
function load(){try{Object.keys(keys).forEach(k=>preference[k]=localStorage.getItem(keys[k])||'');}catch(e){}}
load();
const lang=v=>String(v.lang||'').toLowerCase().replace(/_/g,'-');
const identity=v=>JSON.stringify([v.voiceURI,v.name,v.lang]);
function voices(){if(!available())return [];try{return window.speechSynthesis.getVoices().filter(v=>/^es(?:-|$)/.test(lang(v))).sort((a,b)=>Number(lang(b)==='es-es')-Number(lang(a)==='es-es')||a.name.localeCompare(b.name));}catch(e){return [];}}
function choose(role='main'){
 const list=voices(),match=k=>list.find(v=>identity(v)===preference[k]);
 const narrator=match('main')||list[0]||null;
 if(role==='A')return match('A')||narrator;
 if(role==='B'){const first=match('A')||narrator;return match('B')||list.find(v=>!first||identity(v)!==identity(first))||first;}
 return narrator;
}
function utterance(text,role){const u=new SpeechSynthesisUtterance(text);u.lang='es-ES';u.rate=.65;const v=choose(role);if(v){u.voice=v;u.lang=v.lang;}return u;}
function dialogue(lines,status){
 if(!available()){if(status)status.textContent='Speech synthesis is unavailable in this browser.';return;}
 try{const synth=window.speechSynthesis;synth.cancel();const queue=lines.filter(l=>l[1]).map(l=>utterance(l[1],l[0]==='B'?'B':'A'));if(!queue.length)return;
 if(status)status.textContent='Playing two-speaker Spanish dialogue…';
 queue.forEach((u,i)=>{u.onerror=e=>{if(status&&e.error!=='canceled'&&e.error!=='interrupted')status.textContent='Dialogue audio could not play. Check your device speech settings.';};if(i===queue.length-1)u.onend=()=>{if(status)status.textContent='Dialogue finished.';};synth.speak(u);});
 }catch(e){if(status)status.textContent='Dialogue audio unavailable.';}
}
window.SpanishVoice={choose,dialogue};
function init(){
 const get=id=>document.getElementById(id),status=get('spanishVoiceStatus');
 const roles=[['main',get('spanishVoiceSelect'),get('spanishVoicePreview')],['A',get('spanishVoiceA'),get('spanishVoicePreviewA')],['B',get('spanishVoiceB'),get('spanishVoicePreviewB')]];
 if(!status||!roles[0][1])return;
 function refresh(){
  const list=voices();
  roles.forEach(([role,select,preview])=>{if(!select||!preview)return;select.replaceChildren();const auto=document.createElement('option');auto.value='';auto.textContent=role==='main'?'Automatic — prefer Spanish from Spain':role==='A'?'Automatic — use narration voice':'Automatic — different voice if available';select.append(auto);list.forEach(v=>{const o=document.createElement('option');o.value=identity(v);o.textContent=v.name+' — '+v.lang+(lang(v)==='es-es'?' (Spain)':'');select.append(o);});select.value=list.some(v=>identity(v)===preference[role])?preference[role]:'';select.disabled=!available()||!list.length;preview.disabled=!available();});
  const a=choose('A'),b=choose('B');
  status.textContent=!available()?'Speech synthesis is unavailable in this browser.':!list.length?'No Spanish voices listed yet. Try refreshing or add Spanish voices in your device settings.':list.length+' Spanish voice'+(list.length===1?'':'s')+' available. '+(a&&b&&identity(a)!==identity(b)?'A and B use different voices.':'A and B currently use the same voice.')+' Speech speed: 65%. Preview voices to choose male and female speakers.';
 }
 roles.forEach(([role,select,preview])=>{if(!select||!preview)return;select.addEventListener('change',()=>{preference[role]=select.value;try{localStorage.setItem(keys[role],preference[role]);}catch(e){}refresh();});
 preview.addEventListener('click',()=>{if(!available())return;try{window.speechSynthesis.cancel();const u=utterance('Hola, buenos días. ¿Qué tal? Vamos a practicar español juntos.',role);const v=choose(role);status.textContent='Playing '+(v?v.name:'the default Spanish voice')+'…';u.onend=()=>{status.textContent='Preview finished. Choose another voice if you prefer.';};u.onerror=()=>{status.textContent='Preview could not play. Check your device speech settings.';};window.speechSynthesis.speak(u);}catch(e){status.textContent='Preview unavailable.';}});});
 if(available()){window.speechSynthesis.addEventListener?.('voiceschanged',refresh);setTimeout(refresh,600);}
 window.addEventListener('storage',e=>{const role=Object.keys(keys).find(k=>keys[k]===e.key);if(role){preference[role]=e.newValue||'';refresh();}});
 window.addEventListener('pageshow',()=>{load();refresh();});refresh();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();