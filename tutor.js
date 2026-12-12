// Version 2.0: local conversation simulator, spaced vocabulary review and AI tutor hand-off.
let convScene=0,convTurn=0,convScore=0,convLocked=false,convFinished=false,convLog=[];
function v2Text(parent,tag,value,lang){const e=document.createElement(tag);e.textContent=value;if(lang)e.lang=lang;parent.append(e);return e;}
function newConversation(){
 convScene=Number($('convChoice').value)||0;convTurn=0;convScore=0;convLocked=false;convFinished=false;convLog=[];
 $('convGoal').textContent=conversationScenes[convScene][1];$('convModel').hidden=true;renderConversation();
}
function renderConversation(){
 const scene=conversationScenes[convScene],turn=scene[2][convTurn];
 $('convTranscript').replaceChildren();convLog.forEach(l=>{const row=document.createElement('div');row.className='line';v2Text(row,'strong','Partner: '+l.partner,'es');v2Text(row,'p','You: '+l.reply,'es');v2Text(row,'p',l.feedback);$('convTranscript').append(row);});
 $('convTask').hidden=convFinished;$('convNext').hidden=true;$('convFeedback').textContent='';
 if(convFinished){$('convCount').textContent='Conversation complete';$('convFeedback').textContent='¡Muy bien! '+convScore+' of '+scene[2].length+' fully correct. Try the same scene in written mode for a bigger challenge.';return;}
 convLocked=false;$('convCount').textContent='Turn '+(convTurn+1)+' of '+scene[2].length+' · Score: '+convScore;
 $('convPartner').textContent=turn[0];$('convPrompt').textContent=turn[1];$('convInput').value='';$('convInput').disabled=false;$('convCheck').disabled=false;$('convReveal').disabled=false;
 $('convOptions').replaceChildren();const written=$('convMode').value==='written';$('convTyping').hidden=!written;$('convOptions').hidden=written;
 $('convKeys').querySelectorAll('button').forEach(b=>b.disabled=false);
 if(!written)shuffle([turn[2][0],turn[3],turn[4]]).forEach(t=>{const b=document.createElement('button');b.type='button';b.lang='es';b.textContent=t;b.onclick=()=>answerConversation(t,false);$('convOptions').append(b);});
}
function answerConversation(value,reveal){
 if(convLocked||convFinished)return;if(!reveal&&!value.trim()){$('convFeedback').textContent='Write an answer or reveal the model.';return;}
 const turn=conversationScenes[convScene][2][convTurn];const grade=reveal?'revealed':activeGrade(value,turn[2]);convLocked=true;
 let model=turn[2].find(a=>activeNormalize(a,grade==='accent')===activeNormalize(value,grade==='accent'))||turn[2][0];
 if(grade==='correct'){convScore++;stats.conversationCorrect++;}if(!reveal)stats.conversationAnswered++;save();
 const feedback=(grade==='correct'?'¡Correcto!':grade==='accent'?'Nearly right — check the accents.':grade==='revealed'?'Here is a model reply.':'Compare your reply with this model; another valid response might not be recognised.')+' '+turn[5];
 convLog.push({partner:turn[0],reply:reveal?model:value,feedback:feedback+' Model: '+model});
 $('convFeedback').textContent=feedback+' Model: '+model;$('convModel').hidden=false;$('convModel').onclick=()=>speak(model);
 $('convInput').disabled=true;$('convCheck').disabled=true;$('convReveal').disabled=true;$('convKeys').querySelectorAll('button').forEach(b=>b.disabled=true);
 [...$('convOptions').children].forEach(b=>{b.disabled=true;if(b.textContent===model)b.classList.add('correct');else if(b.textContent===value)b.classList.add('wrong');});
 $('convNext').textContent=convTurn===conversationScenes[convScene][2].length-1?'Finish conversation':'Continue';$('convNext').hidden=false;
}
function advanceConversation(){
 if(!convLocked||convFinished)return;$('convModel').hidden=true;convTurn++;
 if(convTurn>=conversationScenes[convScene][2].length){convFinished=true;stats.conversationSessions++;save();}
 renderConversation();
}
// Spaced practice. An interval is earned only by explicit recall or a correct quiz response.
const masteryIntervals=[1,3,7,14,30,60];
function masteryToday(){return dayNumber();}
function masteryRecord(word,remembered){
 if(!Object.prototype.hasOwnProperty.call(stats.mastery,word))stats.mastery[word]={level:0,due:masteryToday(),reviews:0};
 const old=stats.mastery[word];const today=masteryToday();const early=remembered&&old.due>today;const level=remembered?(early?old.level:Math.min(6,(Number.isInteger(old.level)?old.level:0)+1)):0;
 stats.mastery[word]={level,due:early?old.due:today+(level?masteryIntervals[level-1]:0),reviews:(Number.isInteger(old.reviews)?old.reviews:0)+1};
 if(remembered){stats.review=stats.review.filter(x=>x!==word);if(level>=3&&!stats.known.includes(word))stats.known.push(word);}
 else{if(!stats.review.includes(word))stats.review.push(word);stats.known=stats.known.filter(x=>x!==word);}
 save();
}
function masteryCounts(){
 const today=masteryToday();let due=0,unseen=0,learning=0,mastered=0;
 all.forEach(c=>{const r=stats.mastery[c[0]];if(!r){unseen++;return;}if(r.due<=today)due++;if(r.level>=3)mastered++;else learning++;});
 return {due,unseen,learning,mastered};
}
let masteryQueue=[],masteryIndex=0,masteryGood=0,masteryRevealed=false,masteryStarted=false;
function renderMasteryOverview(){
 const c=masteryCounts();$('masteryCounts').textContent=c.due+' due for review · '+c.learning+' learning · '+c.mastered+' well remembered · '+c.unseen+' not yet assessed';
}
function newMastery(){
 const topic=$('masteryTopic').value;const pool=topic==='all'?all:(data[topic]||all);const today=masteryToday();
 const due=pool.filter(c=>stats.mastery[c[0]]&&stats.mastery[c[0]].due<=today).sort((a,b)=>stats.mastery[a[0]].due-stats.mastery[b[0]].due);
 const unseen=shuffle(pool.filter(c=>!stats.mastery[c[0]]));const extra=shuffle(pool.filter(c=>stats.mastery[c[0]]&&stats.mastery[c[0]].due>today));
 masteryQueue=due.concat(unseen).slice(0,10);if(!masteryQueue.length&&$('masteryEarly').checked)masteryQueue=extra.slice(0,10);
 masteryIndex=0;masteryGood=0;masteryStarted=true;renderMastery();
}
function renderMastery(){
 renderMasteryOverview();masteryRevealed=false;$('masteryFeedback').textContent='';$('masteryAnswer').hidden=true;$('masteryListen').disabled=true;$('masteryReveal').disabled=false;$('masteryAgain').disabled=true;$('masteryGood').disabled=true;
 const c=masteryQueue[masteryIndex];$('masteryTask').hidden=!c;
 if(!c){$('masteryCount').textContent=!masteryStarted?'Choose a topic and start a review session.':masteryQueue.length?'Session complete · '+masteryGood+' of '+masteryQueue.length+' remembered':'No due or new words in this topic. You can enable early practice or choose another topic.';return;}
 $('masteryCount').textContent='Card '+(masteryIndex+1)+' of '+masteryQueue.length;$('masteryWord').textContent=c[1];$('masteryAnswer').textContent=c[0];
}
function rateMastery(good){
 if(!masteryRevealed||!masteryQueue[masteryIndex])return;masteryRevealed=false;const c=masteryQueue[masteryIndex];masteryRecord(c[0],good);if(good)masteryGood++;
 masteryIndex++;if(masteryIndex===masteryQueue.length){stats.masterySessions++;save();}renderMastery();
}
function tutorPrompt(){
 const topic=$('tutorTopic').value,level=$('tutorLevel').value,style=$('tutorStyle').value;
 const topicText=topic==='custom'?$('tutorCustom').value.trim().slice(0,140)||'everyday Spanish':topic;
 $('tutorCustomWrap').hidden=topic!=='custom';
 $('tutorPrompt').value='Act as a patient Spanish conversation tutor using Spanish from Spain. My level is '+level+'. Practise this topic: '+topicText+'. '+(style==='voice'?'Use short spoken turns and let me reply aloud.':'Use short written turns and wait for my reply.')+' Ask one question at a time, starting in simple Spanish. Let me attempt each answer before giving help. Explain important errors gently in English, give a natural Spanish model and ask me to repeat it. Distinguish a valid alternative from a mistake. Include practical present-tense verbs and gradually introduce past or future only when appropriate. After about 10 minutes, summarise three useful expressions and two points to practise. Do not require personal details. Start with a greeting and the first question.';
 $('tutorStatus').textContent='';
}
async function copyTutor(){
 const input=$('tutorPrompt');try{await navigator.clipboard.writeText(input.value);$('tutorStatus').textContent='Prompt copied. Open ChatGPT, paste it into a new chat and send.';}catch(e){input.focus();input.select();$('tutorStatus').textContent='Select and copy the prompt manually (Ctrl+C or your device’s Copy command), then open ChatGPT.';}
}
function resetV2(){newConversation();masteryQueue=[];masteryIndex=0;masteryGood=0;masteryStarted=false;renderMastery();}
function initV2(){
 if(!stats.mastery||typeof stats.mastery!=='object'||Array.isArray(stats.mastery))stats.mastery={};
 Object.entries(stats.mastery).forEach(([word,r])=>{if(!r||!Number.isInteger(r.level)||r.level<0||r.level>6||!Number.isFinite(r.due))delete stats.mastery[word];});
 populate($('convChoice'),conversationScenes.map(s=>s[0]));
 $('convChoice').onchange=newConversation;$('convMode').onchange=newConversation;$('convRestart').onclick=newConversation;
 $('convListen').onclick=()=>{const t=conversationScenes[convScene][2][convTurn];if(t)speak(t[0]);};
 $('convCheck').onclick=()=>answerConversation($('convInput').value,false);$('convReveal').onclick=()=>answerConversation('',true);
 $('convInput').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();answerConversation($('convInput').value,false);}};
 $('convNext').onclick=advanceConversation;
 'áéíóúüñ¿¡'.split('').forEach(ch=>{const b=document.createElement('button');b.type='button';b.lang='es';b.textContent=ch;b.onclick=()=>{const i=$('convInput');if(!i.disabled){i.setRangeText(ch,i.selectionStart??i.value.length,i.selectionEnd??i.value.length,'end');i.focus();}};$('convKeys').append(b);});
 Object.keys(data).forEach(k=>{const o=document.createElement('option');o.value=k;o.textContent=k;$('masteryTopic').append(o);});
 $('masteryStart').onclick=newMastery;$('masteryTopic').onchange=()=>{masteryQueue=[];masteryIndex=0;masteryStarted=false;renderMastery();};$('masteryEarly').onchange=$('masteryTopic').onchange;
 $('masteryReveal').onclick=()=>{masteryRevealed=true;$('masteryAnswer').hidden=false;$('masteryListen').disabled=false;$('masteryReveal').disabled=true;$('masteryAgain').disabled=false;$('masteryGood').disabled=false;};
 $('masteryListen').onclick=()=>{const c=masteryQueue[masteryIndex];if(c&&masteryRevealed)speak(c[0]);};
 $('masteryAgain').onclick=()=>rateMastery(false);$('masteryGood').onclick=()=>rateMastery(true);
 ['tutorTopic','tutorLevel','tutorStyle'].forEach(id=>$(id).onchange=tutorPrompt);$('tutorCustom').oninput=tutorPrompt;$('tutorCopy').onclick=copyTutor;
 resetV2();tutorPrompt();
}
