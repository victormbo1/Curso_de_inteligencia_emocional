const STORE_KEY = "ie-course-progress-v1";
const MODULES = {
  m1: {
    title: "Reconocimiento, autorregulación, empatía y gestión en el aula",
    questions: [
      ["Una docente nota tensión en el cuerpo y pensamientos acelerados después de una discusión. ¿Cuál es el primer paso más coherente?",["Ignorar las señales para continuar la clase","Identificar y nombrar la emoción y sus señales","Llamar la atención públicamente al grupo","Atribuir la situación a la mala intención"],1,"Reconocer la emoción y sus señales permite comprender qué está ocurriendo antes de elegir una respuesta."],
      ["La autorregulación emocional consiste principalmente en:",["Ocultar cualquier emoción","Evitar hablar de situaciones difíciles","Elegir una respuesta consciente y proporcional","Permitir que la emoción dirija la conducta"],2,"La autorregulación no niega la emoción; ayuda a elegir una respuesta consciente y adecuada."],
      ["Ante el ruido y el desacuerdo, el docente siente frustración. ¿Qué estrategia puede ayudar?",["Responder inmediatamente con un grito","Detenerse, identificar el detonante y hacer una pausa","Expulsar a todo el grupo","Suponer que los estudiantes buscan provocarlo"],1,"La pausa y la identificación del detonante reducen la reacción impulsiva y protegen el vínculo pedagógico."],
      ["¿Qué diferencia hay entre un hecho y una interpretación?",["El hecho es observable; la interpretación atribuye un significado","Son exactamente lo mismo","La interpretación siempre es objetiva","El hecho depende de una suposición"],0,"Describir lo observable sin atribuir intenciones no comprobadas ayuda a comprender mejor la situación."],
      ["En el foro del módulo 1, el participante debe:",["Publicar nombres para dar credibilidad","Compartir una situación anonimizada, reconocer detonantes y proponer regulación","Evaluar a sus estudiantes","Evitar leer las publicaciones de sus pares"],1,"El foro pide una situación real anonimizada o construida, análisis de detonantes y retroalimentación respetuosa."],
      ["En el diario emocional se solicita registrar:",["Solo la conducta del estudiante","Tres situaciones, emoción, intensidad, señales, detonante y respuesta habitual","Únicamente una calificación","Nombres de quienes participaron"],1,"El diario reúne los elementos que permiten reconocer patrones y proponer una alternativa de regulación."],
      ["En el caso de discusión por materiales, la secuencia de respuesta propuesta es:",["Castigo, reporte, retiro y silencio","Pausa del adulto, contención segura, escucha y acuerdo","Ignorar, continuar y evaluar","Separar sin escuchar y sancionar"],1,"Los cuatro momentos indicados en el diseño son pausa, contención segura, escucha de perspectivas y acuerdo restaurativo o pedagógico."],
      ["Una respuesta empática del docente implica:",["Justificar cualquier conducta","Comprender la perspectiva del estudiante sin renunciar a orientar","Evitar establecer límites","Tomar partido sin escuchar"],1,"La empatía permite comprender la perspectiva del estudiante y, al mismo tiempo, orientar las conductas que lo requieren."],
      ["¿Cuál es el umbral de aprobación de la evaluación del módulo 1?",["50 %","60 %","70 %","90 %"],2,"El diseño establece mínimo 70 %, equivalente a 7 respuestas correctas de 10."],
      ["Al comentar el trabajo de un compañero, se espera:",["Una crítica general sin argumentos","Una respuesta respetuosa, concreta y aplicable","Compartir información privada","Reemplazar su propuesta"],1,"La retroalimentación entre pares debe ser respetuosa, concreta y útil para mejorar."]
    ]
  },
  m2: {
    title: "Habilidades socioemocionales e inteligencia emocional aplicada en el aula",
    questions: [
      ["¿Cuál de las siguientes opciones reúne habilidades socioemocionales mencionadas en el módulo?",["Memorización y velocidad lectora","Empatía, escucha activa y comunicación asertiva","Competencia y sanción","Silencio y obediencia"],1,"El módulo menciona empatía, escucha activa, comunicación asertiva, cooperación y resolución pacífica de conflictos."],
      ["La inteligencia emocional aplicada a la enseñanza se observa cuando el docente:",["Anticipa situaciones, responde con respeto y promueve participación","Evita toda interacción","Delega todos los conflictos","Ignora las señales emocionales"],0,"El documento describe prácticas observables como anticipar situaciones, responder con respeto, leer señales y acompañar vínculos."],
      ["En el laboratorio de comunicación asertiva se trabajan tres escenas:",["Examen, recreo y salida","Desacuerdo por materiales, exclusión y frustración ante una tarea","Llegada tarde, uniforme y alimentación","Solo conflictos entre adultos"],1,"Esas son las tres escenas establecidas para el laboratorio en Genially."],
      ["Un mensaje asertivo debe:",["Etiquetar al estudiante","Hablar en primera persona y evitar etiquetas","Atribuir intenciones","Amenazar para conseguir obediencia"],1,"La actividad solicita redactar un mensaje en primera persona, sin etiquetas."],
      ["¿Qué debe incluir cada escena del laboratorio?",["Una sanción automática","Una pregunta abierta, un acuerdo observable y una reflexión grupal","Un diagnóstico","Una calificación individual"],1,"El diseño solicita pregunta abierta, acuerdo concreto, observable y revisable, y pregunta de reflexión para el grupo."],
      ["En el caso del estudiante que se aísla, el plan de acompañamiento debe:",["Etiquetarlo como poco sociable","Incluir necesidad, habilidad, acción, estrategia grupal, participación y seguimiento","Publicar su situación en el grupo","Obligarlo a participar sin apoyos"],1,"El plan debe partir de una necesidad observable y contemplar acciones inclusivas, participación y seguimiento, sin diagnósticos ni etiquetas."],
      ["¿Cuál es un indicador de seguimiento apropiado para el plan?",["Una impresión general sobre el estudiante","Un cambio observable y revisable acordado con el estudiante","Una etiqueta permanente","La comparación pública con sus compañeros"],1,"La rúbrica valora acuerdos, indicadores y revisión del plan."],
      ["La herramienta prevista para el laboratorio de comunicación asertiva es:",["Genially","Correo electrónico","Hoja de cálculo","Kahoot exclusivamente"],0,"El documento especifica Genially para la secuencia dinámica de tres escenas."],
      ["En el foro del módulo 2 se solicita elegir una habilidad y:",["Definirla sin contexto","Explicar cómo enseñarla con una situación, frase modelo e indicador observable","Compartir datos identificables","Responder sin leer a los pares"],1,"La publicación debe conectar una habilidad con una situación, una frase modelo y una manera de observar si funciona."],
      ["¿Cuáles son las condiciones de la evaluación del módulo 2 indicadas en el diseño?",["10 preguntas aleatorias, 30 minutos sugeridos, dos intentos y 70 % de aprobación","5 preguntas, un intento y 50 %","20 preguntas sin límite de tiempo","10 preguntas, 60 minutos y 100 %"],0,"El diseño indica 10 preguntas aleatorias, tiempo sugerido de 30 minutos, dos intentos y aprobación del 70 %."]
    ]
  }
};

function getProgress(){try{return JSON.parse(localStorage.getItem(STORE_KEY))||{done:[],last:"m1"};}catch(e){return {done:[],last:"m1"};}}
function saveProgress(p){localStorage.setItem(STORE_KEY,JSON.stringify(p));}
function markDone(id){const p=getProgress();if(!p.done.includes(id))p.done.push(id);saveProgress(p);renderProgress();}
function renderProgress(){
  const p=getProgress(), total=10, count=p.done.length, pct=Math.round(count/total*100);
  const n=document.getElementById("progressNumber"), f=document.getElementById("progressFill"), d=document.getElementById("progressDetail");
  if(n)n.textContent=pct+"%";if(f)f.style.width=pct+"%";
  if(d)d.textContent=count+" de "+total+" hitos completados: "+(count? p.done.join(", "):"aún no has marcado actividades como completadas")+".";
}
function setupNav(){const b=document.getElementById("menuToggle"),n=document.getElementById("mainNav");if(b&&n)b.addEventListener("click",()=>{n.classList.toggle("open");b.setAttribute("aria-expanded",n.classList.contains("open")?"true":"false");});}
function setupHome(){
  renderProgress();const reset=document.getElementById("resetProgress");if(reset)reset.addEventListener("click",()=>{if(confirm("¿Quieres reiniciar todo el progreso guardado en este navegador?")){localStorage.removeItem(STORE_KEY);renderProgress();}});
}
function shuffle(arr){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function renderQuiz(moduleId){
  const host=document.getElementById("quizHost");if(!host)return;
  const data=MODULES[moduleId], questions=shuffle(data.questions).slice(0,10);host.innerHTML="";
  questions.forEach((q,i)=>{const box=document.createElement("div");box.className="quiz-question";box.innerHTML=`<p>${i+1}. ${q[0]}</p>`;q[1].forEach((opt,j)=>{const label=document.createElement("label");label.className="quiz-option";label.innerHTML=`<input type="radio" name="q${i}" value="${j}"> ${opt}`;box.appendChild(label);});host.appendChild(box);});
  const form=document.getElementById("quizForm");form.onsubmit=(ev)=>{ev.preventDefault();let score=0,details=[];questions.forEach((q,i)=>{const chosen=form.querySelector(`input[name="q${i}"]:checked`);const ok=chosen&&Number(chosen.value)===q[2];if(ok)score++;details.push(`<p><b>${i+1}. ${ok?"Correcto":"Para revisar"}:</b> ${q[3]}</p>`);});const pct=Math.round(score/questions.length*100),passed=pct>=70;const result=document.getElementById("quizResult");result.classList.add("show");result.innerHTML=`<strong>${score}/10 · ${pct}%</strong><p>${passed?"¡Has alcanzado el criterio de aprobación del 70 %.":"Aún no alcanzas el 70 %. Revisa la retroalimentación y vuelve a intentarlo."}</p>${details.join("")}`;if(passed)markDone(moduleId+"-quiz");result.scrollIntoView({behavior:"smooth",block:"nearest"});};
  document.getElementById("newQuiz").onclick=()=>renderQuiz(moduleId);
}
function setupModule(){
  const id=document.body.dataset.module;if(!id)return;const p=getProgress();p.last=id;saveProgress(p);renderQuiz(id);
  document.querySelectorAll("[data-complete]").forEach(btn=>btn.addEventListener("click",()=>{markDone(btn.dataset.complete);const msg=btn.parentElement.querySelector(".inline-feedback");if(msg)msg.textContent="Actividad marcada como realizada. Tu progreso se ha actualizado en este navegador.";btn.disabled=true;btn.textContent="✓ Actividad completada";}));
  const journal=document.getElementById("journalForm");if(journal){journal.addEventListener("submit",e=>{e.preventDefault();const values=[...journal.querySelectorAll("input,textarea,select")].map(x=>x.value).join("\n");localStorage.setItem("ie-journal",values);markDone("m1-activity1");document.getElementById("journalFeedback").textContent="Tu síntesis quedó guardada en este navegador. Recuerda publicarla también en el Padlet del curso.";});}
  const plan=document.getElementById("planForm");if(plan){plan.addEventListener("submit",e=>{e.preventDefault();const values=[...plan.querySelectorAll("input,textarea")].map(x=>x.value).join("\n");localStorage.setItem("ie-plan",values);markDone("m2-activity2");document.getElementById("planFeedback").textContent="Plan guardado localmente. Puedes utilizarlo para elaborar tu ficha visual en Genially o tu publicación en Padlet.";});}
}
document.addEventListener("DOMContentLoaded",()=>{setupNav();setupHome();setupModule();});
