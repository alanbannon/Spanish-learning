// Course controller for v1.3. Uses the existing app's browser-local progress.
const courseDays=[];
function courseQuestion(prompt,options,explanation){return {prompt,options,answer:options[0],explanation};}
function courseGrammarQuestion(lesson){return courseQuestion(lesson.quiz.prompt,lesson.quiz.options,lesson.grammar);}
function courseWordQuestion(lesson,i){
 const pair=lesson.words[i];const others=lesson.words.filter((_,j)=>j!==i).map(x=>x[1]);
 return courseQuestion('What does “'+pair[0]+'” mean?',[pair[1],...others],pair[0]+' = '+pair[1]);
}
function buildCourse(){
 if(courseDays.length)return;
 courseUnits.forEach((unit,week)=>{
  unit.lessons.forEach((lesson,i)=>{
   courseDays.push({week,dayInWeek:i+1,title:lesson.name,lesson,questions:[courseWordQuestion(lesson,0),courseWordQuestion(lesson,1),courseGrammarQuestion(lesson)]});
  });
  const final=week===courseUnits.length-1;
  const questions=final?courseUnits.map(u=>courseGrammarQuestion(u.lessons[u.lessons.length-1])):unit.lessons.map(courseGrammarQuestion).concat([courseWordQuestion(unit.lessons[1],2),courseWordQuestion(unit.lessons[4],2)]);
  courseDays.push({week,dayInWeek:unit.lessons.length+1,title:final?'Final course review':'Weekly review',final,review:true,questions});
 });
}
let courseIndex=0,courseAttempt=null;
function courseCompleted(){return courseDays.reduce((n,_,i)=>n+(stats.courseDays[String(i+1)]?1:0),0);}
function courseResumeIndex(){const i=courseDays.findIndex((_,i)=>!stats.courseDays[String(i+1)]);return i<0?courseDays.length-1:i;}
function courseRecord(i){return stats.courseDays[String(i+1)];}
function courseOverview(){
 const done=courseCompleted(),week=courseDays[courseIndex].week;
 $('courseProgress').max=courseDays.length;$('courseProgress').value=done;
 $('courseProgressText').textContent=done+' of '+courseDays.length+' days completed ('+Math.round(done/courseDays.length*100)+'%)';
 $('courseResume').textContent=done===courseDays.length?'Review final day':'Resume next incomplete day';
 $('courseWeekList').replaceChildren();
 courseUnits.forEach((u,w)=>{
  const indices=courseDays.map((d,i)=>d.week===w?i:-1).filter(i=>i>=0);
  const n=indices.filter(i=>courseRecord(i)).length;
  const b=document.createElement('button');b.type='button';b.textContent='Week '+(w+1)+': '+u.title+' · '+n+'/'+indices.length;
  if(w===week)b.classList.add('course-current');
  b.onclick=()=>{const next=indices.find(i=>!courseRecord(i));openCourseDay(next===undefined?indices[0]:next);};
  $('courseWeekList').append(b);
 });
 $('courseDayChoice').replaceChildren();
 courseDays.forEach((d,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=(courseRecord(i)?'✓ ':'')+'Day '+(i+1)+' — '+d.title;$('courseDayChoice').append(o);});
 $('courseDayChoice').value=String(courseIndex);
}
function courseText(parent,tag,content,lang){const el=document.createElement(tag);el.textContent=content;if(lang)el.lang=lang;parent.append(el);return el;}
function openCourseDay(i){
 if(!Number.isInteger(i)||i<0||i>=courseDays.length)return;
 if(i!==courseIndex)courseAttempt=null;courseIndex=i;
 const day=courseDays[i],unit=courseUnits[day.week],rec=courseRecord(i);
 courseOverview();
 $('courseDayTitle').textContent='Day '+(i+1)+' · '+day.title;
 const handbookLink=$('courseHandbook');if(handbookLink)handbookLink.href='handbook.html#day-'+(i+1);
 $('courseUnit').textContent='Week '+(day.week+1)+' · '+unit.title+' — '+unit.goal;
 $('courseDayStatus').textContent=rec?'Completed · Best score: '+rec.best+'/'+day.questions.length+' · Attempts: '+rec.attempts:'Not yet completed';
 $('coursePrev').disabled=i===0;$('courseNextDay').disabled=i===courseDays.length-1;
 const body=$('courseLesson');body.replaceChildren();
 if(day.review){
  courseText(body,'h3',day.final?'Your final challenge':'Review what you have learned');
  courseText(body,'p',day.final?'Recall key ideas from all 13 units. Try the questions before looking back.':'Recall the language from this week. Say one example aloud for each topic, then test yourself.');
  const units=day.final?courseUnits:[unit];
  const ul=document.createElement('ul');
  units.forEach(u=>{if(day.final){courseText(ul,'li',u.title);}else{u.lessons.forEach(l=>courseText(ul,'li',l.name));}});body.append(ul);
  courseText(body,'p',day.final?'Speaking challenge: talk for one minute about yourself, your routine and your plans. Include something you did yesterday.':'Speaking challenge: role-play two situations from this week. Try to speak without looking at the answers.');
 }else{
  const l=day.lesson;courseText(body,'h3','1. Recall three useful expressions');
  l.words.forEach(([es,en])=>{const row=document.createElement('div');row.className='line';courseText(row,'strong',es,'es');const meaning=courseText(row,'p',en);meaning.hidden=true;
   const controls=document.createElement('div');controls.className='row';
   const reveal=document.createElement('button');reveal.textContent='Reveal English';reveal.onclick=()=>{meaning.hidden=!meaning.hidden;reveal.textContent=meaning.hidden?'Reveal English':'Hide English';};
   const audio=document.createElement('button');audio.textContent='🔊 Listen';audio.onclick=()=>speak(es);controls.append(reveal,audio);row.append(controls);body.append(row);
  });
  courseText(body,'h3','2. Grammar in context');courseText(body,'p',l.grammar);courseText(body,'strong',l.example[0],'es');courseText(body,'p',l.example[1]);
  const listen=document.createElement('button');listen.textContent='🔊 Listen to example';listen.onclick=()=>speak(l.example[0]);body.append(listen);
  courseText(body,'h3','3. Say it aloud');courseText(body,'p',l.speak+' Try without reading the model, then repeat it.');
 }
 if(courseAttempt&&courseAttempt.day===i){renderCourseQuiz();}else{$('courseQuiz').hidden=true;$('courseStart').hidden=false;$('courseStart').textContent=rec?'Retake this test':'Start lesson test';}
}
function startCourseQuiz(){
 const day=courseDays[courseIndex];courseAttempt={day:courseIndex,questions:day.questions.map(q=>({...q,shuffled:shuffle(q.options)})),index:0,answers:[],finished:false};
 renderCourseQuiz();
}
function renderCourseQuiz(){
 const a=courseAttempt;const total=a.questions.length;
 $('courseQuiz').hidden=false;$('courseStart').hidden=true;$('courseQuizOptions').replaceChildren();
 if(a.finished){const score=a.answers.filter(x=>x.right).length;$('courseQuizCount').textContent='Test complete';$('courseQuizPrompt').textContent='¡Muy bien! '+score+' out of '+total;
 $('courseQuizFeedback').textContent=courseCompleted()===courseDays.length?'All 90 days are complete! Revisit any unit whenever you like.':'This day is complete. You can continue or repeat it for a better score.';
 $('courseQuizNext').hidden=true;$('courseStart').hidden=false;$('courseStart').textContent='Retake this test';return;}
 const q=a.questions[a.index],selected=a.answers[a.index];
 $('courseQuizCount').textContent='Question '+(a.index+1)+' of '+total;
 $('courseQuizPrompt').textContent=q.prompt;
 $('courseQuizFeedback').textContent=selected?(selected.right?'¡Correcto! ':'Not quite. Correct answer: '+q.answer+'. ')+q.explanation:'';
 $('courseQuizNext').hidden=!selected;$('courseQuizNext').textContent=a.index===total-1?'Complete day':'Next question';
 q.shuffled.forEach(t=>{const b=document.createElement('button');b.textContent=t;b.disabled=!!selected;
  if(selected){if(t===q.answer)b.classList.add('correct');else if(t===selected.value)b.classList.add('wrong');}
  b.onclick=()=>{if(!a.answers[a.index]){a.answers[a.index]={value:t,right:t===q.answer};renderCourseQuiz();}};$('courseQuizOptions').append(b);});
}
function courseAdvance(){
 const a=courseAttempt;if(!a||a.finished||!a.answers[a.index])return;
 if(a.index<a.questions.length-1){a.index++;renderCourseQuiz();return;}
 a.finished=true;const key=String(courseIndex+1),prev=courseRecord(courseIndex);const score=a.answers.filter(x=>x.right).length;
 stats.courseDays[key]={best:Math.max(score,prev?prev.best:0),last:score,total:a.questions.length,attempts:(prev?prev.attempts:0)+1};save();
 courseOverview();$('courseDayStatus').textContent='Completed · Best score: '+stats.courseDays[key].best+'/'+a.questions.length+' · Attempts: '+stats.courseDays[key].attempts;renderCourseQuiz();
}
function resetCourse(){courseAttempt=null;courseIndex=courseResumeIndex();openCourseDay(courseIndex);}
function initCourse(){
 buildCourse();
 if(!stats.courseDays||typeof stats.courseDays!=='object'||Array.isArray(stats.courseDays))stats.courseDays={};
 $('courseDayChoice').onchange=()=>openCourseDay(Number($('courseDayChoice').value));
 $('courseResume').onclick=()=>openCourseDay(courseResumeIndex());
 $('coursePrev').onclick=()=>openCourseDay(courseIndex-1);
 $('courseNextDay').onclick=()=>openCourseDay(courseIndex+1);
 $('courseStart').onclick=startCourseQuiz;$('courseQuizNext').onclick=courseAdvance;
 resetCourse();
}
