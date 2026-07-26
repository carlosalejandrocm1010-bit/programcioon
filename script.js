/* ---------- Transformar RAW a un formato interno con opciones como objetos ---------- */
const BANK = RAW.map((item, idx) => ({
  id: idx,
  topic: item.c,
  tag: item.c,
  code: item.k || null,
  q: item.q,
  opts: item.o.map(([text, ok, why]) => ({ text, ok: !!ok, why }))
}));

let sessionQuestions = [], idx = 0, score = 0, answered = [], chosenIdx = [];

function shuffle(arr){
  const a = [...arr];
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

/* Prepara una copia de la pregunta con las opciones en orden aleatorio */
function prepareQuestion(q){
  const opts = shuffle(q.opts);
  return { ...q, opts };
}

function renderStart(){
  document.getElementById('fileLabel').textContent = 'recuperacion.py';
  document.getElementById('dots').innerHTML = '';
  document.getElementById('app').innerHTML = `
    <div class="card start">
      <span class="tag">SIMULADOR · POO + Django · Banco de ${BANK.length}</span>
      <h1>Recuperación — banco completo</h1>
      <p>${BANK.length} preguntas nuevas cubriendo slicing, comprehensions, UML, encapsulación, principios de POO, ORM de Django, depuración de vistas (función y clase), formularios e imports entre archivos. Cada respuesta trae explicación detallada, sea que aciertes o falles. Elige cuántas quieres practicar:</p>
      <div class="sizes" id="sizeOpts">
        <button class="sizebtn" data-n="10">10</button>
        <button class="sizebtn" data-n="20">20</button>
        <button class="sizebtn" data-n="30">30</button>
        <button class="sizebtn" data-n="${BANK.length}">Todas (${BANK.length})</button>
      </div>
      <div style="margin-top:24px;">
        <button class="nav" id="startBtn" disabled>Empezar simulación</button>
      </div>
    </div>`;
  let chosen = null;
  document.querySelectorAll('#sizeOpts .sizebtn').forEach(btn=>{
    btn.onclick = ()=>{
      document.querySelectorAll('#sizeOpts .sizebtn').forEach(b=>b.classList.remove('sel'));
      btn.classList.add('sel');
      chosen = parseInt(btn.dataset.n);
      document.getElementById('startBtn').disabled = false;
    };
  });
  document.getElementById('startBtn').onclick = ()=> startQuiz(chosen);
}

function startQuiz(n){
  const picked = shuffle(BANK).slice(0, n);
  sessionQuestions = picked.map(prepareQuestion);
  idx = 0; score = 0;
  answered = new Array(sessionQuestions.length).fill(null);
  chosenIdx = new Array(sessionQuestions.length).fill(null);
  renderDots();
  renderQuestion();
}

function renderDots(){
  const dotsEl = document.getElementById('dots');
  dotsEl.innerHTML = sessionQuestions.map((_,i)=>{
    let cls='';
    if(answered[i]===true) cls='ok';
    else if(answered[i]===false) cls='bad';
    else if(i===idx) cls='on';
    return `<span class="${cls}"></span>`;
  }).join('');
  document.getElementById('fileLabel').textContent = `recuperacion.py — pregunta ${idx+1}/${sessionQuestions.length}`;
}

function highlight(code){
  if(!code) return '';
  return code
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/(#.*)/g, '<span class="com">$1</span>')
    .replace(/\b(def|class|if|elif|else|return|import|from|for|in|not|and|or|self|raise|try|except|super|None|True|False|is)\b/g, '<span class="kw">$1</span>')
    .replace(/\b([a-zA-Z_]\w*)(?=\()/g, '<span class="fn">$1</span>')
    .replace(/('[^']*'|"[^"]*")/g, '<span class="str">$1</span>');
}

function renderQuestion(){
  const item = sessionQuestions[idx];
  const app = document.getElementById('app');
  const already = answered[idx] !== null;
  app.innerHTML = `
    <div class="card">
      <span class="tag">${item.tag}</span>
      ${item.code ? `<pre>${highlight(item.code)}</pre>` : ''}
      <div class="qtext">${item.q}</div>
      <div id="opts">
        ${item.opts.map((o,i)=>`
          <button class="opt" data-i="${i}" onclick="answer(${i})" ${already?'disabled':''}>${String.fromCharCode(97+i)}) ${o.text}</button>
          <div class="optExplain" id="exp-${i}">${o.why}</div>
        `).join('')}
      </div>
    </div>
    <div class="footer">
      <button class="ghost" onclick="prevQ()" ${idx===0?'disabled':''}>← Anterior</button>
      <button class="nav" id="nextBtn" onclick="nextQ()" ${already?'':'disabled'}>${idx===sessionQuestions.length-1?'Ver resultado':'Siguiente →'}</button>
    </div>`;
  if(already) revealAnswer(item, chosenIdx[idx]);
}

function answer(i){
  const item = sessionQuestions[idx];
  const correct = item.opts[i].ok;
  answered[idx] = correct;
  chosenIdx[idx] = i;
  if(correct) score++;
  revealAnswer(item, i);
  document.getElementById('nextBtn').disabled = false;
  renderDots();
}

function revealAnswer(item, chosen){
  const btns = document.querySelectorAll('#opts .opt');
  btns.forEach((b,i)=>{
    b.disabled = true;
    const opt = item.opts[i];
    if(opt.ok) b.classList.add('correct');
    else if(i===chosen) b.classList.add('wrong');
    const expEl = document.getElementById(`exp-${i}`);
    if(opt.ok || i===chosen){
      expEl.classList.add('show', opt.ok ? 'ok' : 'bad');
    }
  });
}

function nextQ(){
  if(idx < sessionQuestions.length-1){ idx++; renderDots(); renderQuestion(); }
  else renderResult();
}
function prevQ(){
  if(idx>0){ idx--; renderDots(); renderQuestion(); }
}

function renderResult(){
  const total = sessionQuestions.length;
  const pct = Math.round(score/total*100);
  const byTopic = {};
  sessionQuestions.forEach((item,i)=>{
    byTopic[item.topic] = byTopic[item.topic] || {ok:0,total:0};
    byTopic[item.topic].total++;
    if(answered[i]) byTopic[item.topic].ok++;
  });
  document.getElementById('fileLabel').textContent = 'recuperacion.py — resultado';
  document.getElementById('dots').innerHTML='';
  document.getElementById('app').innerHTML = `
    <div class="card result">
      <p class="score">${score}/${total}</p>
      <p class="msg">${pct}% — ${pct>=80?'Listo para el examen real.':pct>=60?'Vas bien, repasa los temas que fallaste.':'Repasa los temas fallidos antes de seguir practicando.'}</p>
      <div class="topics">
        ${Object.entries(byTopic).map(([t,v])=>`<div class="row"><span>${t}</span><span>${v.ok}/${v.total}</span></div>`).join('')}
      </div>
      <div style="margin-top:24px; display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
        <button class="nav" onclick="renderStart()">Elegir otra cantidad</button>
      </div>
    </div>`;
}

renderStart();
