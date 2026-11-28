(() => {
 const D=window.COURSE_DATA, key='ie-course-progress-v1', notesKey='ie-course-notes-v1';
 const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const load=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))||f}catch{return f}};
 let progress=load(key,{}), notes=load(notesKey,{});
 const doneCount=()=>D.modules.filter(m=>progress[m.id]).length;
 function updateProgress(){
   const n=doneCount(),pct=Math.round(n/D.modules.length*100);
   if($('#topProgress'))$('#topProgress').textContent=pct+' % completado';
   if($('#progressLabel'))$('#progressLabel').textContent=pct+' %';
   if($('#progressCount'))$('#progressCount').textContent=n+' de '+D.modules.length+' módulos completados';
   if($('#progressBar'))$('#progressBar').style.width=pct+'%';
   D.modules.forEach(m=>{const c=document.querySelector(`[data-card="${m.id}"]`);if(c){c.classList.toggle('is-done',!!progress[m.id]);const x=c.querySelector('input');if(x)x.checked=!!progress[m.id] }});
 }
 function renderHome(){
   $('#coursePurpose').textContent=D.course.purpose;
   const last=localStorage.getItem('ie-last-module');
   const lastModule=D.modules.find(m=>m.id===last);
   if(lastModule){const link=$('#continueCourse');link.href=`modules/${lastModule.id}.html`;link.innerHTML=`Continuar ${lastModule.number==='01'?'módulo 1':'módulo 2'} <span>↗</span>`;}
   $('#moduleCards').innerHTML=D.modules.map(m=>`<article class="module-card ${progress[m.id]?'is-done':''}" data-card="${m.id}">
    <div class="module-top"><span class="module-num">${m.number}</span><span class="module-time">◷ ${m.hours} horas · 1 módulo</span></div>
    <h3>${esc(m.title)}</h3><p>${esc(m.intro.slice(0,170))}…</p>
    <div class="module-tags"><span>Lectura y estudio</span><span>Foro</span><span>Actividades</span><span>Evaluación</span></div>
    <div class="module-bottom"><a href="modules/${m.id}.html">Entrar al módulo ↗</a><label class="complete-check"><input type="checkbox" data-done="${m.id}" ${progress[m.id]?'checked':''}> Completado</label></div>
   </article>`).join('');
   $('#referenceList').innerHTML=D.references.map((r,i)=>`<article class="reference-item"><span class="ref-icon">↗</span><div><p>${esc(r[0])}</p><a href="${esc(r[1])}" target="_blank" rel="noopener noreferrer">Consultar referencia ↗</a></div></article>`).join('');
   updateProgress();
   $('#moduleCards').addEventListener('change',e=>{if(e.target.matches('[data-done]')){progress[e.target.dataset.done]=e.target.checked;localStorage.setItem(key,JSON.stringify(progress));updateProgress()}});
   $('#resetProgress').addEventListener('click',()=>{if(confirm('¿Quieres reiniciar el progreso de los dos módulos?')){progress={};localStorage.setItem(key,'{}');updateProgress()}});
 }
 function rubricHTML(r){
   return `<div class="rubric-wrap"><h4>${esc(r.title)}</h4><div class="rubric-scroll"><table class="rubric"><thead><tr><th>Criterio</th>${[5,4,3,2,1].map(v=>`<th>${v} puntos</th>`).join('')}</tr></thead><tbody>${r.rows.map(row=>`<tr><th>${esc(row[0])}</th>${row[1].map(t=>`<td>${esc(t)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="rubric-note">Cálculo de la nota (escala 1,0 a 5,0): suma los puntos de los cuatro criterios (máximo 20) y divide entre 4. La nota mínima aprobatoria es 3,5 (14 puntos). Al finalizar, registra una fortaleza y una sugerencia de mejora.</p></div>`;
 }
 function renderModule(m){
   localStorage.setItem('ie-last-module',m.id);
   document.title=m.title+' | Inteligencia emocional';
   const root=$('#moduleRoot');
   root.innerHTML=`
    <div class="module-hero"><a class="back-link" href="../index.html#ruta">← Volver a la ruta del curso</a><div class="module-hero-grid"><div><div class="eyebrow">MÓDULO ${m.number} · ${m.hours} HORAS</div><h1>${esc(m.title)}</h1><p>${esc(m.intro)}</p><div class="module-hero-meta"><span>◷ ${m.hours} horas autónomas</span><span>◉ Modalidad virtual</span></div></div><div class="module-bubble"><span>${m.number}</span><small>APRENDER<br>Y APLICAR</small></div></div></div>
    <div class="module-layout"><aside class="module-sidebar"><b>EN ESTE MÓDULO</b><a href="#proposito">Propósito y contenidos</a><a href="#organizacion">Organización del tiempo</a><a href="#video">Video de presentación</a><a href="#lecturas">Lecturas</a><a href="#foro">Foro</a><a href="#actividades">Actividades</a><a href="#evaluacion">Autoevaluación</a><a href="#cierre">Completar módulo</a></aside>
    <div class="module-content">
      <section id="proposito" class="lesson-section"><div class="eyebrow">01 · CONTENIDO CENTRAL</div><h2>Comprender para <em>acompañar</em></h2>${m.outcome?`<div class="outcome-card"><small>RESULTADO DE APRENDIZAJE</small><p>${esc(m.outcome)}</p></div>`:`<div class="note-box"><span>i</span><p>${esc(m.outcomeNote)}</p></div>`}<div class="concept-grid">${m.content.map((c,i)=>`<article class="concept-card"><span>0${i+1}</span><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p></article>`).join('')}</div></section>
      <section id="organizacion" class="lesson-section"><div class="eyebrow">02 · ORGANIZA TU TIEMPO</div><h2>Tu recorrido de <em>${m.hours} horas</em></h2><p class="section-intro">Cada módulo distribuye el trabajo autónomo en cinco componentes, según el diseño instruccional.</p><div class="time-list">${[['Presentación del tema y video explicativo','1 hora'],['Material bibliográfico y estudio guiado','5 horas'],['Foro de reflexión y realimentación entre pares','1 hora'],['Actividad pedagógica y coevaluación','2 horas'],['Actividad evaluativa del módulo','1 hora']].map((t,i)=>`<div class="time-row"><span class="time-index">0${i+1}</span><b>${t[0]}</b><strong>${t[1]}</strong></div>`).join('')}<div class="time-total"><b>Total del módulo</b><strong>${m.hours} horas</strong></div></div></section>
      <section id="video" class="lesson-section"><div class="eyebrow">03 · INTRODUCCIÓN</div><h2>Video de <em>presentación</em></h2><p>${esc(m.videoText)}</p><a class="resource-button" href="${esc(m.video)}" target="_blank" rel="noopener noreferrer"><span>▶</span><span><b>Abrir video de presentación</b><small>Recurso externo en Google Drive</small></span><i>↗</i></a></section>
      <section id="lecturas" class="lesson-section"><div class="eyebrow">04 · ESTUDIO GUIADO · 5 HORAS</div><h2>Lecturas para <em>profundizar</em></h2><p class="section-intro">${m.id==='modulo-1'?'Identifica en cada lectura la idea central, la evidencia que la respalda y una implicación para tu quehacer docente. Distribuye el tiempo entre lectura, notas y conexión con experiencias de aula.':'Construye una tabla con tres columnas: habilidad socioemocional, conducta observable en el aula y estrategia para enseñarla o acompañarla. Distribuye el tiempo entre lectura, notas y aplicación a tu práctica.'}</p><div class="reading-list">${m.readings.map((r,i)=>`<article class="reading-card"><span class="reading-number">0${i+1}</span><div><h3>${esc(r.title)}</h3><p>${esc(r.guide)}</p><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Acceder a la lectura ↗</a></div></article>`).join('')}</div></section>
      <section id="foro" class="lesson-section"><div class="eyebrow">05 · DIÁLOGO ENTRE PARES · 1 HORA</div><h2>Foro de <em>reflexión</em></h2><div class="forum-card"><div class="forum-label">PREGUNTA ORIENTADORA</div><blockquote>${esc(m.forum.question)}</blockquote><p>${esc(m.forum.instructions)}</p><ul>${m.forum.criteria.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><a class="resource-button compact" href="${esc(m.forum.url)}" target="_blank" rel="noopener noreferrer"><span>✳</span><span><b>Participar en el foro de Padlet</b><small>Espacio colaborativo externo</small></span><i>↗</i></a></div></section>
      <section id="actividades" class="lesson-section"><div class="eyebrow">06 · APLICACIÓN PEDAGÓGICA · 2 HORAS</div><h2>Actividades de <em>aprendizaje</em></h2><p class="section-intro">Desarrolla las dos actividades de 60 minutos. Los productos se revisan mediante coevaluación con la rúbrica correspondiente.</p><div class="activity-stack">${m.activities.map((a,i)=>`<article class="activity-card"><div class="activity-header"><span class="activity-count">0${i+1}</span><div><small>${esc(a.tool)} · ${esc(a.duration)}</small><h3>${esc(a.title)}</h3></div></div><p>${esc(a.description)}</p>${a.steps?`<ol>${a.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:''}${a.deliverable?`<div class="deliverable"><b>Producto esperado</b><p>${esc(a.deliverable)}</p></div>`:''}<a class="inline-resource" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">Abrir recurso de la actividad ↗</a><div class="reflection-box"><label for="note-${m.id}-${i}">Mi registro de trabajo (se guarda solo en este navegador)</label><textarea id="note-${m.id}-${i}" data-note="${m.id}-${i}" placeholder="Escribe aquí ideas, acuerdos o evidencias de tu actividad...">${esc(notes[m.id+'-'+i]||'')}</textarea><small class="save-status" id="status-${m.id}-${i}">Borrador local</small></div>${m.rubrics[a.rubric]?rubricHTML(m.rubrics[a.rubric]):''}</article>`).join('')}</div></section>
      <section id="evaluacion" class="lesson-section"><div class="eyebrow">07 · EVALUACIÓN · 1 HORA</div><h2>Comprueba lo <em>aprendido</em></h2><p class="section-intro">Cuestionario de selección múltiple con única respuesta. El banco contiene 10 preguntas y se presenta en orden aleatorio. Para aprobar se requiere al menos 70 % (7 de 10).</p><div class="quiz-shell" data-quiz="${m.id}"><div class="quiz-head"><div><small>AUTOEVALUACIÓN · ${m.id==='modulo-1'?'TEMA 1':'TEMA 2'}</small><b>${m.id==='modulo-2'?'10 preguntas · 2 intentos':'10 preguntas'}</b></div><span class="quiz-timer">${m.id==='modulo-2'?'30 minutos sugeridos':'1 hora'}</span></div><div class="quiz-body" id="quizBody"><p>Cuando estés preparado, inicia el cuestionario. Las preguntas se mostrarán en un orden aleatorio.</p><button class="btn btn-primary" data-start-quiz="${m.id}">Iniciar evaluación <span>→</span></button></div></div><div class="privacy-note">Esta evaluación funciona en tu navegador como autoevaluación. La puntuación no se envía ni se almacena en un servidor.</div></section>
      <section id="cierre" class="lesson-section close-section"><div class="eyebrow">08 · CIERRE DEL MÓDULO</div><h2>¿Terminaste tu <em>recorrido?</em></h2><p>Marca el módulo como completado cuando hayas revisado los contenidos, participado en el foro, desarrollado las actividades y realizado la autoevaluación.</p><label class="finish-check"><input type="checkbox" id="finishModule" ${progress[m.id]?'checked':''}> He completado este módulo.</label><div class="close-actions"><a href="../index.html#ruta" class="inline-resource">Volver a la ruta del curso ↗</a>${m.id==='modulo-1'?'<a href="modulo-2.html" class="btn btn-primary">Continuar al módulo 2 →</a>':'<a href="../index.html#recursos" class="btn btn-primary">Volver al curso →</a>'}</div></section>
    </div></div>`;
   $('#finishModule').addEventListener('change',e=>{progress[m.id]=e.target.checked;localStorage.setItem(key,JSON.stringify(progress));});
   root.addEventListener('input',e=>{if(e.target.matches('[data-note]')){notes[e.target.dataset.note]=e.target.value;localStorage.setItem(notesKey,JSON.stringify(notes));const st=$('#status-'+e.target.dataset.note.replaceAll('-','-'));if(st)st.textContent='Guardado en este navegador';}});
   root.addEventListener('click',e=>{const b=e.target.closest('[data-start-quiz]');if(b)startQuiz(m)});
   if(location.hash){setTimeout(()=>document.querySelector(location.hash)?.scrollIntoView(),100)}
 }
 function startQuiz(m){
   const attemptsKey='ie-quiz-attempts-v1',attempts=load(attemptsKey,{}),maxAttempts=m.id==='modulo-2'?2:Infinity;
   const used=attempts[m.id]||0,body=$('#quizBody');
   if(used>=maxAttempts){body.innerHTML='<h3>Has utilizado los dos intentos disponibles.</h3><p>El documento del curso establece dos intentos para la evaluación del Tema 2. Puedes revisar la retroalimentación y continuar estudiando los contenidos.</p>';return;}
   attempts[m.id]=used+1;localStorage.setItem(attemptsKey,JSON.stringify(attempts));
   const questions=[...m.quiz].sort(()=>Math.random()-.5);let idx=0,answers=[];
   function draw(){
    const q=questions[idx];body.innerHTML=`<div class="quiz-progress"><span>Pregunta ${idx+1} de ${questions.length}</span><div><i style="width:${(idx/questions.length)*100}%"></i></div></div><h3 class="question-title">${esc(q[0])}</h3><div class="answer-list">${q[1].map((a,i)=>`<button class="answer-option" data-answer="${i}"><span>${'ABCD'[i]}</span>${esc(a)}</button>`).join('')}</div><div class="quiz-footer"><span>Selecciona una respuesta</span><button class="btn btn-primary" id="nextQuestion" disabled>${idx===questions.length-1?'Finalizar':'Siguiente'} →</button></div>`;
    body.querySelectorAll('[data-answer]').forEach(btn=>btn.addEventListener('click',()=>{body.querySelectorAll('[data-answer]').forEach(x=>x.classList.remove('selected'));btn.classList.add('selected');answers[idx]=Number(btn.dataset.answer);$('#nextQuestion').disabled=false;}));
    $('#nextQuestion').addEventListener('click',()=>{if(answers[idx]===undefined)return;if(idx<questions.length-1){idx++;draw()}else showResults()});
   }
   function showResults(){
    const correct=questions.reduce((n,q,i)=>n+(answers[i]===q[2]?1:0),0),pct=Math.round(correct/questions.length*100),passed=pct>=70,attemptInfo=m.id==='modulo-2'?`Intento ${attempts[m.id]} de 2.`:'';
    body.innerHTML=`<div class="result-mark ${passed?'passed':'retry'}">${passed?'✓':'↻'}</div><div class="result-score">${correct}<small> / 10</small></div><h3>${passed?'¡Buen trabajo!':'Sigue fortaleciendo tus aprendizajes'}</h3><p>Obtuviste ${pct} %. ${passed?'Alcanzaste el mínimo aprobatorio del 70 %.':'Necesitas al menos 7 respuestas correctas para alcanzar el 70 %.'} ${attemptInfo}</p><div class="feedback-list">${questions.map((q,i)=>`<div class="feedback-item ${answers[i]===q[2]?'correct':'incorrect'}"><b>${i+1}. ${answers[i]===q[2]?'Correcta':'Por revisar'}</b><p>${esc(q[0])}</p><small>Respuesta correcta: ${'ABCD'[q[2]]}. ${esc(q[1][q[2]])}</small><p class="why">${esc(q[3])}</p></div>`).join('')}</div><button class="btn btn-primary" id="retryQuiz">Volver a intentar <span>↻</span></button>`;
    $('#retryQuiz').addEventListener('click',()=>{idx=0;answers=[];startQuiz(m)});
   }
   draw();
 }
 document.addEventListener('DOMContentLoaded',()=>{
  const toggle=$('#menuToggle'),nav=$('#mainNav');if(toggle)toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open'))});
  document.querySelectorAll('.nav-link').forEach(a=>a.addEventListener('click',()=>{document.querySelectorAll('.nav-link').forEach(x=>x.classList.remove('active'));a.classList.add('active');nav.classList.remove('open')}));
  if($('#moduleRoot')){const id=document.body.dataset.module||new URLSearchParams(location.search).get('module')||'modulo-1';const m=D.modules.find(x=>x.id===id)||D.modules[0];renderModule(m)}
  if($('#moduleCards'))renderHome();
 });
})();