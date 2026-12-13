// Handbook edition 1.1: written practice and optional local speaking recordings.
(function(){
'use strict';
const normalize=s=>s.normalize('NFC').toLocaleLowerCase('es').replace(/[¿?¡!.,;:«»“”"']/g,'').replace(/\s+/g,' ').trim();
const withoutAccents=s=>s.normalize('NFD').replace(/[\u0300\u0301\u0308]/g,'').normalize('NFC');
function compareAnswer(input,model){
 const a=normalize(input),b=normalize(model);
 if(!a)return {kind:'empty',message:'Type your Spanish answer first.'};
 if(a===b)return {kind:'match',message:'¡Muy bien! Your answer matches the model.'};
 if(withoutAccents(a)===withoutAccents(b))return {kind:'accent',message:'Very close! Check the accents or spelling against the model below.'};
 return {kind:'different',message:'Your answer differs from the model. It may still be valid Spanish. Compare meaning, verb endings and word order with the example below.'};
}
function make(tag,txt,cls){const el=document.createElement(tag);if(txt)el.textContent=txt;if(cls)el.className=cls;return el;}
function btn(txt,fn){const b=make('button',txt);b.type='button';b.addEventListener('click',fn);return b;}
function play(text,status){
 if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){status.textContent='Spanish audio is not available in this browser.';return;}
 try{window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='es-ES';u.rate=.65;const vs=window.speechSynthesis.getVoices();const v=window.SpanishVoice?.choose()||vs.find(x=>x.lang.toLowerCase().replace('_','-')==='es-es')||vs.find(x=>x.lang.toLowerCase().startsWith('es'));if(v){u.voice=v;u.lang=v.lang;}u.onend=()=>{status.textContent='Finished. Try saying it aloud.';};u.onerror=()=>{status.textContent='Audio could not play. Check your device speech settings.';};status.textContent='Playing the Spanish model…';window.speechSynthesis.speak(u);}catch(e){status.textContent='Audio unavailable: '+e.message;}
}
let active=null,pending=false;
const urls=new Set();
function closeRecording(session){if(!session)return;clearTimeout(session.timer);session.stream.getTracks().forEach(t=>t.stop());if(active===session)active=null;session.start.disabled=false;session.stop.disabled=true;}
function setupRecording(target){
 const box=make('div','','hb-interactive no-print');
 const status=make('p','Record a short answer, then play it back and compare with the model. No recording is uploaded by this app.','hb-feedback');status.setAttribute('role','status');
 const controls=make('div','','action');const audio=make('audio');audio.controls=true;audio.hidden=true;audio.preload='metadata';let url='';
 const release=()=>{if(url){URL.revokeObjectURL(url);urls.delete(url);url='';}audio.removeAttribute('src');audio.hidden=true;};
 const start=btn('Record my Spanish',async()=>{
  if(active||pending){status.textContent='Finish the current recording before starting another.';return;}
  if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined'){status.textContent='Recording is not supported here. Use HTTPS in a recent browser, or practise aloud without recording.';return;}
  pending=true;start.disabled=true;let stream,session;
  try{
   status.textContent='Allow microphone access if prompted.';
   stream=await navigator.mediaDevices.getUserMedia({audio:true});
   const recorder=new MediaRecorder(stream);const chunks=[];
   session={recorder,stream,start,stop,timer:null};active=session;
   recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
   recorder.onstop=()=>{try{if(chunks.length){release();const blob=new Blob(chunks,{type:recorder.mimeType||chunks[0].type||'audio/webm'});url=URL.createObjectURL(blob);urls.add(url);audio.src=url;audio.hidden=false;status.textContent='Recording ready. Press Play to listen to yourself. Compare meaning and pronunciation; this is self-assessment.';}else status.textContent='No audio was captured. Try again.';}finally{closeRecording(session);}};
   recorder.onerror=()=>{status.textContent='Recording failed. Check your microphone and try again.';closeRecording(session);};
   recorder.start();release();stop.disabled=false;status.textContent='Recording… speak now. Press Stop when you finish (maximum 60 seconds).';
   session.timer=setTimeout(()=>{if(recorder.state==='recording')recorder.stop();},60000);
  }catch(e){if(session)closeRecording(session);else if(stream)stream.getTracks().forEach(t=>t.stop());start.disabled=false;stop.disabled=true;status.textContent='Microphone unavailable or permission refused. You can still practise aloud and listen to the model.';}
  finally{pending=false;}
 });
 const stop=btn('Stop recording',()=>{if(active?.start===start&&active.recorder.state==='recording'){stop.disabled=true;active.recorder.stop();}});stop.disabled=true;
 controls.append(start,stop);box.append(controls,audio,status);target.append(box);
}
function init(){
 const lessons=[...document.querySelectorAll('.lesson:not(.review)')];
 lessons.forEach(article=>{
 const practice=article.querySelector('.practice');const model=practice?.querySelector('details [lang="es"]');const detail=practice?.querySelector('details');const speaking=[...practice.querySelectorAll('h3')].find(h=>h.textContent.trim()==='Speak aloud');if(!model||!detail||!speaking)return;
 const box=make('div','','hb-interactive no-print');
 const label=make('label','Write your answer in Spanish');const input=make('textarea');input.lang='es';input.rows=2;input.maxLength=1000;input.id='hb-answer-'+article.id;label.htmlFor=input.id;input.placeholder='Escribe tu respuesta aquí…';input.setAttribute('autocomplete','off');
 const feedback=make('p','','hb-feedback');feedback.setAttribute('role','status');
 const controls=make('div','','action');const check=btn('Check my answer',()=>{const result=compareAnswer(input.value,model.textContent);feedback.textContent=result.message;feedback.dataset.kind=result.kind;if(result.kind!=='empty')detail.open=true;});
 const clear=btn('Try again',()=>{input.value='';feedback.textContent='';delete feedback.dataset.kind;detail.open=false;input.focus();});
 const listen=btn('Listen to model answer',()=>{detail.open=true;play(model.textContent,feedback);});
 controls.append(check,clear,listen);box.append(label,input,controls,feedback);detail.before(box);
 setupRecording(practice);
 const readStatus=make('p','','hb-feedback');readStatus.setAttribute('role','status');const actions=make('div','','action no-print');actions.append(btn('Hear a Spanish example',()=>{detail.open=true;play(model.textContent,readStatus);}),readStatus);practice.append(actions);
 });
 document.querySelectorAll('.lesson.review .practice').forEach(setupRecording);
 window.addEventListener('pagehide',()=>{if(active){const s=active;if(s.recorder.state==='recording'){try{s.recorder.stop();}catch(e){}}closeRecording(s);}urls.forEach(u=>URL.revokeObjectURL(u));urls.clear();});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
