window.__lite=false;
/* ========== 0. CAIXAS DE TEXTO COM VÁRIAS LINHAS, DATAS NO CHAT E AVISO DE BURLA ========== */
(function(){
  const toque=matchMedia('(pointer:coarse)').matches;
  [['texto',()=>enviarSala('Geral','texto')],['textoCurso',()=>enviarSala(salaCurso,'textoCurso')],['textoIA',()=>enviarIA()]].forEach(([id,enviar])=>{
    const i=document.getElementById(id);if(!i)return;
    const t=document.createElement('textarea');
    t.id=id;t.placeholder=i.placeholder;t.maxLength=i.maxLength>0?i.maxLength:500;t.rows=1;t.className=i.className;
    i.replaceWith(t);
    const ajustar=()=>{t.style.height='auto';t.style.height=Math.min(t.scrollHeight,120)+'px';};
    t.addEventListener('input',ajustar);
    t.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!toque){e.preventDefault();enviar();setTimeout(ajustar,50);}});
    const b=t.parentElement.querySelector('.icon-btn:last-child');
    if(b)b.addEventListener('click',()=>setTimeout(ajustar,80));
    setInterval(()=>{if(!t.value&&t.style.height&&t.style.height!=='auto')t.style.height='auto';},800);
  });
  const css=document.createElement('style');
  css.textContent='.input-area textarea{flex:1;border-radius:22px;padding:12px 16px;margin:0;border:none;background:var(--card);color:var(--text);font-size:16px;outline:none;resize:none;max-height:120px;line-height:1.35;font-family:inherit;overflow-y:auto}.input-area{align-items:flex-end!important}.bubble{white-space:pre-wrap}.dia-sep{display:table;margin:12px auto;font-size:12px;padding:4px 14px;border-radius:12px;background:var(--card);color:var(--text);opacity:.85}.burla{font-size:11px;color:#ffb800;margin-top:4px}';
  document.head.appendChild(css);
  const ultimoDia={};
  window.__sepReset=c=>{delete ultimoDia[c];};
  window.__sepData=function(cid,t){
    if(!t||typeof t!=='number')return;
    const d=new Date(t),k=d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();
    if(ultimoDia[cid]===k)return;ultimoDia[cid]=k;
    const hj=new Date(),ont=new Date(Date.now()-864e5),igual=(a,b)=>a.toDateString()===b.toDateString();
    const rot=igual(d,hj)?'Hoje':igual(d,ont)?'Ontem':d.toLocaleDateString('pt-AO',{day:'numeric',month:'long',year:d.getFullYear()===hj.getFullYear()?undefined:'numeric'});
    const c=document.getElementById(cid);if(!c)return;
    const sp=document.createElement('div');sp.className='dia-sep';sp.textContent=rot;c.appendChild(sp);
  };
  const RE=/(https?:\/\/|www\.|\.com\b|bit\.ly)|multicaixa|\biban\b|transfer[eê]ncia|unitel\s*money|bitcoin|invest(e|imento)|ganha(r)? dinheiro|pr[eé]mio|c[oó]digo de (verifica|confirma)|\bpin\b|dep[oó]sito/i;
  window.__burla=t=>RE.test(String(t||''));
})();

/* extras.js — Rede Cabinda Pro: aba Aprender + segurança. Carregar DEPOIS do script principal. */

/* ========== 1. ABA 🎓 APRENDER ========== */
(function(){
const $=id=>document.getElementById(id);
const L={
"👋 Básico":[["mbote","olá"],["matondo","obrigado"],["Nzambi","Deus"],["zola","amar"],["nzola","amor"],["kyese","alegria"],["mpasi","dor"],["nzala","fome"],["vita","guerra"],["mfiba","beijo"]],
"👨‍👩‍👧 Família e gente":[["ngudi","mãe"],["mama","mãe"],["tata","pai"],["mpangi","irmão, irmã"],["nsanga","irmã"],["mwana","criança, filho"],["n'kundi","amigo"],["muntu","pessoa, homem"],["yakala","homem"],["mfumu","chefe"],["nzenza","estrangeiro"]],
"🌿 Natureza":[["maza","água"],["tiya","fogo"],["mvula","chuva"],["ngonde","lua"],["ntetembwa","estrela"],["n'ti","árvore"],["mfinda","floresta"],["lukaya","folha"],["luvuma","flor"],["senge","areia"],["nsi","chão, terra"]],
"🐾 Animais":[["nsusu","galinha"],["mbumba","gato"],["nkombo","cabra"],["ngombe","boi"],["nzau","elefante"],["ngo","leopardo"],["nkewa","macaco"],["nyoka","cobra"],["nkosi","leão"],["ngandu","crocodilo"]],
"🧍 Corpo e alma":[["nwa","boca"],["dinu","dente"],["lubini","língua"],["nsuki","cabelo"],["nima","costas"],["nitu","corpo"],["moyo","alma"],["mwanda","espírito"],["dilu","choro"]],
"🔢 Números e tempo":[["kole","dois"],["tanu","cinco"],["kumi","dez"],["lumbu","dia"]],
"🏃 Verbos":[["dya","comer"],["nwa","beber"],["leka","dormir"],["lundumuka","correr"],["dyata","andar"],["vova","falar"],["vana","dar"],["dila","chorar"],["yimbila","cantar"],["sumba","comprar"],["longoka","aprender"],["zaya","saber"],["longa","ensinar"],["zibula","abrir"],["kanga","fechar"],["kota","entrar"],["vingila","esperar"],["sadisa","ajudar"],["sukula","lavar"],["soneka","escrever"],["telama","levantar(-se)"]],
"🏡 Casa e dia a dia":[["nzo","casa"],["mbanza","cidade"],["vata","aldeia"],["nzila","caminho"],["mfulu","cama"],["kunda","cadeira"],["lekwa","cesto"],["tiba","banana"],["lukasa","feijão"],["nzimbu","dinheiro"],["sikola","escola"],["n'kanda","livro"],["n'kinzi","festa"],["n'siku","lei"],["n'lungu","canoa, barco"],["lwazi","machado"],["nsengo","enxada"],["nzanza","flecha"],["tadi","ferro"]],
"🎨 Qualidades":[["m'bi","feio"]]
};
const MINHAS="⭐ Minhas palavras";
try{const vistos=new Set(BASE.map(w=>w[1].toLowerCase()));Object.values(L).forEach(l=>l.forEach(([k,sg])=>{if(!vistos.has(k.toLowerCase())){vistos.add(k.toLowerCase());BASE.push(['Kikongo',k,sg]);}}));}catch(e){}
const ler=k=>{try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}};
const gravar=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let atual=null;

const aba=document.createElement('div');
aba.className='tab';aba.textContent='🎓 Aprender';
aba.onclick=function(){trocarTab('aprender',this);proxima();};
const tabs=$('tabsApp');tabs.insertBefore(aba,tabs.lastElementChild);

const p=document.createElement('div');p.id='aprender';p.className='painel';
p.innerHTML=`<div class="barra-topo">🎓 Aprender Kikongo</div><div class="dic">
<select id="apTema"></select>
<div class="dia"><small id="apProg"></small><b id="apPal">-</b><span id="apSig" style="visibility:hidden"></span></div>
<button class="btn alt" id="apVer">👁️ Ver significado</button>
<button class="btn" id="apSei">✅ Já sei</button>
<button class="btn danger" id="apNao">🔁 Ainda não</button>
<h3 class="sec">📥 Importar do dicionário</h3>
<textarea id="apTxt" rows="6" placeholder="Cola aqui o texto de uma página do dicionário, ou escreve:&#10;palavra = significado" style="width:100%;padding:12px;background:var(--card);color:var(--text);border:2px solid transparent;border-radius:12px;font-size:16px"></textarea>
<button class="btn alt" id="apAdd">Ler e guardar palavras</button>
<p class="aviso">Aceita linhas do dicionário (ex.: Água S. maza, n'langu) ou "kikongo = português". Revê a grafia antes de partilhar. Só importa o que tens autorização para usar.</p></div>`;
document.querySelector('.container').appendChild(p);

$('apTema').innerHTML=Object.keys(L).concat(MINHAS).map(t=>`<option>${t}</option>`).join('');
$('apTema').onchange=proxima;

function lista(){const t=$('apTema').value;return t===MINHAS?ler('apMinhas'):L[t];}
function proxima(){
  const lst=lista(),sab=ler('apSabidas'),pend=lst.filter(w=>!sab.includes(w[0]+'|'+w[1]));
  $('apProg').textContent=(lst.length-pend.length)+' de '+lst.length+' aprendidas';
  $('apSig').style.visibility='hidden';
  if(!pend.length){atual=null;$('apPal').textContent=lst.length?'🎉 Tema completo!':'Sem palavras aqui ainda';$('apSig').textContent='';return;}
  atual=pend[Math.floor(Math.random()*pend.length)];
  $('apPal').textContent=atual[0];$('apSig').textContent=atual[1];
}
$('apVer').onclick=()=>{$('apSig').style.visibility='visible';};
$('apNao').onclick=proxima;
$('apSei').onclick=()=>{
  if(!atual)return;
  const s=ler('apSabidas');s.push(atual[0]+'|'+atual[1]);gravar('apSabidas',s);
  if(navigator.vibrate)navigator.vibrate(60);proxima();
};

function lerTexto(txt){
  const out=[];
  txt.split('\n').forEach(l=>{
    l=l.trim();if(!l)return;
    if(l.includes('=')){const a=l.split('=');if(a[0].trim()&&a[1].trim())out.push([a[0].trim().slice(0,40),a.slice(1).join('=').trim().slice(0,80)]);return;}
    const m=l.match(/^([A-Za-zÀ-ÿ\-]+)\s+(?:[SsVv]\.?|Adj\.?|Adv\.?|Interj\.?|Arij\.?|Atij\.?)\s*(.+)$/);
    if(!m)return;
    const k=m[2].split(/[;:(]/)[0].replace(/\.$/,'').split(',').map(s=>s.trim()).filter(Boolean).slice(0,3).join(', ');
    if(k)out.push([k.slice(0,40),m[1]]);
  });
  return out;
}

$('apAdd').onclick=()=>{
  const novas=lerTexto($('apTxt').value).slice(0,500);
  if(!novas.length)return alert('Não encontrei palavras. Usa linhas do dicionário ou "kikongo = português".');
  if(!confirm('Encontrei '+novas.length+' palavras. Guardar?'))return;
  gravar('apMinhas',ler('apMinhas').concat(novas));
  if(typeof db!=='undefined'&&db&&confirm('Partilhar estas palavras com toda a Rede?')){
    const u={};
    novas.forEach(w=>{u[db.ref('dicionario').push().key]={lingua:'Kikongo',palavra:w[0],sig:w[1],por:nome};});
    db.ref('dicionario').update(u).then(()=>alert('Partilhado com a Rede! ✅')).catch(()=>alert('Não foi possível partilhar. Verifica as regras do Firebase.'));
  }
  $('apTxt').value='';$('apTema').value=MINHAS;proxima();
};
})();

/* ========== 2. SEGURANÇA (servidor da IA, limites, denúncias, painel Admin) ========== */
(function(){
const WORKER='https://rede-cabinda-ia.barackfernando22.workers.dev';
const $=id=>document.getElementById(id);
const TS=()=>firebase.database.ServerValue.TIMESTAMP;

// Esconde o pedido da chave GROQ (agora a chave fica no servidor)
try{localStorage.setItem('apiKey','gsk_servidor');}catch(e){}
['kConta','kLogin','rKey'].forEach(i=>{const e=$(i);if(e){e.value='gsk_servidor';e.style.display='none';}});
document.querySelectorAll('.aviso').forEach(a=>{if(/Chave grátis/.test(a.textContent))a.style.display='none';});

// IA passa pelo servidor
window.chamarGroq=async function(msgs,signal){
  const im=window.__imgIA||null;window.__imgIA=null;
  const t=await firebase.auth().currentUser.getIdToken();
  const r=await fetch(WORKER+'/ia',{method:'POST',signal,
    headers:{'Content-Type':'application/json','Authorization':'Bearer '+t},
    body:JSON.stringify({mensagens:msgs.filter(m=>m.role!=='system').slice(-10),nome,curso:cursoAtual,idioma:$('idiomaSelect').value,imagem:im||undefined,modo:window.__modoIA||'rapido'})});
  const d=await r.json().catch(()=>({}));
  if(r.ok)return d;
  const e=new Error(d.erro||('Erro '+r.status));e.status=r.status;throw e;
};

// Enviar mensagem com limite de velocidade
window.enviarSala=function(sala,inputId){
  const el=$(inputId),texto=el.value.trim();
  if(!texto||!db)return;
  const k=db.ref('msgs/'+sala).push().key,u={};
  u['msgs/'+sala+'/'+k]={uid,nome,curso:cursoAtual,texto:texto.slice(0,500),hora:TS()};
  u['limite/'+uid]=TS();
  db.ref().update(u).then(()=>{const t=parseInt(lerLS('statsMsg','0'))+1;gravarLS('statsMsg',t);$('statsMsg').textContent=t;})
   .catch(()=>alert('Mensagem não enviada. Espera 2 segundos entre mensagens, ou a tua conta pode estar suspensa.'));
  el.value='';
};

// Ler mensagens, com botão de denunciar
window.carregarSala=function(sala,cid){
  const ref=db.ref('msgs/'+sala).limitToLast(100);
  ref.on('child_added',s=>{
    const m=s.val();if(!m||!m.texto)return;
    const minha=m.uid?m.uid===uid:m.nome===nome;
    const hora=new Date(m.hora).toLocaleTimeString('pt-AO',{hour:'2-digit',minute:'2-digit'});
    const d=addMsg(cid,m.nome,(minha?'':'<div class="nome">'+esc(m.nome)+'</div>')+esc(m.texto)+'<div class="hora">'+hora+(minha?'':' <span class="den" style="cursor:pointer">⚠️</span>')+'</div>',minha?'mine':'');
    d.dataset.k=s.key;
    const b=d.querySelector('.den');if(b)b.onclick=()=>denunciar(sala,s.key,m);
    if(!minha&&m.hora>inicio){
      if($('somMsg').checked)tocarSom();
      if($('vibrar').checked&&navigator.vibrate)navigator.vibrate(200);
    }
  },()=>addMsg(cid,'Sistema','⚠️ Sem permissão para ler. Confirma o email ou a conta pode estar suspensa.','bot'));
  ref.on('child_removed',s=>{const e=$(cid).querySelector('[data-k="'+s.key+'"]');if(e)e.remove();});
};
function denunciar(sala,key,m){
  if(!confirm('Denunciar esta mensagem?'))return;
  db.ref('denuncias/'+key+'_'+uid).set({sala,key,autor:m.uid||'',nome:m.nome,texto:String(m.texto).slice(0,200),hora:TS()})
    .then(()=>alert('Denúncia enviada. Obrigado!')).catch(()=>alert('Já denunciaste esta mensagem.'));
}

// Ranking com limites
window.responder=function(b,o){
  if(respondido)return;respondido=true;
  if(o===certa){
    b.classList.add('ok');seq++;
    pontos+=10+Math.min(seq-1,5)*2;
    if(navigator.vibrate)navigator.vibrate(60);
    db.ref('ranking/'+uid).set({nome,curso:cursoAtual,pontos,ultimo:TS()}).catch(()=>{});
  }else{
    b.classList.add('no');seq=0;
    [...$('opcoes').children].forEach(x=>{if(x.textContent===certa)x.classList.add('ok');});
  }
  $('meusPontos').textContent=pontos;
  $('seqTxt').textContent='Sequência: '+seq+(seq>=3?' 🔥':'');
  setTimeout(novaPergunta,1300);
};

// Painel do dono
const _abrir=window.abrirApp;
window.abrirApp=async function(...a){
  await _abrir.apply(this,a);
  if(!db||!uid)return;
  db.ref('admins/'+uid).once('value').then(s=>{if(s.val()===true)criarAdmin();}).catch(()=>{});
};
function criarAdmin(){
  if($('admin'))return;
  const aba=document.createElement('div');aba.className='tab';aba.textContent='🛡️ Admin';
  aba.onclick=function(){trocarTab('admin',this);carregarAdmin();};
  const tabs=$('tabsApp');tabs.insertBefore(aba,tabs.lastElementChild);
  const p=document.createElement('div');p.id='admin';p.className='painel';
  p.innerHTML='<div class="barra-topo">🛡️ Segurança (só dono)</div><div class="dic"><button class="btn alt" id="admAtu">🔄 Atualizar</button><h3 class="sec">🚨 Alertas do servidor</h3><div id="admLogs"></div><h3 class="sec">⚠️ Denúncias</h3><div id="admDen"></div><h3 class="sec">⛔ Banidos</h3><div id="admBan"></div></div>';
  document.querySelector('.container').appendChild(p);
  $('admAtu').onclick=carregarAdmin;
}
function botoes(el,lista){
  lista.forEach(([n,f])=>{
    const b=document.createElement('button');b.className='opt';b.textContent=n;
    b.onclick=async()=>{try{await f();}catch(e){alert('Falhou: '+e.message);}carregarAdmin();};
    el.appendChild(b);
  });
}
async function carregarAdmin(){
  const t=await firebase.auth().currentUser.getIdToken();
  fetch(WORKER+'/admin/logs',{headers:{Authorization:'Bearer '+t}}).then(r=>r.json()).then(d=>{
    $('admLogs').innerHTML=(d.logs||[]).map(l=>'<div class="item"><small>'+esc(l.tipo)+'</small> '+new Date(l.t).toLocaleString('pt-AO')+'<br><i>uid '+esc(l.uid)+' · '+esc(l.detalhe)+'</i></div>').join('')||'<p class="aviso">Sem alertas ✅</p>';
  }).catch(()=>{$('admLogs').innerHTML='<p class="aviso">Não consegui ligar ao servidor.</p>';});
  db.ref('denuncias').limitToLast(30).once('value').then(s=>{
    const box=$('admDen');box.innerHTML='';
    s.forEach(c=>{
      const d=c.val(),el=document.createElement('div');el.className='item';
      el.innerHTML='<small>'+esc(d.nome)+'</small> '+esc(d.texto)+'<br>';
      botoes(el,[
        ['🗑️ Apagar mensagem',async()=>{await db.ref('msgs/'+d.sala+'/'+d.key).remove();await db.ref('denuncias/'+c.key).remove();}],
        ['⛔ Banir autor',async()=>{if(!d.autor)throw new Error('mensagem antiga, sem autor');await db.ref('banidos/'+d.autor).set({nome:d.nome,hora:TS()});await db.ref('denuncias/'+c.key).remove();}],
        ['Ignorar',()=>db.ref('denuncias/'+c.key).remove()]
      ]);
      box.appendChild(el);
    });
    if(!box.children.length)box.innerHTML='<p class="aviso">Sem denúncias ✅</p>';
  }).catch(()=>{});
  db.ref('banidos').once('value').then(s=>{
    const box=$('admBan');box.innerHTML='';
    s.forEach(c=>{
      const d=c.val(),el=document.createElement('div');el.className='item';
      el.innerHTML='<small>'+esc((d&&d.nome)||c.key)+'</small><br>';
      botoes(el,[['✅ Desbanir',()=>db.ref('banidos/'+c.key).remove()]]);
      box.appendChild(el);
    });
    if(!box.children.length)box.innerHTML='<p class="aviso">Ninguém banido.</p>';
  }).catch(()=>{});
}
})();

/* ========== 3. CHAT MELHORADO: fotos, emojis, menu (segurar na mensagem), sem Fiote ========== */
(function(){
const $=id=>document.getElementById(id);
const TS=()=>firebase.database.ServerValue.TIMESTAMP;
let admin=false;

// Idioma: sem Fiote
const sel=$('idiomaSelect');
if(sel)[...sel.options].forEach(o=>{if(o.value==='fiote')o.remove();});
try{if(localStorage.getItem('idioma')==='fiote')localStorage.setItem('idioma','kikongo');}catch(e){}

// Dica por baixo da barra das salas
['chat','curso'].forEach(id=>{const b=document.querySelector('#'+id+' .barra-topo');if(b)b.insertAdjacentHTML('afterend','<div style="font-size:11px;color:#8696a0;text-align:center;padding:4px;background:var(--bg)">Segura numa mensagem para ver as opções</div>');});

// Saber se é dono
const _a=window.abrirApp;
window.abrirApp=async function(...a){
  await _a.apply(this,a);
  if(!db||!uid)return;
  db.ref('admins/'+uid).once('value').then(s=>{admin=s.val()===true;}).catch(()=>{});
};

const respostas={},barrasResp={},cache={};
function mostrarResp(rid){
  const o=respostas[rid],b=barrasResp[rid];if(!b)return;
  if(!o){b.style.display='none';b.textContent='';return;}
  b.style.display='flex';
  b.innerHTML='<div style="flex:1;min-width:0;border-left:3px solid var(--dourado);padding-left:8px;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"><b></b> <span></span></div><button class="icon-btn" style="width:32px;height:32px;font-size:14px">✕</button>';
  b.querySelector('b').textContent='↩️ '+o.n;
  b.querySelector('span').textContent=o.t;
  b.querySelector('button').onclick=()=>{respostas[rid]=null;mostrarResp(rid);};
}
function definirResp(sala,key,m){
  const rid=sala==='Geral'?'texto':'textoCurso';
  respostas[rid]={k:key,n:String(m.nome).slice(0,30),t:((m.img&&m.texto==='📷 Foto')?'📷 Foto':String(m.texto||'📷 Foto')).slice(0,100)};
  mostrarResp(rid);$(rid).focus();
}
function irPara(cid,k){
  const e=$(cid).querySelector('[data-k="'+k+'"]');
  if(!e)return alert('A mensagem original já não está no ecrã (é muito antiga ou foi apagada).');
  e.scrollIntoView({block:'center',behavior:'smooth'});
  const bb=e.querySelector('.bubble');bb.style.outline='2px solid var(--dourado)';setTimeout(()=>{bb.style.outline='';},1400);
}
function seg(el,fn){
  let t;
  const ini=()=>{t=setTimeout(()=>{fn();if(navigator.vibrate)navigator.vibrate(30);},500);};
  const fim=()=>clearTimeout(t);
  el.addEventListener('touchstart',ini,{passive:true});
  ['touchend','touchmove','touchcancel'].forEach(e=>el.addEventListener(e,fim,{passive:true}));
  el.addEventListener('contextmenu',e=>{e.preventDefault();fn();});
}
function ver(src,key){
  const d=document.createElement('div');
  d.style.cssText='position:fixed;inset:0;background:#000e;z-index:99;overflow:auto;display:flex;align-items:center;justify-content:center';
  const im=document.createElement('img');im.src=src;im.style.cssText='max-width:100%;max-height:100vh;margin:auto';
  const x=document.createElement('button');x.textContent='✕';x.className='icon-btn';x.style.cssText='position:fixed;top:12px;right:12px;z-index:100';
  const st=document.createElement('div');st.style.cssText='position:fixed;bottom:14px;left:0;right:0;text-align:center;color:#fff;font-size:13px;z-index:100;pointer-events:none';
  let zoom=false;
  im.onclick=()=>{zoom=!zoom;im.style.maxWidth=zoom?'none':'100%';im.style.maxHeight=zoom?'none':'100vh';d.style.display=zoom?'block':'flex';};
  x.onclick=()=>d.remove();
  d.append(im,x,st);document.body.appendChild(d);
  if(key){
    st.textContent='A carregar a qualidade completa…';
    db.ref('fotos/'+key+'/d').once('value').then(s=>{const v=s.val();if(v&&OKIMG.test(v)){im.src=v;st.textContent='Toca na foto para ampliar';}else st.textContent='';}).catch(()=>{st.textContent='';});
  }else st.textContent='Toca na foto para ampliar';
}
function apagar(sala,key,m){
  const u={};u['msgs/'+sala+'/'+key]=null;if(m.full)u['fotos/'+key]=null;
  return db.ref().update(u);
}
function menu(sala,key,m,minha){
  const velho=$('menuMsg');if(velho)velho.remove();
  const w=document.createElement('div');w.id='menuMsg';
  w.style.cssText='position:fixed;inset:0;background:#0008;z-index:98;display:flex;align-items:flex-end';
  const c=document.createElement('div');
  c.style.cssText='width:100%;max-width:900px;margin:0 auto;background:var(--bg2);border-radius:18px 18px 0 0;padding:14px';
  w.appendChild(c);w.onclick=e=>{if(e.target===w)w.remove();};
  const add=(t,f,cl)=>{
    const b=document.createElement('button');b.className='btn '+(cl||'alt');b.textContent=t;
    b.onclick=async()=>{w.remove();try{await f();}catch(e){alert('Não foi possível: '+e.message);}};
    c.appendChild(b);
  };
  add('↩️ Responder',()=>definirResp(sala,key,m));
  if(m.texto&&navigator.clipboard)add('📋 Copiar texto',()=>navigator.clipboard.writeText(m.texto));
  if(minha)add('🗑️ Apagar a minha mensagem',()=>apagar(sala,key,m),'danger');
  else add('⚠️ Denunciar mensagem',()=>db.ref('denuncias/'+key+'_'+uid).set({sala,key,autor:m.uid||'',nome:m.nome,texto:String(m.texto||'📷').slice(0,200),hora:TS()}).then(()=>alert('Denúncia enviada. Obrigado!')));
  if(admin){
    if(!minha)add('🛡️ Apagar (dono)',()=>apagar(sala,key,m),'danger');
    if(!minha&&m.uid)add('⛔ Banir '+m.nome,async()=>{if(confirm('Banir '+m.nome+'?'))await db.ref('banidos/'+m.uid).set({nome:m.nome,hora:TS()});},'danger');
  }
  add('Cancelar',()=>{});
  document.body.appendChild(w);
}

const OKIMG=/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/;
window.carregarSala=function(sala,cid){
  const ref=db.ref('msgs/'+sala).limitToLast(window.__lite?15:60);
  ref.on('child_added',s=>{
    const m=s.val();if(!m||(!m.texto&&!m.img))return;if(window.__bloq&&window.__bloq.has(m.uid))return;
    const minha=m.uid?m.uid===uid:m.nome===nome;
    const hora=new Date(m.hora).toLocaleTimeString('pt-AO',{hour:'2-digit',minute:'2-digit'});
    const img=!window.__lite&&m.img&&OKIMG.test(m.img)?'<img class="fotoMsg" alt="foto" style="width:100%;max-width:200px;max-height:200px;object-fit:cover;border-radius:10px;display:block;margin:4px 0;cursor:pointer">':'';
    const txt=(m.img&&m.texto==='📷 Foto')?(window.__lite?'📷 Foto (Modo Lite)':''):esc(m.texto||'');
    let cit='';
    if(m.resp&&typeof m.resp==='object'&&/^[-\w]{1,40}$/.test(String(m.resp.k))){
      cit='<div class="cit" style="border-left:3px solid var(--dourado);background:#0003;border-radius:8px;padding:4px 8px;margin-bottom:4px;font-size:12px;cursor:pointer;overflow:hidden"><img class="qimg" alt="" style="float:right;width:34px;height:34px;object-fit:cover;border-radius:6px;margin-left:6px"><b>'+esc(String(m.resp.n||'').slice(0,30))+'</b><br>'+esc(String(m.resp.t||'').slice(0,100))+'</div>';
    }
    window.__sepData(cid,m.hora);
    const avisoB=(!minha&&window.__burla(m.texto))?'<div class="burla">⚠️ Cuidado: não envies dinheiro, senhas nem códigos.</div>':'';
    const d=addMsg(cid,m.nome,(minha?'':'<div class="nome">'+esc(m.nome)+(sala==='Geral'&&m.curso?' <span class="ctag">'+esc(String(m.curso).slice(0,40))+'</span>':'')+'</div>')+cit+img+txt+avisoB+'<div class="hora">'+hora+'</div>',minha?'mine':'');
    d.dataset.k=s.key;cache[s.key]=m;
    const q=d.querySelector('.cit');
    if(q){q.onclick=()=>irPara(cid,m.resp.k);const qi=d.querySelector('.qimg'),o=cache[m.resp.k];if(qi){if(o&&o.img&&OKIMG.test(o.img))qi.src=o.img;else qi.remove();}}
    const f=d.querySelector('.fotoMsg');if(f){f.src=m.img;f.onclick=()=>ver(m.img,m.full?s.key:null);}
    seg(d.querySelector('.bubble'),()=>(window.menuMsg||menu)(sala,s.key,m,minha,cid));
    if(!minha&&m.hora>inicio){
      if($('somMsg').checked)tocarSom();
      if($('vibrar').checked&&navigator.vibrate)navigator.vibrate(200);
      if(window.notificarMsg)window.notificarMsg(sala,cid,m);
    }
  },()=>addMsg(cid,'Sistema','⚠️ Sem permissão para ler. Confirma o email ou a conta pode estar suspensa.','bot'));
  ref.on('child_removed',s=>{const e=$(cid).querySelector('[data-k="'+s.key+'"]');if(e)e.remove();});
};

function enviar(sala,texto,img,full,resp){
  if(!db)return;
  const k=db.ref('msgs/'+sala).push().key,u={},m={uid,nome,curso:cursoAtual,texto:texto.slice(0,500),hora:TS()};
  if(img)m.img=img;
  if(resp)m.resp=resp;
  if(full){m.full=true;u['fotos/'+k]={uid,d:full};}
  u['msgs/'+sala+'/'+k]=m;u['limite/'+uid]=TS();
  db.ref().update(u).then(()=>{const t=parseInt(lerLS('statsMsg','0'))+1;gravarLS('statsMsg',t);$('statsMsg').textContent=t;})
   .catch(()=>alert('Não enviada. Espera 2 segundos entre mensagens, ou a tua conta pode estar suspensa.'));
}
window.enviarSala=function(sala,inputId){
  const el=$(inputId),t=el.value.trim();
  if(!t)return;
  enviar(sala,t,null,null,respostas[inputId]);respostas[inputId]=null;mostrarResp(inputId);el.value='';
};

function reduzir(im,max,q,limite){
  let url='';
  for(let i=0;i<8;i++){
    const r=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');
    c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);
    c.getContext('2d').drawImage(im,0,0,c.width,c.height);
    url=c.toDataURL('image/jpeg',q);
    if(url.length<=limite)return url;
    max*=0.85;q=Math.max(0.45,q-0.06);
  }
  throw new Error('grande');
}
function comprimir(f){
  return new Promise((ok,err)=>{
    const im=new Image(),u=URL.createObjectURL(f);
    im.onload=()=>{URL.revokeObjectURL(u);try{ok({thumb:reduzir(im,560,0.7,90000),full:reduzir(im,1280,0.82,380000)});}catch(e){err(e);}};
    im.onerror=()=>err(new Error('img'));
    im.src=u;
  });
}

const EMOJIS=['😀','😂','😍','🙏','👍','❤️','🔥','🎉','😢','😮','👏','🙌','🇦🇴','🌍','💪','🤝'];
function ferramentas(inputId,salaFn){
  const inp=$(inputId);if(!inp||inp.dataset.f)return;inp.dataset.f='1';
  const area=inp.parentElement,painel=area.parentElement;
  const mk=t=>{const b=document.createElement('button');b.className='icon-btn';b.textContent=t;return b;};
  const foto=mk('📷'),emo=mk('😊');
  const file=document.createElement('input');file.type='file';file.accept='image/*';file.style.display='none';
  const barra=document.createElement('div');
  barra.style.cssText='display:none;flex-wrap:wrap;gap:6px;padding:8px 12px;background:var(--bg2);border-top:2px solid #222';
  EMOJIS.forEach(e=>{const b=document.createElement('button');b.className='icon-btn';b.textContent=e;b.onclick=()=>{inp.value+=e;inp.focus();};barra.appendChild(b);});
  foto.onclick=()=>file.click();
  if(window.__lite)foto.style.display='none';
  emo.onclick=()=>{barra.style.display=barra.style.display==='none'?'flex':'none';};
  file.onchange=async()=>{
    const f=file.files[0];file.value='';if(!f)return;
    if(!f.type.startsWith('image/'))return alert('Escolhe uma imagem.');
    try{const r=await comprimir(f);enviar(salaFn(),inp.value.trim()||'📷 Foto',r.thumb,r.full,respostas[inputId]);respostas[inputId]=null;mostrarResp(inputId);inp.value='';}
    catch(e){alert('Não consegui preparar a imagem. Tenta outra mais pequena.');}
  };
  area.insertBefore(foto,inp);area.insertBefore(emo,inp);area.appendChild(file);painel.insertBefore(barra,area);
  const br=document.createElement('div');
  br.style.cssText='display:none;align-items:center;gap:8px;padding:6px 12px;background:var(--bg2);border-top:2px solid #222';
  barrasResp[inputId]=br;painel.insertBefore(br,area);
}
ferramentas('texto',()=>'Geral');
ferramentas('textoCurso',()=>salaCurso);
window._rc={definirResp,apagar,enviar,ver};
})();

/* ========== 4. ASSISTENTE FLUTUANTE: botão 🤖 no canto, em todas as abas ========== */
(function(){
const $=id=>document.getElementById(id);
const GUIA='Contexto da app Rede Cabinda Pro (usa só isto para explicar a app): abas Geral e Curso (chat; toca 📷 para foto e 😊 para emojis; segura numa mensagem para Reagir, Responder, Reencaminhar, Favoritar, Copiar, Denunciar ou Apagar a tua), IA (perguntas), Dicionário (palavras em Kikongo e outras línguas; podes ensinar palavras), Desafio (quiz de palavras com pontos e ranking), África (cultura), Config (tema, som, idioma). Responde em no máximo 5 frases curtas, passo a passo, sem inventar funções. Se pedirem Kikongo, ensina palavras simples e avisa quando não tiveres certeza.';
const CHIPS=[['❓ Como uso a app?','Como uso a app? Explica as abas.'],['📖 Ensina-me Kikongo','Ensina-me 5 palavras simples em Kikongo.'],['🏆 Como ganho pontos?','Como ganho pontos no Desafio?'],['📷 Como mando fotos?','Como mando fotos e respondo a mensagens?']];
let hist=[],ocupado=false;

const fab=document.createElement('button');
fab.id='fabIA';fab.textContent='🤖';fab.title='Assistente IA';
fab.style.cssText='position:fixed;right:14px;bottom:92px;width:56px;height:56px;border-radius:50%;border:2px solid var(--dourado);background:linear-gradient(135deg,#8b5cf6,#00a8ff);color:#fff;font-size:26px;cursor:pointer;z-index:90;box-shadow:0 4px 14px #0008;display:none';
const painel=document.createElement('div');
painel.id='ajPainel';
painel.style.cssText='position:fixed;left:0;right:0;bottom:0;max-width:900px;margin:0 auto;height:72vh;background:var(--bg);border-radius:18px 18px 0 0;z-index:95;display:none;flex-direction:column;box-shadow:0 -6px 24px #000a;overflow:hidden';
painel.innerHTML='<div class="barra-topo" style="display:flex;justify-content:space-between;align-items:center"><span>🤖 Assistente IA Cabinda</span><button class="icon-btn" id="ajX" style="width:32px;height:32px;font-size:14px">✕</button></div><div class="msgs" id="ajMsgs"></div><div id="ajChips" style="display:flex;gap:6px;overflow-x:auto;padding:8px 12px;background:var(--bg2);border-top:2px solid #222"></div><div class="input-area"><input id="ajTxt" maxlength="650" placeholder="Pergunta como usar a app, ou pede ajuda..."><button class="icon-btn" id="ajEnv">➤</button></div>';
document.body.append(fab,painel);

CHIPS.forEach(([t,q])=>{
  const b=document.createElement('button');b.textContent=t;
  b.style.cssText='white-space:nowrap;padding:8px 12px;border-radius:18px;border:1px solid var(--dourado);background:var(--card);color:var(--text);font-size:13px;cursor:pointer';
  b.onclick=()=>perguntar(q);$('ajChips').appendChild(b);
});

function abrir(){
  painel.style.display='flex';fab.style.display='none';
  if(!$('ajMsgs').children.length)addMsg('ajMsgs','IA','<b>🤖 IA Cabinda:</b><br>Olá '+esc(nome)+'! Posso explicar como usar a app, ajudar nos estudos ou ensinar palavras em Kikongo. Em que posso ajudar?','bot');
  setTimeout(()=>$('ajTxt').focus(),100);
}
function fechar(){painel.style.display='none';fab.style.display='block';}

async function perguntar(q){
  q=(q||$('ajTxt').value).trim();
  if(q&&window.__cmd&&window.__cmd(q)){$('ajTxt').value='';fechar();return;}
  if(!q||ocupado)return;
  $('ajTxt').value='';
  addMsg('ajMsgs',nome,esc(q),'mine');
  const c=addMsg('ajMsgs','IA','<span class="loading">Pensando...</span>','bot');
  ocupado=true;
  const ctrl=new AbortController(),t=setTimeout(()=>ctrl.abort(),40000);
  try{
    const msgs=[...hist.slice(-6),{role:'user',content:GUIA+'\n\nPergunta do aluno: '+q.slice(0,650)}];
    const d=await window.chamarGroq(msgs,ctrl.signal);
    const r=(d.choices[0].message.content||'').trim()||'Não consegui responder. Tenta outra vez.';
    hist.push({role:'user',content:q.slice(0,650)},{role:'assistant',content:r.slice(0,1400)});
    c.querySelector('.bubble').innerHTML='<b>🤖 IA Cabinda:</b><br>'+fmt(r);
  }catch(e){
    let m=e.message;
    if(e.name==='AbortError')m='A IA demorou demais. Tenta outra vez.';
    else if(e instanceof TypeError)m='Sem ligação ao servidor. Confirma a internet.';
    c.querySelector('.bubble').innerHTML='⚠️ '+esc(m);
  }finally{clearTimeout(t);ocupado=false;$('ajMsgs').scrollTop=$('ajMsgs').scrollHeight;}
}

fab.onclick=abrir;window.__ajAbrir=abrir;window.__ajPerguntar=perguntar;
$('ajX').onclick=fechar;
$('ajEnv').onclick=()=>perguntar();
$('ajTxt').addEventListener('keydown',e=>{if(e.key==='Enter')perguntar();});

// Mostrar o botão depois do login
const _a=window.abrirApp;
window.abrirApp=async function(...a){
  await _a.apply(this,a);
  if($('headerApp').style.display==='flex'&&painel.style.display==='none')fab.style.display='block';
};
})();

/* ========== 5. APLICATIVO (PWA): só funciona na versão online (https) ========== */
(function(){
  if(location.protocol!=='https:')return;
  const h=document.head;
  const add=(tag,at)=>{const e=document.createElement(tag);Object.entries(at).forEach(([k,v])=>e.setAttribute(k,v));h.appendChild(e);};
  add('link',{rel:'manifest',href:'manifest.json'});
  add('meta',{name:'theme-color',content:'#0a0f1a'});
  add('link',{rel:'apple-touch-icon',href:'icon-192.png'});
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();

/* ========== 8. AVISOS, REAÇÕES, REENCAMINHAR, "A ESCREVER…", ONLINE, DESAFIO+, IA MÓVEL ========== */
(function(){
const $=id=>document.getElementById(id);
const TS=()=>firebase.database.ServerValue.TIMESTAMP;
const REAC=['👍','❤️','😂','😮','😢','🙏'];
const cidDe=sala=>sala==='Geral'?'msgs':'msgsCurso';
let ativa='chat',off=0,pronto=false;

// retirar a aba Aprender
const ap=$('aprender');if(ap)ap.remove();
document.querySelectorAll('.tab').forEach(t=>{if(/Aprender/.test(t.textContent))t.remove();});

const st=document.createElement('style');
st.textContent='.badge{background:#ff4757;color:#fff;border-radius:10px;font-size:11px;padding:1px 6px;margin-left:4px}.reac{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.reac span{background:#0003;border:1px solid transparent;border-radius:12px;padding:2px 8px;font-size:12px;cursor:pointer}.reac span.eu{border-color:var(--dourado)}.escrevendo{font-size:12px;color:var(--azul);padding:2px 14px;background:var(--bg);min-height:18px}';
document.head.appendChild(st);

/* --- janela de opções genérica --- */
function sheet(titulo,itens,topo){
  const v=$('menuMsg');if(v)v.remove();
  const w=document.createElement('div');w.id='menuMsg';
  w.style.cssText='position:fixed;inset:0;background:#0008;z-index:98;display:flex;align-items:flex-end';
  const c=document.createElement('div');
  c.style.cssText='width:100%;max-width:900px;margin:0 auto;background:var(--bg2);border-radius:18px 18px 0 0;padding:14px;max-height:80vh;overflow-y:auto';
  w.onclick=e=>{if(e.target===w)w.remove();};
  if(titulo){const h=document.createElement('div');h.style.cssText='font-weight:700;color:var(--dourado);margin-bottom:8px';h.textContent=titulo;c.appendChild(h);}
  if(topo)c.appendChild(topo);
  itens.forEach(([t,f,cl])=>{
    const b=document.createElement('button');b.className='btn '+(cl||'alt');b.textContent=t;
    b.onclick=async()=>{w.remove();if(f){try{await f();}catch(e){alert('Não foi possível: '+e.message);}}};
    c.appendChild(b);
  });
  w.appendChild(c);document.body.appendChild(w);
}

/* --- avisos: números nas abas, mensagem no topo, aviso do sistema --- */
const nao={chat:0,curso:0};
const aba=id=>[...document.querySelectorAll('.tab')].find(t=>(t.getAttribute('onclick')||'').includes("'"+id+"'"));
function badge(id){return;
  const a=aba(id);if(!a)return;
  let b=a.querySelector('.badge');
  if(!nao[id]){if(b)b.remove();return;}
  if(!b){b=document.createElement('span');b.className='badge';a.appendChild(b);}
  b.textContent=nao[id]>99?'99+':nao[id];
}
const _tt=window.trocarTab;
window.trocarTab=function(tab,el){_tt(tab,el);ativa=tab;if(tab in nao){nao[tab]=0;badge(tab);}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ativa in nao){nao[ativa]=0;badge(ativa);}});
function toast(n,t,id){
  const d=document.createElement('div');
  d.style.cssText='position:fixed;top:calc(10px + env(safe-area-inset-top,0px));left:12px;right:12px;max-width:600px;margin:0 auto;background:var(--card);color:var(--text);border:2px solid var(--dourado);border-radius:14px;padding:10px 14px;z-index:110;font-size:14px;cursor:pointer;box-shadow:0 4px 14px #0008;overflow:hidden;white-space:nowrap;text-overflow:ellipsis';
  d.textContent='💬 '+n+': '+t.slice(0,80);
  d.onclick=()=>{const a=aba(id);if(a)a.click();d.remove();};
  document.body.appendChild(d);setTimeout(()=>d.remove(),4000);
}
function sistema(titulo,corpo,tag){
  if(!('Notification' in window)||Notification.permission!=='granted'||lerLS('notifSis','false')!=='true')return;
  try{
    const o={body:corpo.slice(0,100),icon:'icon-192.png',tag:tag};
    if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration)navigator.serviceWorker.getRegistration().then(r=>r?r.showNotification(titulo,o):new Notification(titulo,o)).catch(()=>{});
    else new Notification(titulo,o);
  }catch(e){}
}
window.notificarMsg=function(sala,cid,m){
  const id=cid==='msgs'?'chat':'curso';
  const tx=(m.img&&(!m.texto||m.texto==='📷 Foto'))?'📷 Foto':String(m.texto||'');
  if(document.hidden)sistema(m.nome+(sala==='Geral'?' · Geral':' · Curso'),tx,sala);
  if(ativa!==id||document.hidden){
    nao[id]++;badge(id);
    if(!document.hidden)toast(m.nome,tx,id);
  }
};
const grid=document.querySelector('#config .config-grid');
if(grid){
  const c=document.createElement('div');c.className='config-card';
  c.innerHTML='<h3>🔔 Avisos no telemóvel</h3><div class="switch"><span>Avisar com a app em segundo plano</span><input type="checkbox" id="notifSis"></div><p class="aviso">Avisa com a app aberta ou em segundo plano. Para avisar com a app totalmente fechada é preciso um serviço de notificações (fase seguinte).</p>';
  grid.insertBefore(c,grid.children[2]||null);
  $('notifSis').checked=lerLS('notifSis','false')==='true'&&('Notification' in window)&&Notification.permission==='granted';
  $('notifSis').onchange=async function(){
    if(this.checked){
      if(!('Notification' in window)){alert('Este aparelho não suporta avisos.');this.checked=false;return;}
      const p=await Notification.requestPermission();
      if(p!=='granted'){this.checked=false;gravarLS('notifSis','false');alert('Permissão negada. Ativa nas definições do Chrome.');return;}
    }
    gravarLS('notifSis',this.checked);
  };
}

/* --- reações --- */
const rea={};
function pintar(sala){
  const c=$(cidDe(sala));if(!c)return;
  c.querySelectorAll('.msg[data-k]').forEach(d=>{
    const k=d.dataset.k,bb=d.querySelector('.bubble');if(!bb)return;
    let r=bb.querySelector('.reac');
    const mp=(rea[sala]||{})[k]||{},cont={};
    Object.values(mp).forEach(e=>{cont[e]=(cont[e]||0)+1;});
    const ks=Object.keys(cont);
    if(!ks.length){if(r)r.remove();return;}
    if(!r){r=document.createElement('div');r.className='reac';bb.appendChild(r);}
    r.innerHTML='';
    ks.forEach(e=>{const s=document.createElement('span');s.textContent=e+' '+cont[e];if(mp[uid]===e)s.className='eu';s.onclick=()=>reagir(sala,k,e);r.appendChild(s);});
  });
}
function reagir(sala,k,e){
  const ref=db.ref('reacoes/'+sala+'/'+k+'/'+uid);
  const atual=((rea[sala]||{})[k]||{})[uid];
  (atual===e?ref.remove():ref.set(e)).catch(()=>alert('Não foi possível reagir.'));
}
[['msgs','Geral'],['msgsCurso',null]].forEach(([cid,s])=>{
  const c=$(cid);if(c)new MutationObserver(()=>pintar(s||salaCurso)).observe(c,{childList:true});
});

/* --- favoritas, reencaminhar, opções da mensagem --- */
const favs=()=>{try{return JSON.parse(lerLS('favs','[]'));}catch(e){return[];}};
const txDe=m=>(m.img&&(!m.texto||m.texto==='📷 Foto'))?'📷 Foto':String(m.texto||'');
function favoritar(key,m){
  const l=favs();if(l.some(x=>x.k===key)){alert('Já está nas favoritas.');return;}
  l.push({k:key,n:m.nome,t:txDe(m).slice(0,300)});gravarLS('favs',JSON.stringify(l.slice(-100)));alert('⭐ Guardada nas favoritas.');
}
function verFavs(){
  const l=favs().reverse();
  const it=l.map(x=>[x.n+': '+x.t.slice(0,60),()=>navigator.clipboard.writeText(x.t).then(()=>alert('Texto copiado.')),'alt']);
  if(l.length)it.push(['🗑️ Limpar favoritas',()=>gravarLS('favs','[]'),'danger']);
  it.push(['Fechar',null,'alt']);
  sheet(l.length?'⭐ Favoritas (toca para copiar)':'⭐ Ainda não tens favoritas',it);
}
function partilhar(t){
  if(navigator.share)navigator.share({text:t}).catch(()=>{});
  else navigator.clipboard.writeText(t).then(()=>alert('Texto copiado.'));
}
function reencaminhar(sala,key,m){
  const tx=txDe(m),corpo=('↪️ '+m.nome+': '+tx).slice(0,500);
  const para=async dest=>{
    let full=null;
    if(m.img&&m.full){const s=await db.ref('fotos/'+key+'/d').once('value');full=s.val();}
    window._rc.enviar(dest,corpo,m.img||null,full||null);
  };
  sheet('↪️ Reencaminhar para…',[
    ['💬 Sala Geral',()=>para('Geral')],
    ['👨‍🎓 Sala do meu curso',()=>para(salaCurso)],
    ['🤖 Perguntar à IA sobre isto',()=>{const f=$('fabIA');if(f)f.click();setTimeout(()=>{$('ajTxt').value='Explica isto: “'+tx.slice(0,400)+'”';$('ajEnv').click();},150);}],
    ['📤 Partilhar noutra app',()=>partilhar(corpo)],
    ['⭐ Guardar nas favoritas',()=>favoritar(key,m)],
    ['Cancelar',null]
  ]);
}
window.menuMsg=function(sala,key,m,minha){
  const linha=document.createElement('div');linha.style.cssText='display:flex;justify-content:space-around;margin-bottom:8px';
  REAC.forEach(e=>{const b=document.createElement('button');b.className='icon-btn';b.textContent=e;b.onclick=()=>{const v=$('menuMsg');if(v)v.remove();reagir(sala,key,e);};linha.appendChild(b);});
  const it=[
    ['↩️ Responder',()=>window._rc.definirResp(sala,key,m)],
    ['↪️ Reencaminhar',()=>reencaminhar(sala,key,m)],
    ['⭐ Favoritar',()=>favoritar(key,m)]
  ];
  if(!minha&&m.uid&&window.abrirPrivado)it.push(['💬 Conversar em privado',()=>window.abrirPrivado(m.uid,m.nome)]);
  if(!minha&&m.uid&&window.verPerfil)it.push(['👤 Ver perfil',()=>window.verPerfil(m.uid,m.nome)]);
  if(!minha&&m.uid&&window.bloquear)it.push(['🚫 Bloquear '+m.nome,()=>window.bloquear(m.uid,m.nome)]);
  if(m.texto&&window.__traduzir)it.push(['🌍 Traduzir / explicar (IA)',()=>window.__traduzir(m.texto)]);
  if(m.texto&&navigator.clipboard)it.push(['📋 Copiar texto',()=>navigator.clipboard.writeText(m.texto)]);
  if(minha)it.push(['🗑️ Apagar a minha mensagem',()=>window._rc.apagar(sala,key,m),'danger']);
  else it.push(['⚠️ Denunciar',()=>db.ref('denuncias/'+key+'_'+uid).set({sala,key,autor:m.uid||'',nome:m.nome,texto:txDe(m).slice(0,200),hora:TS()}).then(()=>alert('Denúncia enviada. Obrigado!'))]);
  db.ref('admins/'+uid).once('value').then(a=>{
    if(a.val()===true&&!minha){
      it.push(['🛡️ Apagar (dono)',()=>window._rc.apagar(sala,key,m),'danger']);
      if(m.uid)it.push(['⛔ Banir '+m.nome,async()=>{if(confirm('Banir '+m.nome+'?'))await db.ref('banidos/'+m.uid).set({nome:m.nome,hora:TS()});},'danger']);
    }
  }).catch(()=>{}).then(()=>{it.push(['Cancelar',null]);sheet('',it,linha);});
};

/* --- barra de procurar e favoritas em cada sala --- */
[['chat','msgs'],['curso','msgsCurso']].forEach(([pid,cid])=>{
  const p=$(pid),m=$(cid);if(!p||!m)return;
  const bar=document.createElement('div');bar.style.cssText='display:flex;gap:8px;align-items:center;padding:6px 12px;background:var(--bg)';
  bar.innerHTML='<input placeholder="🔍 Procurar nesta sala..." style="margin:0;padding:8px 14px;font-size:14px;border-radius:20px"><button class="icon-btn" style="width:38px;height:38px;font-size:16px">⭐</button>';
  p.insertBefore(bar,m);
  bar.querySelector('input').oninput=function(){
    const q=this.value.trim().toLowerCase();
    m.querySelectorAll('.msg').forEach(d=>{d.style.display=(!q||d.textContent.toLowerCase().includes(q))?'':'none';});
  };
  bar.querySelector('button').onclick=verFavs;
});

/* --- "está a escrever…" --- */
function escrever8(inputId,salaFn){
  const inp=$(inputId);if(!inp)return()=>{};
  const area=inp.parentElement,info=document.createElement('div');info.className='escrevendo';
  area.parentElement.insertBefore(info,area);
  let ultimo=0,tm,dados={};
  const ref=()=>db.ref('digitando/'+salaFn()+'/'+uid);
  inp.addEventListener('input',()=>{
    if(!db||!uid)return;
    const agora=Date.now();
    if(inp.value&&agora-ultimo>2500){ultimo=agora;const r=ref();r.set({n:nome,t:TS()}).catch(()=>{});r.onDisconnect().remove();}
    clearTimeout(tm);tm=setTimeout(()=>{ref().remove().catch(()=>{});ultimo=0;},4000);
  });
  function mostrar(){
    const agora=Date.now()+off;
    const ns=Object.entries(dados).filter(([u,x])=>u!==uid&&x&&agora-x.t<6000).map(([u,x])=>x.n);
    info.textContent=ns.length?(ns.length===1?ns[0]+' está a escrever…':ns.slice(0,2).join(', ')+(ns.length>2?' e outros':'')+' estão a escrever…'):'';
  }
  return function ouvir(){
    if(!window.__lite)db.ref('digitando/'+salaFn()).on('value',sn=>{dados=sn.val()||{};mostrar();});
    setInterval(mostrar,2000);
  };
}
const ouvirG=escrever8('texto',()=>'Geral'),ouvirC=escrever8('textoCurso',()=>salaCurso);

/* --- Desafio melhorado --- */
let modo='km',vidas=3,rondaPts=0,melhor=0,ac=0,tot=0,fim=false,bloq=false,tempo=60,tmr=null,cert8=[];
const MODOS=[['km','🇦🇴 Kikongo → PT'],['pk','🔄 PT → Kikongo'],['rel','⏱️ Relâmpago 60s']];
const dp=document.querySelector('#desafio .dic');
if(dp){
  dp.innerHTML='<div class="dia"><small>Teus pontos</small><b id="meusPontos">0</b><span id="seqTxt">Sequência: 0</span></div><div id="dModos" style="display:flex;gap:6px;margin-bottom:8px"></div><div id="dInfo" style="display:flex;justify-content:space-between;font-size:14px;margin:6px 2px"></div><div id="pergunta" style="font-size:18px;font-weight:700;text-align:center;margin:10px 0"></div><div id="opcoes"></div><div id="dFim" class="item" style="display:none;text-align:center"></div><h3 class="sec">🏅 Ranking geral</h3><div id="ranking"></div><h3 class="sec">🏫 Ranking por curso</h3><div id="rankCursos"></div>';
}
function modos(){
  const d=$('dModos');if(!d)return;d.innerHTML='';
  MODOS.forEach(([k,t])=>{
    const b=document.createElement('button');b.textContent=t;
    b.style.cssText='flex:1;padding:10px 4px;border-radius:12px;font-size:12px;font-weight:700;cursor:pointer;border:2px solid var(--dourado);background:'+(k===modo?'var(--dourado)':'var(--card)')+';color:'+(k===modo?'#000':'var(--text)');
    b.onclick=()=>{modo=k;comecar();};d.appendChild(b);
  });
}
function info(){
  const d=$('dInfo');if(!d)return;d.innerHTML='';
  const a=document.createElement('span'),b=document.createElement('span'),v=Math.max(vidas,0);
  a.textContent=modo==='rel'?'⏱️ '+tempo+'s':'❤️'.repeat(v)+'🖤'.repeat(3-v);
  b.textContent='Ronda: '+rondaPts+' pts · '+(tot?Math.round(ac*100/tot):0)+'% certas';
  d.append(a,b);
}
function comecar(){
  clearInterval(tmr);vidas=3;rondaPts=0;melhor=0;ac=0;tot=0;tempo=60;fim=false;seq=0;
  const f=$('dFim');if(f)f.style.display='none';
  $('seqTxt').textContent='Sequência: 0';
  modos();info();
  if(modo==='rel')tmr=setInterval(()=>{tempo--;info();if(tempo<=0)terminar();},1000);
  window.novaPergunta();
}
function terminar(){
  if(fim)return;fim=true;clearInterval(tmr);
  const rec=parseInt(lerLS('recorde8','0')),novo=rondaPts>rec;if(novo)gravarLS('recorde8',rondaPts);
  const f=$('dFim');f.style.display='block';f.innerHTML='';
  const t=document.createElement('div');
  t.textContent='🏁 Fim da ronda! '+rondaPts+' pontos · melhor sequência '+melhor+(novo&&rondaPts>0?' · 🏆 Novo recorde!':' · recorde '+Math.max(rec,rondaPts));
  const bt=document.createElement('button');bt.className='btn';bt.textContent='🔁 Jogar outra vez';bt.onclick=comecar;
  f.append(t,bt);
  [...$('opcoes').children].forEach(x=>{x.disabled=true;});
}
window.novaPergunta=function(){
  if(!pronto||!$('opcoes')||fim)return;
  respondido=false;bloq=false;
  const emb=a=>a.sort(()=>Math.random()-.5);
  let ops;
  if(modo==='pk'){
    const pool=BASE.filter(e=>e[0]==='Kikongo'),q=pool[Math.floor(Math.random()*pool.length)];
    cert8=pool.filter(e=>e[2]===q[2]).map(e=>e[1]);
    const er=emb([...new Set(pool.filter(e=>!e[2].includes(q[2])&&!q[2].includes(e[2])).map(e=>e[1]))]).slice(0,3);
    ops=emb([q[1],...er]);
    $('pergunta').innerHTML='Como se diz <span style="color:var(--dourado)">“'+esc(q[2])+'”</span> em Kikongo?';
  }else{
    const q=BASE[Math.floor(Math.random()*BASE.length)];
    cert8=[q[2]];
    const er=emb([...new Set(BASE.map(e=>e[2]).filter(a=>!a.includes(q[2])&&!q[2].includes(a)))]).slice(0,3);
    ops=emb([q[2],...er]);
    $('pergunta').innerHTML='O que significa <span style="color:var(--dourado)">'+esc(q[1])+'</span> em '+esc(q[0])+'?';
  }
  certa=cert8[0];
  $('opcoes').innerHTML='';
  ops.forEach(o=>{const b=document.createElement('button');b.className='opt';b.textContent=o;b.onclick=()=>window.responder(b,o);$('opcoes').appendChild(b);});
  info();
};
window.responder=function(b,o){
  if(respondido||fim||bloq)return;
  respondido=true;bloq=true;tot++;
  if(cert8.includes(o)){
    b.classList.add('ok');seq++;ac++;melhor=Math.max(melhor,seq);
    const g=10+Math.min(seq-1,5)*2;pontos+=g;rondaPts+=g;
    if(navigator.vibrate)navigator.vibrate(60);
    db.ref('ranking/'+uid).set({nome,curso:cursoAtual,pontos,ultimo:TS()}).catch(()=>{});
  }else{
    b.classList.add('no');seq=0;
    [...$('opcoes').children].forEach(x=>{if(cert8.includes(x.textContent))x.classList.add('ok');});
    if(modo!=='rel')vidas--;
  }
  $('meusPontos').textContent=pontos;
  $('seqTxt').textContent='Sequência: '+seq+(seq>=3?' 🔥':'');
  info();
  if(modo!=='rel'&&vidas<=0){setTimeout(terminar,1000);return;}
  setTimeout(()=>{if(!fim)window.novaPergunta();},1300);
};

/* --- IA móvel: arrastar o botão 🤖 --- */
(function(){
  const f=$('fabIA');if(!f)return;
  let moveu=false,ar=false,sx=0,sy=0,ox=0,oy=0;
  const por=(x,y)=>{f.style.left=Math.min(Math.max(0,x),innerWidth-56)+'px';f.style.top=Math.min(Math.max(0,y),innerHeight-56)+'px';f.style.right='auto';f.style.bottom='auto';};
  try{const p=JSON.parse(lerLS('fabPos','null'));if(p)por(p.x,p.y);}catch(e){}
  f.addEventListener('touchstart',e=>{const t=e.touches[0],r=f.getBoundingClientRect();sx=t.clientX;sy=t.clientY;ox=r.left;oy=r.top;moveu=false;ar=true;},{passive:true});
  f.addEventListener('touchmove',e=>{
    if(!ar)return;const t=e.touches[0],dx=t.clientX-sx,dy=t.clientY-sy;
    if(!moveu&&Math.hypot(dx,dy)<8)return;
    moveu=true;e.preventDefault();por(ox+dx,oy+dy);
  },{passive:false});
  f.addEventListener('touchend',()=>{ar=false;if(moveu)gravarLS('fabPos',JSON.stringify({x:parseInt(f.style.left),y:parseInt(f.style.top)}));});
  f.addEventListener('click',e=>{if(moveu){e.stopImmediatePropagation();e.preventDefault();moveu=false;}},true);
})();

/* --- ligar tudo depois do login --- */
const _a8=window.abrirApp;
window.abrirApp=async function(...a){
  await _a8.apply(this,a);
  if(!db||!uid||window.__b8)return;
  window.__b8=true;
  db.ref('.info/serverTimeOffset').on('value',s=>{off=s.val()||0;});
  ['Geral',salaCurso].forEach(s=>db.ref('reacoes/'+s).orderByKey().limitToLast(120).on('value',sn=>{rea[s]=sn.val()||{};pintar(s);}));
  ouvirG();ouvirC();
  const nOn=document.createElement('span');nOn.style.cssText='margin-left:6px;cursor:pointer;font-weight:700';
  const so=$('statusOnline');if(so)so.after(nOn);
  let lista={};
  nOn.onclick=()=>sheet('👥 Online agora ('+Object.keys(lista).length+')',[...Object.values(lista).map(x=>[String(x.n),null,'alt']),['Fechar',null,'alt']]);
  if(!window.__lite)db.ref('.info/connected').on('value',s=>{if(!s.val())return;const r=db.ref('presenca/'+uid);r.onDisconnect().remove();r.set({n:nome,t:TS()}).catch(()=>{});});
  if(!window.__lite)db.ref('presenca').on('value',s=>{lista=s.val()||{};nOn.textContent=' · 👥 '+Object.keys(lista).length;});
  db.ref('ranking').orderByChild('pontos').limitToLast(100).on('value',sn=>{
    const soma={};sn.forEach(c=>{const v=c.val();if(v&&v.curso)soma[v.curso]=(soma[v.curso]||0)+(v.pontos||0);});
    const l=Object.entries(soma).sort((x,y)=>y[1]-x[1]).slice(0,5),box=$('rankCursos');if(!box)return;box.innerHTML='';
    l.forEach(([c,p],i)=>{const d=document.createElement('div');d.className='rank';const s=document.createElement('span');s.textContent=(['🥇','🥈','🥉'][i]||(i+1)+'.')+' '+c;const bb=document.createElement('b');bb.textContent=p;d.append(s,bb);box.appendChild(d);});
    if(!l.length)box.innerHTML='<p class="aviso">Sem dados ainda.</p>';
  });
  pronto=true;comecar();
};
})();

/* ========== 11. NÚMEROS DE NOTIFICAÇÃO SEMPRE VISÍVEIS (Geral, Curso, IA, Dicionário, Admin) ========== */
(function(){
  const $=id=>document.getElementById(id),TIT=document.title;
  const lerN=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:v;}catch(e){return d;}};
  const gravaN=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
  const n={chat:0,curso:0,ia:0,dicionario:0,admin:0},visto={chat:0,curso:0},maxH={chat:0,curso:0};
  let ativa='chat',ultimaDic='',iniciado=false;
  const aba=id=>[...document.querySelectorAll('.tab')].find(t=>(t.getAttribute('onclick')||'').includes("'"+id+"'"));
  const ativo=id=>ativa===id&&!document.hidden;
  const salaDe=id=>id==='chat'?'Geral':salaCurso;
  function pintar(){
    let tot=0;
    Object.keys(n).forEach(id=>{
      tot+=n[id];const a=aba(id);if(!a)return;
      let b=a.querySelector('.bd2');
      if(!n[id]){if(b)b.remove();return;}
      if(!b){b=document.createElement('span');b.className='bd2';b.style.cssText='background:#ff4757;color:#fff;border-radius:10px;font-size:11px;padding:1px 6px;margin-left:4px;font-weight:700';a.appendChild(b);}
      b.textContent=n[id]>99?'99+':n[id];
    });
    document.title=(tot?'('+tot+') ':'')+TIT;
    try{if(navigator.setAppBadge){tot?navigator.setAppBadge(tot):navigator.clearAppBadge();}}catch(e){}
  }
  function lido(id){
    if(id==='chat'||id==='curso'){n[id]=0;if(maxH[id]){visto[id]=maxH[id];gravaN('visto_'+uid+'_'+salaDe(id),String(maxH[id]));}}
    else if(id==='ia')n.ia=0;
    else if(id==='dicionario'){n.dicionario=0;if(ultimaDic)gravaN('dicVisto_'+uid,ultimaDic);}
    pintar();
  }
  function ouvirSala(id){
    const sala=salaDe(id),kv='visto_'+uid+'_'+sala,g=lerN(kv,null);
    visto[id]=g===null?Date.now():parseInt(g);
    if(g===null)gravaN(kv,String(visto[id]));
    db.ref('msgs/'+sala).limitToLast(window.__lite?15:60).on('child_added',s=>{
      const m=s.val();if(!m||!m.hora)return;
      if(m.hora>maxH[id])maxH[id]=m.hora;
      if(m.uid===uid||m.hora<=visto[id])return;
      if(ativo(id)){visto[id]=m.hora;gravaN(kv,String(m.hora));}
      else{n[id]++;pintar();}
    });
  }
  function vigiarIA(){
    const c=$('msgsIA');if(!c)return;
    new MutationObserver(ms=>{
      if(ativo('ia'))return;
      ms.forEach(m=>{if(m.target.classList&&m.target.classList.contains('bubble')&&[...m.removedNodes].some(x=>x.classList&&x.classList.contains('loading')))n.ia++;});
      pintar();
    }).observe(c,{childList:true,subtree:true});
  }
  async function ouvirDic(){
    const snap=await db.ref('dicionario').limitToLast(300).once('value');
    let ult='',cont=0;const vis=lerN('dicVisto_'+uid,null);
    snap.forEach(c=>{ult=c.key;const v=c.val();if(vis!==null&&c.key>vis&&v&&v.por!==nome)cont++;});
    if(vis===null)gravaN('dicVisto_'+uid,ult);
    ultimaDic=ult;n.dicionario=ativo('dicionario')?0:cont;pintar();
    db.ref('dicionario').orderByKey().startAt(ult).on('child_added',s=>{
      if(s.key===ult)return;ultimaDic=s.key;
      const v=s.val();if(!v||v.por===nome)return;
      if(ativo('dicionario'))gravaN('dicVisto_'+uid,s.key);else{n.dicionario++;pintar();}
    });
  }
  function ouvirAdmin(){
    db.ref('admins/'+uid).once('value').then(s=>{
      if(s.val()!==true)return;
      db.ref('denuncias').on('value',d=>{n.admin=d.numChildren();pintar();setTimeout(pintar,1500);});
    }).catch(()=>{});
  }
  const _t=window.trocarTab;
  window.trocarTab=function(tab,el){_t(tab,el);ativa=tab;lido(tab);};
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)lido(ativa);});
  const _a=window.abrirApp;
  window.abrirApp=async function(...a){
    await _a.apply(this,a);
    if(iniciado||!db||!uid)return;iniciado=true;
    ouvirSala('chat');ouvirSala('curso');vigiarIA();ouvirDic().catch(()=>{});ouvirAdmin();pintar();
  };
})();

/* ========== 6. ATUALIZAÇÃO AUTOMÁTICA (só na versão online) ========== */
(function(){
  if(location.protocol!=='https:')return;
  let atual=null,pendente=null,adiado=0,contando=false;
  const campos=()=>[...document.querySelectorAll('input[type=text],input[type=password],input[type=email],input:not([type]),textarea')].filter(e=>e.offsetParent!==null);
  const escrevendo=()=>campos().some(e=>e.value.trim());
  function ocupado(){
    const a=document.activeElement;
    if(a&&['INPUT','TEXTAREA','SELECT'].includes(a.tagName))return true;
    const aj=document.getElementById('ajPainel');
    return escrevendo()||!!document.getElementById('menuMsg')||!!(aj&&aj.style.display==='flex');
  }
  async function aplicar(){
    try{
      if('caches' in window){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)));}
      if('serviceWorker' in navigator){const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(r=>r.unregister()));}
    }catch(e){}
    location.reload();
  }
  async function verificar(){
    try{
      const r=await fetch('versao.json?t='+Date.now(),{cache:'no-store'});
      if(!r.ok)return;
      const d=await r.json();
      if(atual===null){atual=d.v;return;}
      if(d.v!==atual){pendente=d;tentar();}
    }catch(e){}
  }
  function tentar(){
    if(!pendente||contando||Date.now()<adiado)return;
    if(ocupado()){setTimeout(tentar,20000);return;}
    contagem();
  }
  function contagem(){
    if(contando)return;
    contando=true;
    const nota=pendente&&pendente.nota?' · '+String(pendente.nota).slice(0,70):'';
    const b=document.createElement('div');
    b.style.cssText='position:fixed;top:0;left:0;right:0;z-index:120;background:#ffb800;color:#000;padding:10px 12px;padding-top:calc(10px + env(safe-area-inset-top,0px));display:flex;gap:10px;align-items:center;font-size:14px;box-shadow:0 2px 10px #0008';
    const t=document.createElement('div');t.style.flex='1';
    const bt=document.createElement('button');bt.textContent='Depois';
    bt.style.cssText='background:#0a0f1a;color:#fff;border:none;border-radius:10px;padding:10px 14px;font-weight:700;cursor:pointer';
    b.append(t,bt);document.body.appendChild(b);
    let n=5;
    const msg=()=>{t.textContent='🔄 A atualizar para a nova versão em '+n+'s'+nota;};
    msg();
    const iv=setInterval(()=>{n--;if(n<=0){clearInterval(iv);aplicar();return;}msg();},1000);
    bt.onclick=()=>{clearInterval(iv);b.remove();contando=false;adiado=Date.now()+600000;setTimeout(tentar,600000);};
  }
  verificar();
  setInterval(verificar,300000);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)return;
    verificar();
    if(pendente&&!escrevendo())contagem();
  });
})();

/* ========== 7. MANTER A SESSÃO (para a atualização não pedir a senha outra vez) ========== */
(function(){
  function iniciar(){
    try{
      initFB();
      let primeiro=true;
      firebase.auth().onAuthStateChanged(async u=>{
        if(!primeiro)return;primeiro=false;
        if(!u||!u.emailVerified)return;
        const c=lerConta();
        try{await abrirApp(u,lerLS('apiKey','gsk_servidor'),c?{nome:c.nome,curso:c.curso}:undefined);}catch(e){}
      });
    }catch(e){}
  }
  if(document.readyState==='complete')iniciar();
  else window.addEventListener('load',()=>setTimeout(iniciar,0));
})();

/* ========== 10. LIMPEZA DE SEGURANÇA: a chave da Groq nunca fica no navegador ========== */
(function(){
  const RE=/gsk_(?!servidor\b)[A-Za-z0-9]{16,}/;
  try{
    [localStorage,sessionStorage].forEach(st=>{Object.keys(st).forEach(k=>{if(RE.test(st.getItem(k)||''))st.setItem(k,k==='apiKey'?'gsk_servidor':'');});});
  }catch(e){}
  ['kConta','kLogin','rKey'].forEach(i=>{
    const e=document.getElementById(i);
    if(e){e.type='hidden';e.value='gsk_servidor';e.setAttribute('autocomplete','off');e.removeAttribute('placeholder');}
  });
})();

/* ========== 13. VISUAL AFRICANO + PERFIL + CONFIGURAÇÕES + SENHA VISÍVEL ========== */
(function(){
  const $=id=>document.getElementById(id);
  const ler=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:v;}catch(e){return d;}};
  const gr=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
  const ACENTOS={ouro:['#ffb800','Savana (ouro)'],verde:['#00d26a','Floresta (verde)'],laranja:['#ff7a3d','Pôr do sol (laranja)'],azul:['#00a8ff','Oceano (azul)']};
  function aplicar(){
    const r=document.documentElement.style,a=ACENTOS[ler('acento','ouro')]||ACENTOS.ouro;
    r.setProperty('--fs',ler('fs','1'));r.setProperty('--dourado',a[0]);
  }
  aplicar();

  // ---- Estilo africano (faixa kente, cartões, bolhas, splash)
  const KENTE='repeating-linear-gradient(90deg,#ffb800 0 18px,#e63946 18px 30px,#00d26a 30px 48px,#0a0f1a 48px 54px)';
  const css=document.createElement('style');
  css.textContent=`
  header{background:linear-gradient(135deg,#121927,#1e2a3a)!important;border-bottom:0!important;position:relative;padding-bottom:16px!important}
  header::after,.barra-topo::after{content:'';position:absolute;left:0;right:0;bottom:0;height:5px;background:${KENTE}}
  .barra-topo{position:relative;border-bottom:0!important;padding-bottom:14px!important;letter-spacing:.3px}
  .barra-topo::after{height:3px;opacity:.85}
  header img,.avatar{box-shadow:0 0 0 2px #0a0f1a,0 0 12px #ffb80066}
  .tab{transition:.2s}.tab.active{background:linear-gradient(180deg,#ffb80026,transparent);border-radius:12px 12px 0 0}
  .bubble{box-shadow:0 2px 8px #0005;font-size:calc(15px*var(--fs,1))!important}
  .opt{font-size:calc(16px*var(--fs,1))!important;border-radius:14px!important;box-shadow:0 3px 10px #0004}
  .item,.rank,.config-card,.africa-card,.conta{border-radius:16px!important;box-shadow:0 4px 14px #0003}
  .btn{box-shadow:0 6px 16px #0005;letter-spacing:.3px;transition:transform .1s}.btn:active{transform:scale(.97)}
  .msgs{background-image:radial-gradient(#ffffff0a 1px,transparent 1px);background-size:22px 22px}
  .tela{background:radial-gradient(circle at 15% 8%,#ffb80018,transparent 40%),radial-gradient(circle at 85% 92%,#e6394618,transparent 40%),var(--bg)}
  .tela h1{text-shadow:0 2px 14px #ffb80066;letter-spacing:.5px}
  .tela h1::after{content:'';display:block;height:4px;width:120px;margin:10px auto 0;border-radius:4px;background:${KENTE}}
  .ctag{font-size:10px;background:#ffb80033;color:var(--dourado);border-radius:8px;padding:1px 6px;margin-left:4px;font-weight:600}
  .prov{display:flex;gap:8px;justify-content:space-between;align-items:center;font-size:12px;padding:6px 14px;background:linear-gradient(90deg,#ffb80018,transparent);color:#cbd5e1}
  .prov b{cursor:pointer;padding:4px 8px}
  #splash{position:fixed;inset:0;z-index:300;background:#0a0f1a;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;animation:sumir .5s ease .9s forwards}
  #splash div{font-size:54px}#splash b{color:#ffb800;font-size:22px;margin-top:8px}#splash i{display:block;height:5px;width:140px;margin-top:14px;border-radius:5px;background:${KENTE}}
  @keyframes sumir{to{opacity:0;visibility:hidden}}
  ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-thumb{background:#ffb80066;border-radius:6px}`;
  document.head.appendChild(css);
  const sp=document.createElement('div');sp.id='splash';sp.innerHTML='<div>🌍</div><b>Rede Cabinda Pro</b><i></i>';document.body.appendChild(sp);
  setTimeout(()=>sp.remove(),1600);

  // ---- Senha: mostrar / esconder
  ['senhaConta','senhaLogin','rSenha','rSenha2'].forEach(id=>{
    const i=$(id);if(!i||i.dataset.olho)return;i.dataset.olho='1';
    const w=document.createElement('div');w.style.cssText='position:relative';
    i.parentNode.insertBefore(w,i);w.appendChild(i);i.style.paddingRight='50px';
    const b=document.createElement('button');b.type='button';b.textContent='👁️';b.setAttribute('aria-label','Mostrar ou esconder a senha');
    b.style.cssText='position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;font-size:20px;cursor:pointer';
    b.onclick=()=>{const v=i.type==='password';i.type=v?'text':'password';b.textContent=v?'🙈':'👁️';};
    w.appendChild(b);
  });

  // ---- Provérbio do dia
  const PROV=["Se queres ir rápido, vai sozinho; se queres ir longe, vai acompanhado.","É preciso uma aldeia inteira para educar uma criança.","Quem não sabe para onde vai, que olhe de onde veio.","Muitas mãos tornam o trabalho leve."];
  const hoje=new Date().toISOString().slice(0,10);
  if(ler('provOculto','')!==hoje){
    const bt=document.querySelector('#chat .barra-topo');
    if(bt){const d=document.createElement('div');d.className='prov';d.innerHTML='<span>📜 <i></i></span><b>✕</b>';
      d.querySelector('i').textContent=PROV[Math.floor(Date.now()/864e5)%PROV.length];
      d.querySelector('b').onclick=()=>{gr('provOculto',hoje);d.remove();};bt.insertAdjacentElement('afterend',d);}
  }

  // ---- Configurações novas
  const g=document.querySelector('#config .config-grid');if(!g)return;
  const card=h=>{const c=document.createElement('div');c.className='config-card';c.innerHTML=h;g.insertBefore(c,g.lastElementChild);return c;};
  const nivel=p=>p>=700?'Mestre do Kongo 👑':p>=300?'Contador de Histórias 📖':p>=100?'Caminhante 🥁':'Aprendiz 🌱';
  card('<h3>👤 Meu perfil</h3><div id="pfInfo" style="font-size:14px;line-height:1.7"></div><button class="btn alt" id="pfEd">✏️ Editar nome e curso</button><button class="btn alt" id="pfSenha">🔑 Alterar senha (link por email)</button>');
  card('<h3>🎨 Aparência</h3><p class="aviso">Cor da app</p><select id="apAc">'+Object.entries(ACENTOS).map(([k,v])=>'<option value="'+k+'">'+v[1]+'</option>').join('')+'</select><p class="aviso">Tamanho do texto</p><select id="apFs"><option value="0.9">Pequeno</option><option value="1">Normal</option><option value="1.15">Grande</option><option value="1.3">Muito grande</option></select>');
  card('<h3>🛠️ A app</h3><p class="aviso" id="vrTxt">Versão…</p><button class="btn alt" id="vrAtu">🔄 Procurar atualização</button>');
  $('apAc').value=ler('acento','ouro');$('apFs').value=ler('fs','1');
  $('apAc').onchange=()=>{gr('acento',$('apAc').value);aplicar();};
  $('apFs').onchange=()=>{gr('fs',$('apFs').value);aplicar();};
  fetch('versao.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(d=>{$('vrTxt').textContent='Versão '+d.v+(d.nota?' · '+d.nota:'');}).catch(()=>{$('vrTxt').textContent='Versão instalada neste aparelho';});
  $('vrAtu').onclick=async()=>{
    try{if('caches' in window){(await caches.keys()).forEach(k=>caches.delete(k));}
      if('serviceWorker' in navigator){(await navigator.serviceWorker.getRegistrations()).forEach(r=>r.unregister());}}catch(e){}
    location.reload();
  };
  $('pfSenha').onclick=()=>{
    const u=firebase.auth().currentUser;if(!u)return;
    firebase.auth().sendPasswordResetEmail(u.email).then(()=>alert('Enviámos um link para '+mascarar(u.email)+'. Vê também o spam.')).catch(e=>alert(erroAuth(e)));
  };
  function infoPerfil(){
    const u=firebase.auth().currentUser;
    $('pfInfo').innerHTML='<b></b><br>Curso: <span id="pfC"></span><br>Nível: <span id="pfN"></span><br><span style="color:#8696a0" id="pfE"></span>';
    $('pfInfo').querySelector('b').textContent=nome;$('pfC').textContent=cursoAtual;
    $('pfN').textContent=nivel(pontos)+' ('+pontos+' pontos)';$('pfE').textContent=u?u.email:'';
  }
  const _t=window.trocarTab;
  window.trocarTab=function(tab,el){_t(tab,el);if(tab==='config'&&typeof nome==='string'&&nome)infoPerfil();};

  // ---- Editar nome e curso
  $('pfEd').onclick=()=>{
    const w=document.createElement('div');
    w.style.cssText='position:fixed;inset:0;background:#0009;z-index:150;display:flex;align-items:flex-end';
    const cursos=[...document.querySelectorAll('#rCurso option')].map(o=>o.value).filter(v=>v&&v!=='__outro');
    w.innerHTML='<div style="width:100%;max-width:900px;margin:0 auto;background:var(--bg2);border-radius:18px 18px 0 0;padding:16px"><h3 style="color:var(--dourado);margin-bottom:6px">✏️ Editar perfil</h3><input id="edN" maxlength="30" placeholder="Nome"><input id="edC" maxlength="40" list="edL" placeholder="Curso (escolhe ou escreve)"><datalist id="edL">'+cursos.map(c=>'<option value="'+c+'">').join('')+'</datalist><p class="aviso">As mensagens antigas ficam com o nome antigo. O nome novo vale daqui para a frente.</p><button class="btn" id="edOk">Guardar</button><button class="btn alt" id="edNo">Cancelar</button></div>';
    document.body.appendChild(w);
    $('edN').value=nome;$('edC').value=cursoAtual;
    $('edNo').onclick=()=>w.remove();
    $('edOk').onclick=async()=>{
      const n=$('edN').value.trim(),c=$('edC').value.trim().toUpperCase().replace(/[<>]/g,'');
      if(idNome(n).length<3)return alert('O nome precisa de pelo menos 3 letras ou números.');
      if(c.length<3)return alert('Escreve o teu curso.');
      try{
        const velho=idNome(nome),novo=idNome(n);
        if(novo!==velho){
          try{await db.ref('nomes/'+novo).set(uid);}catch(e){return alert('Esse nome já tem dono. Escolhe outro.');}
          await db.ref('nomes/'+velho).remove().catch(()=>{});
        }
        const u=firebase.auth().currentUser;
        await u.updateProfile({displayName:n}).catch(()=>{});
        await db.ref('perfis/'+uid).update({nome:n,curso:c});
        gravarLS('conta',JSON.stringify({email:u.email,nome:n,curso:c}));
        alert('Perfil atualizado ✅');location.reload();
      }catch(e){alert('Não foi possível guardar: '+(e.message||e));}
    };
  };
})();

/* ========== 14. IA COM IMAGEM (📷) E MODO PENSAR (🧠) ========== */
(function(){
  const $=id=>document.getElementById(id);
  const area=document.querySelector('#ia .input-area'),inp=$('textoIA');
  if(!area||!inp)return;
  window.__modoIA='rapido';window.__imgIA=null;
  const mk=(t,tt)=>{const b=document.createElement('button');b.className='icon-btn';b.textContent=t;b.title=tt;return b;};
  const foto=mk('📷','Enviar imagem à IA'),modo=mk('⚡','Modo rápido'),file=document.createElement('input');
  file.type='file';file.accept='image/*';file.style.display='none';
  const chip=document.createElement('div');
  chip.style.cssText='display:none;align-items:center;gap:8px;padding:6px 12px;background:var(--bg2);border-top:2px solid #222;font-size:13px';
  area.parentElement.insertBefore(chip,area);
  area.insertBefore(foto,inp);area.insertBefore(modo,inp);area.appendChild(file);
  function mostrar(){
    if(!window.__imgIA){chip.style.display='none';chip.textContent='';return;}
    chip.style.display='flex';
    chip.innerHTML='<img style="width:40px;height:40px;object-fit:cover;border-radius:8px"><span style="flex:1">Imagem pronta. Escreve a pergunta e envia.</span><b style="cursor:pointer;padding:4px 8px">✕</b>';
    chip.querySelector('img').src=window.__imgIA;
    chip.querySelector('b').onclick=()=>{window.__imgIA=null;mostrar();};
  }
  foto.onclick=()=>file.click();
  file.onchange=()=>{
    const f=file.files[0];file.value='';
    if(!f||!f.type.startsWith('image/'))return;
    const im=new Image(),u=URL.createObjectURL(f);
    im.onload=()=>{
      URL.revokeObjectURL(u);
      let max=1024,q=0.8,url='';
      for(let i=0;i<7;i++){
        const r=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');
        c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);
        c.getContext('2d').drawImage(im,0,0,c.width,c.height);
        url=c.toDataURL('image/jpeg',q);
        if(url.length<=300000)break;
        max*=0.8;q=Math.max(0.5,q-0.07);
      }
      if(url.length>380000)return alert('Imagem muito grande. Tenta outra.');
      window.__imgIA=url;mostrar();
    };
    im.onerror=()=>alert('Não consegui abrir a imagem.');
    im.src=u;
  };
  modo.onclick=()=>{
    const p=window.__modoIA!=='pensar';
    window.__modoIA=p?'pensar':'rapido';
    modo.textContent=p?'🧠':'⚡';modo.title=p?'Modo pensar':'Modo rápido';
    modo.style.background=p?'var(--dourado)':'';
    inp.placeholder=p?'Modo pensar: respostas mais cuidadosas (mais lentas)…':'Pergunta qualquer coisa...';
  };
  const _e=window.enviarIA;
  window.enviarIA=function(){
    if($('btnIA').disabled)return _e.apply(this,arguments);
    const im=window.__imgIA;
    if(im&&!inp.value.trim())inp.value='Descreve esta imagem e explica o que vês.';
    const r=_e.apply(this,arguments);
    if(im){
      const b=[...document.querySelectorAll('#msgsIA .msg.mine .bubble')].pop();
      if(b){const t=document.createElement('img');t.src=im;t.style.cssText='display:block;max-width:100%;max-height:200px;object-fit:cover;border-radius:10px;margin-top:6px';b.appendChild(t);}
      chip.style.display='none';chip.textContent='';
    }
    return r;
  };
})();

/* ========== 15. IA CRIA IMAGENS (🎨) ========== */
(function(){
  const $=id=>document.getElementById(id);
  const WORKER='https://rede-cabinda-ia.barackfernando22.workers.dev';
  const area=document.querySelector('#ia .input-area'),inp=$('textoIA');
  if(!area||!inp)return;
  window.__criarImg=false;
  const IMG_RE=/\b(cria|criar|crie|gera|gerar|gere|faz|fazer|desenha|desenhar|desenhe|pinta|pintar|produz|produzir)(-me)?\b[^.!?\n]{0,30}\b(imagem|imagens|foto|fotos|desenho|desenhos|ilustra[cç][aã]o|logo|logotipo|cartaz|p[oô]ster|wallpaper|avatar)\b|^\s*(quero|preciso de|podes|consegues)\b[^.!?\n]{0,35}\b(imagem|desenho|ilustra[cç][aã]o|logotipo|cartaz)\b/i;
  const bt=document.createElement('button');bt.className='icon-btn';bt.textContent='🎨';bt.title='Criar imagem com a IA';
  area.insertBefore(bt,inp);bt.style.display='none';
  bt.onclick=()=>{
    window.__criarImg=!window.__criarImg;
    bt.style.background=window.__criarImg?'var(--dourado)':'';
    inp.placeholder=window.__criarImg?'Descreve a imagem que queres criar…':'Pergunta qualquer coisa...';
  };
  const redu=(src,max,q,lim)=>new Promise((ok,err)=>{
    const im=new Image();
    im.onload=()=>{let u='';for(let i=0;i<8;i++){const r=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);c.getContext('2d').drawImage(im,0,0,c.width,c.height);u=c.toDataURL('image/jpeg',q);if(u.length<=lim)return ok(u);max*=.85;q=Math.max(.45,q-.06);}err(new Error('grande'));};
    im.onerror=()=>err(new Error('img'));im.src=src;
  });
  async function criar(texto){
    addMsg('msgsIA',nome,'🎨 '+esc(texto),'mine');
    const c=addMsg('msgsIA','IA','<span class="loading">A criar a imagem… pode demorar uns segundos</span>','bot');
    const B=c.querySelector('.bubble'),btn=$('btnIA');btn.disabled=true;
    const ctrl=new AbortController(),tm=setTimeout(()=>ctrl.abort(),60000);
    try{
      const tk=await firebase.auth().currentUser.getIdToken();
      const r=await fetch(WORKER+'/imagem',{method:'POST',signal:ctrl.signal,headers:{'Content-Type':'application/json','Authorization':'Bearer '+tk},body:JSON.stringify({prompt:texto})});
      const d=await r.json().catch(()=>({}));
      if(!r.ok||!d.imagem)throw new Error(d.erro||('Erro '+r.status));
      B.innerHTML='<b>🤖 IA Cabinda:</b><br>Aqui está a tua imagem:<img style="display:block;width:100%;max-width:300px;border-radius:12px;margin:8px 0"><div style="display:flex;gap:8px;flex-wrap:wrap"></div><div style="font-size:11px;color:#8696a0;margin-top:4px">Imagem criada por IA</div>';
      B.querySelector('img').src=d.imagem;
      const a=document.createElement('a');a.textContent='💾 Guardar';a.href=d.imagem;a.download='imagem-ia'+(d.imagem.startsWith('data:image/jpeg')?'.jpg':'.png');a.className='btn alt';a.style.cssText='width:auto;padding:8px 12px;font-size:13px;margin:0;text-decoration:none';
      const g=document.createElement('button');g.textContent='💬 Enviar para a Geral';g.className='btn alt';g.style.cssText='width:auto;padding:8px 12px;font-size:13px;margin:0';
      g.onclick=async()=>{try{const th=await redu(d.imagem,560,.7,90000),fu=await redu(d.imagem,1280,.82,380000);window._rc.enviar('Geral','🎨 Imagem criada pela IA: '+texto.slice(0,200),th,fu);g.disabled=true;g.textContent='✅ Enviada';}catch(e){alert('Não consegui enviar a imagem.');}};
      B.querySelector('div').append(a,g);
    }catch(e){B.innerHTML='⚠️ '+esc(e.name==='AbortError'?'A IA demorou demais. Tenta outra vez.':e.message);}
    finally{clearTimeout(tm);btn.disabled=false;window.__criarImg=false;bt.style.background='';inp.placeholder='Pergunta qualquer coisa...';$('msgsIA').scrollTop=$('msgsIA').scrollHeight;}
  }
  const _e2=window.enviarIA;
  window.enviarIA=function(){
    const t=inp.value.trim();
    if($('btnIA').disabled||(!window.__criarImg&&!(t&&!window.__imgIA&&IMG_RE.test(t))))return _e2.apply(this,arguments);
    if(!t)return;
    inp.value='';criar(t);
  };
})();

/* ========== 16. CONVERSAS PRIVADAS + ESTADOS DE ESTUDO ========== */
(function(){
  const $=id=>document.getElementById(id),TS=()=>firebase.database.ServerValue.TIMESTAMP;
  const ler=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:v;}catch(e){return d;}};
  const gr=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
  const tabs=$('tabsApp'),ref=[...tabs.children].find(t=>(t.getAttribute('onclick')||'').includes("'ia'"))||tabs.lastElementChild;
  function aba(id,rot,html,abrir){
    const a=document.createElement('div');a.className='tab';a.textContent=rot;
    a.onclick=function(){trocarTab(id,this);if(abrir)abrir();};
    tabs.insertBefore(a,ref);
    const p=document.createElement('div');p.id=id;p.className='painel';p.innerHTML=html;
    document.querySelector('.container').appendChild(p);return a;
  }
  let off=0,est={},inbox={},chatCom=null,chatRef=null,ini=false,tipo='estudo';
  const ago=()=>Date.now()+off,chatId=o=>[uid,o].sort().join('_'),vk=o=>'vp_'+uid+'_'+o;
  const hm=t=>new Date(t).toLocaleTimeString('pt-AO',{hour:'2-digit',minute:'2-digit'});
  const ativa=id=>{const p=$(id);return !!(p&&p.classList.contains('active')&&!document.hidden);};
  const tq=matchMedia('(pointer:coarse)').matches;

  const aP=aba('privado','✉️ Privado','<div id="pvL" style="display:flex;flex-direction:column;flex:1;min-height:0"><div class="barra-topo">✉️ Conversas privadas</div><div class="dic" id="pvLista"></div></div><div id="pvChat" style="display:none;flex:1;min-height:0;flex-direction:column"><div class="barra-topo" style="display:flex;align-items:center;gap:10px"><button class="icon-btn" id="pvVoltar" style="width:34px;height:34px">←</button><span id="pvNome" style="flex:1;text-align:left"></span></div><div id="pvAviso" style="display:none;font-size:12px;color:var(--dourado);padding:4px 14px"></div><div class="msgs" id="pvMsgs"></div><div class="input-area"><textarea id="pvTxt" rows="1" maxlength="500" placeholder="Escreve uma mensagem privada…"></textarea><button class="icon-btn" id="pvEnv">➤</button></div></div>',()=>{if(!chatCom)listar();});
  const aE=aba('estados','🌟 Estados','<div class="barra-topo">🌟 Estados de estudo</div><div class="dic"><div class="config-card" style="margin-bottom:12px"><h3>O que estás a fazer agora?</h3><div id="esTipos" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px"></div><input id="esTxt" maxlength="100"><select id="esDur"><option value="30">30 minutos</option><option value="60" selected>1 hora</option><option value="120">2 horas</option><option value="240">4 horas</option><option value="480">8 horas</option></select><button class="btn" id="esPub">Publicar estado</button><button class="btn alt" id="esRem">Remover o meu estado</button></div><h3 class="sec">👥 Agora na Rede</h3><div id="esLista"></div></div>',()=>pintarEst());

  function marca(a,n){
    let b=a.querySelector('.bd3');
    if(!n){if(b)b.remove();return;}
    if(!b){b=document.createElement('span');b.className='bd3';b.style.cssText='background:#ff4757;color:#fff;border-radius:10px;font-size:11px;padding:1px 6px;margin-left:4px;font-weight:700';a.appendChild(b);}
    b.textContent=n>99?'99+':n;
  }
  function badge(){
    let n=0;
    Object.entries(inbox).forEach(([o,v])=>{if(v.d!==uid&&v.t>parseInt(ler(vk(o),'0'))&&!(chatCom&&chatCom.o===o&&ativa('privado')))n++;});
    marca(aP,n);
  }
  function listar(){
    const L=$('pvLista');if(!L)return;
    const es=Object.entries(inbox).sort((a,b)=>b[1].t-a[1].t);
    L.innerHTML=es.length?'':'<p class="aviso">Ainda não tens conversas. Na sala Geral, segura numa mensagem e escolhe "Conversar em privado", ou abre a aba 🌟 Estados.</p>';
    es.forEach(([o,v])=>{
      const nao=v.d!==uid&&v.t>parseInt(ler(vk(o),'0')),e=est[o],foco=e&&e.k==='foco'&&e.ate>ago();
      const d=document.createElement('div');d.className='item';d.style.cssText='cursor:pointer;display:flex;justify-content:space-between;gap:8px;align-items:center';
      d.innerHTML='<div style="min-width:0"><b></b><span></span><br><small style="color:#8696a0;font-weight:400"></small></div><div style="font-size:11px;color:#8696a0;text-align:right"></div>';
      d.querySelector('b').textContent=v.n;d.querySelector('span').textContent=foco?' 🎯':'';
      d.querySelector('small').textContent=(v.d===uid?'Tu: ':'')+v.x;
      d.lastChild.textContent=hm(v.t)+(nao?' 🔴':'');
      d.onclick=()=>abrir(o,v.n);L.appendChild(d);
    });
    badge();
  }
  function abrir(o,n,pre){
    if(!o||o===uid)return;
    chatCom={o,n};trocarTab('privado',aP);
    $('pvL').style.display='none';$('pvChat').style.display='flex';
    $('pvNome').textContent='💬 '+n;$('pvMsgs').innerHTML='';
    if(window.__sepReset)window.__sepReset('pvMsgs');
    const e=est[o],av=$('pvAviso');
    if(e&&e.k==='foco'&&e.ate>ago()){av.style.display='block';av.textContent='🎯 '+n+' está em foco total até às '+hm(e.ate)+'. A resposta pode demorar.';}else av.style.display='none';
    if(chatRef)chatRef.off();
    const r=db.ref('privadas/'+chatId(o)).limitToLast(80);chatRef=r;
    r.on('child_added',s=>{
      const m=s.val();if(!m||!m.hora)return;
      window.__sepData('pvMsgs',m.hora);
      const minha=m.uid===uid;
      addMsg('pvMsgs',minha?nome:n,esc(m.texto)+'<div class="hora">'+hm(m.hora)+'</div>',minha?'mine':'');
      if(ativa('privado')&&chatCom&&chatCom.o===o){gr(vk(o),String(m.hora));badge();}
    },()=>addMsg('pvMsgs','Sistema','⚠️ Sem permissão para abrir esta conversa.','bot'));
    if(pre)$('pvTxt').value=pre;
    $('pvTxt').focus();badge();
  }
  function enviar(){
    const t=$('pvTxt').value.trim();if(!t||!chatCom)return;
    const o=chatCom.o,k=db.ref('privadas/'+chatId(o)).push().key,x=t.slice(0,80),u={};
    u['privadas/'+chatId(o)+'/'+k]={uid,texto:t.slice(0,500),hora:TS()};
    u['inbox/'+uid+'/'+o]={n:chatCom.n,t:TS(),x,d:uid};
    u['inbox/'+o+'/'+uid]={n:nome,t:TS(),x,d:uid};
    u['limite/'+uid]=TS();
    $('pvTxt').value='';$('pvTxt').style.height='auto';
    db.ref().update(u).catch(()=>alert('Mensagem não enviada. Espera 2 segundos entre mensagens, ou a conta pode estar suspensa.'));
  }
  $('pvEnv').onclick=enviar;
  $('pvTxt').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!tq){e.preventDefault();enviar();}});
  $('pvTxt').addEventListener('input',()=>{const t=$('pvTxt');t.style.height='auto';t.style.height=Math.min(t.scrollHeight,120)+'px';});
  $('pvVoltar').onclick=()=>{chatCom=null;if(chatRef){chatRef.off();chatRef=null;}$('pvChat').style.display='none';$('pvL').style.display='flex';listar();};
  window.abrirPrivado=abrir;

  // ---- Estados de estudo
  const TIPOS={estudo:['📚','A estudar','Disciplina (ex.: Matemática)'],ajuda:['🆘','Preciso de ajuda','Em que tens dúvida?'],foco:['🎯','Foco total','Até quando? (opcional)'],vitoria:['🏆','Conquista','O que conseguiste hoje?'],palavra:['🌍','Palavra aprendida','palavra = significado']};
  const ch=$('esTipos');
  Object.entries(TIPOS).forEach(([k,T])=>{
    const b=document.createElement('button');b.type='button';b.textContent=T[0]+' '+T[1];
    b.style.cssText='padding:8px 12px;border-radius:16px;border:1px solid var(--dourado);background:var(--card);color:var(--text);font-size:13px';
    b.onclick=()=>{tipo=k;$('esTxt').placeholder=T[2];[...ch.children].forEach(x=>{x.style.background='var(--card)';});b.style.background='#ffb80055';};
    ch.appendChild(b);if(k===tipo)b.click();
  });
  function confete(){
    for(let i=0;i<16;i++){
      const s=document.createElement('span');s.textContent=['🎉','✨','🌟','🏆'][i%4];
      s.style.cssText='position:fixed;top:-30px;left:'+Math.random()*95+'vw;font-size:24px;z-index:300;transition:transform 2s ease-in,opacity 2s;pointer-events:none';
      document.body.appendChild(s);
      setTimeout(()=>{s.style.transform='translateY(105vh) rotate(360deg)';s.style.opacity='.2';},30+i*60);
      setTimeout(()=>s.remove(),2400+i*60);
    }
  }
  $('esPub').onclick=()=>{
    const x=$('esTxt').value.trim().slice(0,100);
    if(tipo!=='foco'&&x.length<2)return alert('Escreve um texto curto.');
    db.ref('estados/'+uid).set({n:nome,c:cursoAtual,k:tipo,x:x||'Não perturbar',t:TS(),ate:ago()+parseInt($('esDur').value)*60000})
      .then(()=>{$('esTxt').value='';if(tipo==='vitoria')confete();}).catch(()=>alert('Não foi possível publicar o estado.'));
  };
  $('esRem').onclick=()=>db.ref('estados/'+uid).remove();
  function pintarEst(){
    const L=$('esLista');if(!L||!uid)return;
    const ag=ago(),es=Object.entries(est).filter(([o,v])=>v&&v.ate>ag).sort((a,b)=>((b[1].k==='ajuda')-(a[1].k==='ajuda'))||b[1].t-a[1].t);
    L.innerHTML=es.length?'':'<p class="aviso">Ninguém publicou estado agora. Sê o primeiro! 🌱</p>';
    es.forEach(([o,v])=>{
      const T=TIPOS[v.k]||TIPOS.estudo,min=Math.max(1,Math.round((v.ate-ag)/60000));
      const d=document.createElement('div');d.className='item';
      d.innerHTML='<b></b> <span class="ctag"></span><br><span class="txt"></span><br><small style="color:#8696a0;font-weight:400"></small><div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap"></div>';
      d.querySelector('b').textContent=v.n;d.querySelector('.ctag').textContent=v.c;
      d.querySelector('.txt').textContent=T[0]+' '+T[1]+(v.x?': '+v.x:'');
      d.querySelector('small').textContent='termina em '+(min>=60?Math.floor(min/60)+' h '+(min%60)+' min':min+' min');
      if(o!==uid){
        const bt=(t,f)=>{const b=document.createElement('button');b.className='btn alt';b.textContent=t;b.style.cssText='width:auto;padding:8px 12px;font-size:13px;margin:0';b.onclick=f;d.lastChild.appendChild(b);};
        if(v.k==='ajuda')bt('🤝 Posso ajudar',()=>abrir(o,v.n,'Olá! Posso ajudar-te com: '+v.x));
        else if(v.k==='estudo')bt('📚 Estudar juntos',()=>abrir(o,v.n,'Vamos estudar juntos '+v.x+'?'));
        else bt('💬 Falar',()=>abrir(o,v.n));
      }else d.style.borderLeftColor='var(--verde)';
      L.appendChild(d);
    });
    marca(aE,Object.entries(est).filter(([o,v])=>o!==uid&&v&&v.k==='ajuda'&&v.ate>ag).length);
  }
  const _a=window.abrirApp;
  window.abrirApp=async function(...a){
    await _a.apply(this,a);
    if(ini||!db||!uid)return;ini=true;
    db.ref('.info/serverTimeOffset').once('value').then(s=>{off=s.val()||0;});
    db.ref('inbox/'+uid).on('value',s=>{inbox=s.val()||{};listar();});
    db.ref('estados').on('value',s=>{est=s.val()||{};pintarEst();listar();});
    setInterval(pintarEst,30000);
  };
})();

/* ========== 17. MURAL SOCIAL (publicações, gostos, comentários) + 🔔 NOTIFICAÇÕES ========== */
(function(){
  const $=id=>document.getElementById(id),TS=()=>firebase.database.ServerValue.TIMESTAMP;
  const ler=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:v;}catch(e){return d;}};
  const gr=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
  const tabs=$('tabsApp');
  function aba(id,rot,html,abrir,antes){
    const a=document.createElement('div');a.className='tab';a.textContent=rot;
    a.onclick=function(){trocarTab(id,this);if(abrir)abrir();};
    tabs.insertBefore(a,antes);
    const p=document.createElement('div');p.id=id;p.className='painel';p.innerHTML=html;
    document.querySelector('.container').appendChild(p);return a;
  }
  const aM=aba('mural','🏠 Mural','<div class="barra-topo">🏠 Mural da Rede</div><div class="dic"><div class="config-card" style="margin-bottom:12px"><textarea id="poTxt" rows="2" maxlength="500" placeholder="Partilha uma ideia, dúvida ou novidade de estudo…" style="width:100%;padding:12px;background:var(--card);color:var(--text);border:2px solid transparent;border-radius:12px;font-size:16px;font-family:inherit;resize:none"></textarea><div id="poPrev" style="display:none;margin:6px 0;font-size:13px"></div><div style="display:flex;gap:8px;margin-top:6px"><button class="btn alt" id="poFoto" style="margin:0">📷 Foto</button><button class="btn" id="poPub" style="margin:0">Publicar</button></div></div><div id="poLista"></div></div>',null,tabs.firstElementChild);
  const ref=[...tabs.children].find(t=>(t.getAttribute('onclick')||'').includes("'ia'"))||tabs.lastElementChild;
  const aN=aba('notifs','🔔 Avisos','<div class="barra-topo">🔔 Avisos</div><div class="dic"><button class="btn alt" id="nfLimpar">🧹 Limpar avisos</button><div id="nfLista"></div></div>',()=>abrirNotifs(),ref);
  let admin=false,ini=false,foto=null,notifs={};const L={};
  const ha=t=>{const m=Math.round((Date.now()-t)/60000);return m<1?'agora':m<60?m+' min':m<1440?Math.floor(m/60)+' h':new Date(t).toLocaleDateString('pt-AO',{day:'numeric',month:'short'});};
  function marca(a,n){let b=a.querySelector('.bd3');if(!n){if(b)b.remove();return;}if(!b){b=document.createElement('span');b.className='bd3';b.style.cssText='background:#ff4757;color:#fff;border-radius:10px;font-size:11px;padding:1px 6px;margin-left:4px;font-weight:700';a.appendChild(b);}b.textContent=n>99?'99+':n;}
  function sheet(itens){
    const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;background:#0009;z-index:150;display:flex;align-items:flex-end';
    const c=document.createElement('div');c.style.cssText='width:100%;max-width:900px;margin:0 auto;background:var(--bg2);border-radius:18px 18px 0 0;padding:14px';
    w.appendChild(c);w.onclick=e=>{if(e.target===w)w.remove();};
    itens.concat([['Cancelar',()=>{}]]).forEach(([t,f,cl])=>{const b=document.createElement('button');b.className='btn '+(cl||'alt');b.textContent=t;b.onclick=async()=>{w.remove();try{await f();}catch(e){alert('Não foi possível: '+(e.message||e));}};c.appendChild(b);});
    document.body.appendChild(w);
  }
  const reduzir=(im,max,q,lim)=>{let u='';for(let i=0;i<8;i++){const r=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);c.getContext('2d').drawImage(im,0,0,c.width,c.height);u=c.toDataURL('image/jpeg',q);if(u.length<=lim)return u;max*=.85;q=Math.max(.45,q-.06);}throw new Error('grande');};
  const inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.style.display='none';document.body.appendChild(inp);
  $('poFoto').onclick=()=>inp.click();
  inp.onchange=()=>{
    const f=inp.files[0];inp.value='';if(!f||!f.type.startsWith('image/'))return;
    const im=new Image(),u=URL.createObjectURL(f);
    im.onload=()=>{URL.revokeObjectURL(u);try{foto={th:reduzir(im,480,.65,50000),fu:reduzir(im,1280,.82,380000)};}catch(e){return alert('Imagem muito grande. Tenta outra.');}
      const p=$('poPrev');p.style.display='block';p.innerHTML='✅ Foto pronta <b style="cursor:pointer;padding:4px 8px">✕</b>';p.querySelector('b').onclick=()=>{foto=null;p.style.display='none';};};
    im.onerror=()=>alert('Não consegui abrir a imagem.');im.src=u;
  };
  $('poPub').onclick=()=>{
    const x=$('poTxt').value.trim();if(!x&&!foto)return alert('Escreve algo ou escolhe uma foto.');
    const k=db.ref('posts').push().key,u={},p={uid,n:nome,c:cursoAtual,x:x.slice(0,500),t:TS()};
    if(foto){p.img=foto.th;p.full=true;u['fotos/'+k]={uid,d:foto.fu};}
    u['posts/'+k]=p;u['limite/'+uid]=TS();
    db.ref().update(u).then(()=>{$('poTxt').value='';foto=null;$('poPrev').style.display='none';}).catch(()=>alert('Não publicado. Espera uns segundos entre publicações, ou a conta pode estar suspensa.'));
  };
  function notificar(p,key,k,x,id){
    if(p.uid===uid)return;
    db.ref('notif/'+p.uid+'/'+id).set({k,d:uid,n:nome,x:String(x).slice(0,100),t:TS(),p:key}).catch(()=>{});
  }
  function cartao(key,p){
    const d=document.createElement('div');d.className='item';d.dataset.p=key;d.dataset.u=p.uid;
    d.innerHTML='<b></b> <span class="ctag"></span> <small style="color:#8696a0;font-weight:400"></small><div class="ptxt" style="margin:6px 0;white-space:pre-wrap;font-weight:400"></div><img class="pimg" alt="foto" style="display:none;width:100%;max-height:320px;object-fit:cover;border-radius:12px;cursor:pointer"><div style="display:flex;gap:18px;margin-top:8px;font-size:14px;font-weight:400"><span class="pl" style="cursor:pointer">🤍 0</span><span class="pc" style="cursor:pointer">💬 0</span><span class="pm" style="cursor:pointer">⋯</span></div><div class="pcs" style="display:none;margin-top:8px"></div>';
    d.querySelector('b').textContent=p.n;d.querySelector('.ctag').textContent=p.c||'';d.querySelector('small').textContent='· '+ha(p.t);d.querySelector('.ptxt').textContent=p.x||'';
    if(p.img&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(p.img)){const im=d.querySelector('.pimg');im.src=p.img;im.style.display='block';im.onclick=()=>window._rc.ver(p.img,p.full?key:null);}
    const pl=d.querySelector('.pl'),pc=d.querySelector('.pc'),box=d.querySelector('.pcs');
    let meu=false;
    const rl=db.ref('curtidas/'+key),rc=db.ref('comentarios/'+key);L[key]=[rl,rc];
    rl.on('value',s=>{meu=s.hasChild(uid);pl.textContent=(meu?'❤️ ':'🤍 ')+s.numChildren();});
    rc.on('value',s=>{pc.textContent='💬 '+s.numChildren();});
    pl.onclick=()=>{const r=db.ref('curtidas/'+key+'/'+uid);if(meu)r.remove();else r.set(true).then(()=>notificar(p,key,'curtida',p.x||'📷 Foto','like_'+key+'_'+uid));};
    pc.onclick=()=>{
      if(box.style.display==='block'){box.style.display='none';return;}
      box.style.display='block';if(box.dataset.ok)return;box.dataset.ok='1';
      box.innerHTML='<div class="cl"></div><div style="display:flex;gap:6px;margin-top:6px"><input class="ci" maxlength="300" placeholder="Escreve um comentário…" style="margin:0;padding:10px"><button class="btn" style="width:auto;margin:0;padding:10px 14px">➤</button></div>';
      rc.on('child_added',s=>{const c=s.val();if(!c)return;const e=document.createElement('div');e.style.cssText='font-size:13px;margin:4px 0;font-weight:400';e.innerHTML='<b></b> <span></span>';e.querySelector('b').textContent=c.n;e.querySelector('span').textContent=c.x;box.querySelector('.cl').appendChild(e);});
      const ci=box.querySelector('.ci');
      box.querySelector('button').onclick=()=>{
        const x=ci.value.trim();if(!x)return;
        const ck=rc.push().key,u={};u['comentarios/'+key+'/'+ck]={uid,n:nome,x:x.slice(0,300),t:TS()};
        if(p.uid!==uid)u['notif/'+p.uid+'/com_'+ck]={k:'comentario',d:uid,n:nome,x:x.slice(0,100),t:TS(),p:key};
        ci.value='';db.ref().update(u).catch(()=>alert('Comentário não enviado.'));
      };
    };
    d.querySelector('.pm').onclick=()=>{
      const it=[];
      if(p.uid!==uid&&window.abrirPrivado)it.push(['💬 Conversar em privado',()=>window.abrirPrivado(p.uid,p.n)]);
      if(window.verPerfil)it.push(['👤 Ver perfil',()=>window.verPerfil(p.uid,p.n)]);
      if(p.uid!==uid&&window.bloquear)it.push(['🚫 Bloquear',()=>window.bloquear(p.uid,p.n)]);
      it.push(['↪️ Partilhar na sala Geral',()=>{window._rc.enviar('Geral','📣 '+p.n+': '+(p.x||'📷 Foto').slice(0,400),p.img||null,null);alert('Partilhado na Geral ✅');}]);
      if(p.uid!==uid)it.push(['⚠️ Denunciar',()=>db.ref('denuncias/'+key+'_'+uid).set({sala:'feed',key,autor:p.uid,nome:p.n,texto:('[Mural] '+(p.x||'foto')).slice(0,200),hora:TS()}).then(()=>alert('Denúncia enviada. Obrigado!'))]);
      if(p.uid===uid||admin)it.push(['🗑️ Apagar publicação',()=>{const u={};u['posts/'+key]=null;if(p.full)u['fotos/'+key]=null;return db.ref().update(u);},'danger']);
      sheet(it);
    };
    return d;
  }
  function abrirNotifs(){
    const ts=Object.values(notifs).map(v=>v.t||0);if(ts.length)gr('nv_'+uid,String(Math.max(...ts)));
    pintarNotifs();
  }
  function pintarNotifs(){
    const Lt=$('nfLista');if(!Lt||!uid)return;
    const es=Object.entries(notifs).sort((a,b)=>b[1].t-a[1].t),nv=parseInt(ler('nv_'+uid,'0'));
    Lt.innerHTML=es.length?'':'<p class="aviso">Sem avisos por agora. Quando alguém gostar ou comentar as tuas publicações, aparece aqui. 🌱</p>';
    es.forEach(([k,v])=>{
      const d=document.createElement('div');d.className='item';d.style.cursor='pointer';
      d.textContent=({curtida:'❤️ ',comentario:'💬 ',seguiu:'👤 ',resposta:'🙋 ',melhor:'🏆 '}[v.k]||'🔔 ')+v.n+({curtida:' gostou da tua publicação: ',comentario:' comentou: ',seguiu:' começou a seguir-te',resposta:' respondeu à tua dúvida: ',melhor:' escolheu a tua resposta como a melhor: '}[v.k]||': ')+(v.k==='seguiu'?'':v.x)+'  · '+ha(v.t);
      d.onclick=()=>trocarTab('mural',aM);Lt.appendChild(d);
    });
    marca(aN,ativa('notifs')?0:es.filter(([k,v])=>v.t>nv).length);
  }
  const ativa=id=>{const p=$(id);return !!(p&&p.classList.contains('active'));};
  $('nfLimpar').onclick=()=>{const u={};Object.keys(notifs).forEach(k=>{u['notif/'+uid+'/'+k]=null;});db.ref().update(u);};
  const _a=window.abrirApp;
  window.abrirApp=async function(...a){
    await _a.apply(this,a);
    if(ini||!db||!uid)return;ini=true;
    db.ref('admins/'+uid).once('value').then(s=>{admin=s.val()===true;}).catch(()=>{});
    const lista=$('poLista'),r=db.ref('posts').orderByChild('t').limitToLast(15);
    r.on('child_added',s=>{const p=s.val();if(!p||!p.t||(window.__bloq&&window.__bloq.has(p.uid)))return;lista.insertBefore(cartao(s.key,p),lista.firstChild);});
    r.on('child_removed',s=>{const e=lista.querySelector('[data-p="'+s.key+'"]');if(e)e.remove();if(L[s.key]){L[s.key].forEach(x=>x.off());delete L[s.key];}});
    db.ref('notif/'+uid).limitToLast(40).on('value',s=>{notifs=s.val()||{};pintarNotifs();});
  };
})();

/* ========== 18. NAVEGAÇÃO INFERIOR (5 grupos) + REGISTO DE ERROS ========== */
(function(){
  const $=id=>document.getElementById(id),tabs=$('tabsApp'),cont=document.querySelector('.container');
  const G=[{ic:'🏠',rot:'Início',ks:['Mural','Estados','Avisos']},{ic:'💬',rot:'Conversas',ks:['Geral','Curso','Privado','Grupos']},{ic:'📚',rot:'Estudo',ks:['Dúvidas','Salas','Quiz','IA']},{ic:'🌍',rot:'Cultura',ks:['Dicionário','Desafio','África']},{ic:'👤',rot:'Perfil',ks:['Config','Admin']}];
  const txt=t=>(t.textContent||'').replace(/\d+\+?$/,'').trim();
  const grupoDe=t=>{const x=txt(t);return G.findIndex(g=>g.ks.some(k=>k==='IA'?/\bIA\b/.test(x):x.includes(k)));};
  let atual=1,abriu=false;const ultimo={};
  const bar=document.createElement('div');bar.id='navInf';
  bar.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:80;display:none;background:var(--bg2);border-top:2px solid #222;padding-bottom:env(safe-area-inset-bottom,0px)';
  const inner=document.createElement('div');inner.style.cssText='display:flex;max-width:900px;margin:0 auto';bar.appendChild(inner);
  G.forEach((g,i)=>{
    const b=document.createElement('button');b.type='button';
    b.style.cssText='flex:1;background:none;border:none;color:#8696a0;padding:8px 2px 6px;font-size:11px;cursor:pointer;position:relative;display:flex;flex-direction:column;align-items:center;gap:2px';
    b.innerHTML='<span style="font-size:22px">'+g.ic+'</span><span>'+g.rot+'</span>';
    b.onclick=()=>{const ts=[...tabs.children].filter(t=>grupoDe(t)===i);if(ts.length){const vs=ts.filter(t=>!/Estados|Avisos/.test(txt(t)));(vs.find(t=>t===ultimo[i])||vs[0]||ts[0]).click();}};
    inner.appendChild(b);
  });
  document.body.appendChild(bar);
  const css=document.createElement('style');
  css.textContent='#navInf button.on{color:var(--dourado)}#navInf button.on::before{content:"";position:absolute;top:0;left:25%;right:25%;height:3px;border-radius:0 0 3px 3px;background:var(--dourado)}#tabsApp.um{display:none!important}';
  document.head.appendChild(css);
  const logadoAgora=()=>{const h=$('headerApp');if(!h||getComputedStyle(h).display==='none')return false;return ![...document.querySelectorAll('.tela')].some(t=>getComputedStyle(t).display!=='none');};
  function atualizar(){
    const logado=logadoAgora();
    bar.style.display=logado?'block':'none';
    cont.style.paddingBottom=logado?'calc(62px + env(safe-area-inset-bottom,0px))':'';
    if(!logado)return;
    const ts=[...tabs.children];let vis=0;
    ts.forEach(t=>{const m=grupoDe(t)===atual&&!/Estados|Avisos/.test(txt(t));t.style.display=m?'':'none';if(m)vis++;});
    tabs.classList.toggle('um',vis<=1);
    [...inner.children].forEach((b,i)=>{
      b.classList.toggle('on',i===atual);
      let n=0;
      ts.filter(t=>grupoDe(t)===i).forEach(t=>{const v=[...t.querySelectorAll('.bd,.bd2,.bd3')].map(x=>parseInt(x.textContent)||0);if(v.length)n+=Math.max(...v);});
      let bd=b.querySelector('.nb');
      if(!n){if(bd)bd.remove();}
      else{if(!bd){bd=document.createElement('span');bd.className='nb';bd.style.cssText='position:absolute;top:2px;left:55%;background:#ff4757;color:#fff;border-radius:10px;font-size:10px;padding:0 5px;font-weight:700';b.appendChild(bd);}bd.textContent=n>99?'99+':n;}
    });
  }
  const _t=window.trocarTab;
  window.trocarTab=function(tab,el){_t(tab,el);const g=el?grupoDe(el):-1;if(g>=0){atual=g;ultimo[g]=el;}atualizar();};
  const _a=window.abrirApp;
  window.abrirApp=async function(...a){
    await _a.apply(this,a);
    if(!abriu&&logadoAgora()){abriu=true;setTimeout(()=>{const m=[...tabs.children].find(t=>/Mural/.test(t.textContent));if(m)m.click();atualizar();},300);}
  };
  setInterval(atualizar,1000);

  // ---- Registo de erros (só o dono vê, na aba Admin)
  let enviados=0,ver='?',admErr=false;const vistos=new Set();
  fetch('versao.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(d=>{ver=d.v;}).catch(()=>{});
  function registar(msg,onde){
    try{
      msg=String(msg||'').slice(0,200);
      if(!msg||/ResizeObserver|Script error/.test(msg)||vistos.has(msg)||enviados>=5||typeof db==='undefined'||!db||!uid)return;
      vistos.add(msg);enviados++;
      db.ref('erros').push({m:msg,f:String(onde||'').slice(0,120),u:uid,v:String(ver).slice(0,20),a:navigator.userAgent.slice(0,90),t:firebase.database.ServerValue.TIMESTAMP}).catch(()=>{});
    }catch(e){}
  }
  window.addEventListener('error',e=>registar(e.message,(e.filename||'').split('/').pop()+':'+e.lineno));
  window.addEventListener('unhandledrejection',e=>registar((e.reason&&e.reason.message)||e.reason,'promise'));
  setInterval(()=>{
    if(admErr||typeof db==='undefined'||!db||!uid)return;
    const d=document.querySelector('#admin .dic');if(!d)return;
    admErr=true;
    const h=document.createElement('div');
    h.innerHTML='<h3 class="sec">🐞 Erros dos utilizadores</h3><button class="btn alt" id="erAtu">🔄 Ver erros</button><button class="btn danger" id="erLimpar">🗑️ Limpar erros</button><div id="erLista"></div>';
    d.appendChild(h);
    const pintar=()=>db.ref('erros').limitToLast(20).once('value').then(s=>{
      const L=$('erLista');L.innerHTML='';const es=[];s.forEach(c=>es.push(c.val()));
      es.reverse().forEach(v=>{const e=document.createElement('div');e.className='item';e.textContent=v.m+' · '+(v.f||'')+' · v'+(v.v||'?')+' · '+new Date(v.t).toLocaleString('pt-AO');L.appendChild(e);});
      if(!es.length)L.innerHTML='<p class="aviso">Sem erros ✅</p>';
    }).catch(()=>{});
    $('erAtu').onclick=pintar;
    $('erLimpar').onclick=()=>db.ref('erros').once('value').then(s=>{const u={};s.forEach(c=>{u['erros/'+c.key]=null;});return db.ref().update(u);}).then(pintar);
    pintar();
  },2000);
})();

/* ========== 19. FASE B: PERFIL, SEGUIR, STORIES COM FOTO E GRUPOS ========== */
(function(){
  const $=id=>document.getElementById(id),TS=()=>firebase.database.ServerValue.TIMESTAMP;
  const OK=/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/;
  const tabs=$('tabsApp'),refIA=[...tabs.children].find(t=>(t.getAttribute('onclick')||'').includes("'ia'"))||tabs.lastElementChild;
  function aba(id,rot,html,abrir){
    const a=document.createElement('div');a.className='tab';a.textContent=rot;
    a.onclick=function(){trocarTab(id,this);if(abrir)abrir();};
    tabs.insertBefore(a,refIA);
    const p=document.createElement('div');p.id=id;p.className='painel';p.innerHTML=html;
    document.querySelector('.container').appendChild(p);return a;
  }
  function tela(html){
    const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;background:#000d;z-index:160;overflow:auto;display:flex;align-items:flex-start;justify-content:center;padding:20px 12px';
    const c=document.createElement('div');c.style.cssText='width:100%;max-width:520px;background:var(--bg2);border-radius:18px;padding:18px;position:relative';
    c.innerHTML='<button class="icon-btn" style="position:absolute;top:10px;right:10px;width:34px;height:34px">✕</button>'+html;
    c.firstChild.onclick=()=>w.remove();w.onclick=e=>{if(e.target===w)w.remove();};
    w.appendChild(c);document.body.appendChild(w);return {w,c};
  }
  function comp(f,max,q,lim){return new Promise((ok,err)=>{const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{URL.revokeObjectURL(u);let m=max,qq=q;for(let i=0;i<8;i++){const r=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);c.getContext('2d').drawImage(im,0,0,c.width,c.height);const d=c.toDataURL('image/jpeg',qq);if(d.length<=lim)return ok(d);m*=.85;qq=Math.max(.4,qq-.07);}err(new Error('grande'));};im.onerror=()=>err(new Error('img'));im.src=u;});}
  const escolher=()=>new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>res(i.files[0]||null);i.click();});
  function avatar(p,n,sz){
    const d=document.createElement('div');
    d.style.cssText='width:'+sz+'px;height:'+sz+'px;border-radius:50%;overflow:hidden;background:linear-gradient(135deg,#ffb800,#e63946);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:'+Math.round(sz/2.4)+'px;color:#0a0f1a;flex-shrink:0';
    if(p&&p.foto&&OK.test(p.foto)){const i=document.createElement('img');i.src=p.foto;i.style.cssText='width:100%;height:100%;object-fit:cover';d.appendChild(i);}
    else d.textContent=String(n||'?').trim().slice(0,2).toUpperCase();
    return d;
  }
  let off=0,seguindo=new Set(),st={},gs={},mg=new Set(),gAtual=null,gRef=null,modoMural='t';
  const ago=()=>Date.now()+off,hm=t=>new Date(t).toLocaleTimeString('pt-AO',{hour:'2-digit',minute:'2-digit'});

  // ---------- PERFIL ----------
  async function seguir(u,jaSigo){
    const x={};x['seguindo/'+uid+'/'+u]=jaSigo?null:true;x['seguidores/'+u+'/'+uid]=jaSigo?null:true;
    await db.ref().update(x);
    if(!jaSigo)db.ref('notif/'+u+'/seg_'+uid).set({k:'seguiu',d:uid,n:nome,x:'👤',t:TS()}).catch(()=>{});
  }
  async function verPerfil(u,n){
    const {w,c}=tela('<div id="pfBox" style="text-align:center;margin-top:14px"><p class="aviso">A carregar…</p></div>');
    const box=c.querySelector('#pfBox');
    const [ps,sg,sd]=await Promise.all([db.ref('perfis/'+u).once('value'),db.ref('seguidores/'+u).once('value'),db.ref('seguindo/'+u).once('value')]);
    const p=ps.val()||{};let seg=sg.hasChild(uid),ns=sg.numChildren();
    box.innerHTML='';
    const a=avatar(p,p.nome||n,96);a.style.margin='0 auto 10px';box.appendChild(a);
    const h=document.createElement('h3');h.style.color='var(--dourado)';h.textContent=p.nome||n;box.appendChild(h);
    const l=(t,st)=>{const e=document.createElement('div');e.textContent=t;e.style.cssText=st||'font-size:14px;margin:4px 0';box.appendChild(e);return e;};
    l('🎓 '+(p.curso||'—'));
    if(p.bio)l(p.bio,'font-size:14px;margin:8px 0;white-space:pre-wrap');
    if(p.aj)l('🤝 Posso ajudar em: '+p.aj);
    const cont=l('','font-size:13px;color:#8696a0;margin:8px 0'),nd=sd.numChildren();
    const pc=()=>{cont.textContent=ns+' seguidores · '+nd+' a seguir';};pc();
    const bt=(t,f)=>{const b=document.createElement('button');b.className='btn alt';b.textContent=t;b.onclick=f;box.appendChild(b);return b;};
    if(u===uid)bt('✏️ Editar o meu perfil',()=>{w.remove();editar();});
    else{
      const bs=bt(seg?'✅ A seguir':'➕ Seguir',async()=>{try{await seguir(u,seg);seg=!seg;ns+=seg?1:-1;bs.textContent=seg?'✅ A seguir':'➕ Seguir';pc();}catch(e){alert('Não foi possível.');}});
      if(window.abrirPrivado)bt('💬 Mensagem',()=>{w.remove();window.abrirPrivado(u,p.nome||n);});
    }
  }
  function editar(){
    const {w,c}=tela('<h3 style="color:var(--dourado)">🖼️ O meu perfil</h3><div id="edAv" style="display:flex;justify-content:center;margin:10px 0"></div><button class="btn alt" id="edF">📷 Mudar foto</button><textarea id="edB" rows="3" maxlength="150" placeholder="Biografia (ex.: Estudo Informática e gosto de Matemática)" style="width:100%;padding:12px;margin:8px 0;background:var(--card);color:var(--text);border:2px solid transparent;border-radius:12px;font-size:16px;font-family:inherit;resize:none"></textarea><input id="edA" maxlength="80" placeholder="Posso ajudar em… (ex.: Matemática, Física)"><button class="btn" id="edS">Guardar</button>');
    let foto=null;
    const mostra=p=>{const e=c.querySelector('#edAv');e.innerHTML='';e.appendChild(avatar(p,nome,90));};
    db.ref('perfis/'+uid).once('value').then(s=>{const p=s.val()||{};c.querySelector('#edB').value=p.bio||'';c.querySelector('#edA').value=p.aj||'';mostra(p);});
    c.querySelector('#edF').onclick=async()=>{const f=await escolher();if(!f)return;try{foto=await comp(f,160,.75,15000);mostra({foto});}catch(e){alert('Imagem muito grande.');}};
    c.querySelector('#edS').onclick=()=>{
      const x={bio:c.querySelector('#edB').value.trim().slice(0,150),aj:c.querySelector('#edA').value.trim().slice(0,80)};
      if(foto)x.foto=foto;
      db.ref('perfis/'+uid).update(x).then(()=>{w.remove();alert('Perfil guardado ✅');}).catch(()=>alert('Não foi possível guardar.'));
    };
  }
  window.verPerfil=verPerfil;

  // ---------- STORIES (24 h) ----------
  async function criarStory(){
    const f=await escolher();if(!f)return;
    let img;try{img=await comp(f,720,.75,100000);}catch(e){return alert('Imagem muito grande.');}
    const leg=(prompt('Legenda (opcional):')||'').slice(0,80);
    try{
      const k=db.ref('fotos').push().key,u={};
      const old=(await db.ref('stories/'+uid+'/k').once('value')).val();if(old)u['fotos/'+old]=null;
      u['fotos/'+k]={uid,d:img};u['stories/'+uid]={n:nome,c:cursoAtual,k,x:leg,t:TS(),ate:ago()+86300000};
      await db.ref().update(u);
    }catch(e){alert('Não foi possível publicar o story.');}
  }
  async function verStory(u,v){
    const w=document.createElement('div');
    w.style.cssText='position:fixed;inset:0;background:#000;z-index:200;display:flex;flex-direction:column;align-items:center;justify-content:center';
    w.innerHTML='<div style="position:absolute;top:0;left:0;right:0;padding:14px 12px 10px;color:#fff;display:flex;justify-content:space-between;align-items:center;background:linear-gradient(#000b,transparent);z-index:2"><span class="sn"></span><span><span class="sv" style="margin-right:12px"></span><b class="sd" style="cursor:pointer;padding:6px 10px;display:none">🗑️</b><b class="sx" style="cursor:pointer;padding:6px 10px">✕</b></span></div><div style="position:absolute;left:12px;right:12px;top:6px;height:3px;background:#fff4"><div class="sb" style="height:100%;width:0;background:#fff;transition:width 9s linear"></div></div><img style="max-width:100%;max-height:78vh;display:none"><div class="sl" style="color:#fff;padding:14px;text-align:center"></div>';
    w.querySelector('.sn').textContent=v.n+' · '+v.c;w.querySelector('.sl').textContent=v.x||'';
    document.body.appendChild(w);
    const fecha=()=>{clearTimeout(tm);w.remove();};let tm=setTimeout(fecha,10000);
    w.querySelector('.sx').onclick=fecha;
    db.ref('fotos/'+v.k+'/d').once('value').then(s=>{const d=s.val();if(d&&OK.test(d)){const i=w.querySelector('img');i.src=d;i.style.display='block';setTimeout(()=>{w.querySelector('.sb').style.width='100%';},50);}else w.querySelector('.sl').textContent='Story indisponível.';});
    if(u===uid){
      db.ref('storyViews/'+uid).once('value').then(s=>{w.querySelector('.sv').textContent='👁️ '+s.numChildren();});
      const d=w.querySelector('.sd');d.style.display='inline';
      d.onclick=()=>{const x={};x['stories/'+uid]=null;x['fotos/'+v.k]=null;db.ref().update(x);fecha();};
    }else db.ref('storyViews/'+u+'/'+uid).set(true).catch(()=>{});
  }
  function pintarStories(){
    const R=$('stRow');if(!R)return;R.innerHTML='';
    const add=document.createElement('div');add.style.cssText='text-align:center;cursor:pointer;flex-shrink:0;width:64px';
    add.innerHTML='<div style="width:56px;height:56px;border-radius:50%;border:2px dashed var(--dourado);display:flex;align-items:center;justify-content:center;font-size:24px;margin:3px auto">➕</div><small style="font-size:11px">O teu story</small>';
    add.onclick=criarStory;R.appendChild(add);
    Object.entries(st).filter(([u,v])=>v&&v.ate>ago()).sort((a,b)=>((b[0]===uid)-(a[0]===uid))||(seguindo.has(b[0])-seguindo.has(a[0]))||b[1].t-a[1].t).forEach(([u,v])=>{
      const d=document.createElement('div');d.style.cssText='text-align:center;cursor:pointer;flex-shrink:0;width:64px';
      const ring=document.createElement('div');ring.style.cssText='padding:3px;border-radius:50%;background:conic-gradient(#ffb800,#e63946,#00d26a,#ffb800);width:62px;height:62px;margin:0 auto';
      const a=avatar(null,v.n,56);a.style.border='2px solid var(--bg)';ring.appendChild(a);
      const s=document.createElement('small');s.style.fontSize='11px';s.textContent=u===uid?'O meu':String(v.n).slice(0,9);
      d.append(ring,s);d.onclick=()=>verStory(u,v);R.appendChild(d);
    });
  }

  // ---------- GRUPOS ----------
  const aG=aba('grupos','👥 Grupos','<div id="grL" style="display:flex;flex-direction:column;flex:1;min-height:0"><div class="barra-topo">👥 Grupos de estudo</div><div class="dic"><div class="config-card" style="margin-bottom:10px"><h3>➕ Criar grupo</h3><input id="grN" maxlength="30" placeholder="Nome (ex.: Matemática 10ª classe)"><input id="grT" maxlength="60" placeholder="Tema ou descrição (opcional)"><button class="btn" id="grC">Criar e entrar</button></div><input id="grQ" placeholder="🔎 Procurar grupos…"><div id="grLista"></div></div></div><div id="grChat" style="display:none;flex:1;min-height:0;flex-direction:column"><div class="barra-topo" style="display:flex;align-items:center;gap:8px"><button class="icon-btn" id="grV" style="width:34px;height:34px">←</button><span id="grNome" style="flex:1;text-align:left"></span><button class="icon-btn" id="grX" style="width:34px;height:34px;display:none">🗑️</button></div><div class="msgs" id="grMsgs"></div><div class="input-area"><textarea id="grTxt" rows="1" maxlength="500" placeholder="Escreve para o grupo…"></textarea><button class="icon-btn" id="grE">➤</button></div></div>',()=>{if(!gAtual)listaG();});
  function listaG(){
    const q=($('grQ').value||'').toLowerCase(),L=$('grLista');L.innerHTML='';
    const es=Object.entries(gs).filter(([g,v])=>v&&(!q||(v.n+' '+(v.x||'')).toLowerCase().includes(q))).sort((a,b)=>(mg.has(b[0])-mg.has(a[0]))||b[1].t-a[1].t);
    if(!es.length)L.innerHTML='<p class="aviso">Ainda não há grupos. Cria o primeiro! 🌱</p>';
    es.forEach(([g,v])=>{
      const d=document.createElement('div');d.className='item';d.style.cursor='pointer';d.innerHTML='<b></b><br><small style="color:#8696a0;font-weight:400"></small>';
      d.querySelector('b').textContent=(mg.has(g)?'✅ ':'👥 ')+v.n;d.querySelector('small').textContent=v.x||'Grupo de estudo';
      d.onclick=()=>abrirG(g,v);L.appendChild(d);
    });
  }
  async function abrirG(g,v){
    if(!mg.has(g)){
      if(!confirm('Entrar no grupo "'+v.n+'"?'))return;
      const x={};x['membros/'+g+'/'+uid]=true;x['meusgrupos/'+uid+'/'+g]=true;
      try{await db.ref().update(x);mg.add(g);}catch(e){return alert('Não foi possível entrar.');}
    }
    gAtual=g;trocarTab('grupos',aG);
    $('grL').style.display='none';$('grChat').style.display='flex';
    $('grNome').textContent='👥 '+v.n;$('grX').style.display=v.d===uid?'inline-block':'none';
    $('grMsgs').innerHTML='';if(window.__sepReset)window.__sepReset('grMsgs');
    if(gRef)gRef.off();
    const r=db.ref('gmsgs/'+g).limitToLast(80);gRef=r;
    r.on('child_added',s=>{
      const m=s.val();if(!m||!m.t)return;
      window.__sepData('grMsgs',m.t);const minha=m.uid===uid;
      addMsg('grMsgs',m.n,(minha?'':'<div class="nome">'+esc(m.n)+'</div>')+esc(m.x)+'<div class="hora">'+hm(m.t)+'</div>',minha?'mine':'');
    },()=>addMsg('grMsgs','Sistema','⚠️ Sem permissão para ler este grupo.','bot'));
  }
  function enviarG(){
    const t=$('grTxt').value.trim();if(!t||!gAtual)return;
    const k=db.ref('gmsgs/'+gAtual).push().key,x={};
    x['gmsgs/'+gAtual+'/'+k]={uid,n:nome,x:t.slice(0,500),t:TS()};x['limite/'+uid]=TS();
    $('grTxt').value='';$('grTxt').style.height='auto';
    db.ref().update(x).catch(()=>alert('Mensagem não enviada. Espera 2 segundos entre mensagens.'));
  }
  $('grE').onclick=enviarG;
  $('grTxt').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!matchMedia('(pointer:coarse)').matches){e.preventDefault();enviarG();}});
  $('grTxt').addEventListener('input',()=>{const t=$('grTxt');t.style.height='auto';t.style.height=Math.min(t.scrollHeight,120)+'px';});
  $('grV').onclick=()=>{gAtual=null;if(gRef){gRef.off();gRef=null;}$('grChat').style.display='none';$('grL').style.display='flex';listaG();};
  $('grX').onclick=()=>{if(!gAtual||!confirm('Apagar este grupo para todos?'))return;const g=gAtual;db.ref('grupos/'+g).remove().then(()=>$('grV').onclick()).catch(()=>alert('Não foi possível apagar.'));};
  $('grQ').addEventListener('input',listaG);
  $('grC').onclick=()=>{
    const n=$('grN').value.trim(),t=$('grT').value.trim();if(n.length<3)return alert('Dá um nome ao grupo (mín. 3 letras).');
    const g=db.ref('grupos').push().key,x={};
    x['grupos/'+g]={n:n.slice(0,30),x:t.slice(0,60),d:uid,t:TS()};x['membros/'+g+'/'+uid]=true;x['meusgrupos/'+uid+'/'+g]=true;
    db.ref().update(x).then(()=>{mg.add(g);$('grN').value='';$('grT').value='';}).catch(()=>alert('Não foi possível criar o grupo.'));
  };

  // ---------- LIGAR TUDO AO ENTRAR ----------
  function iniciar(){
    db.ref('.info/serverTimeOffset').once('value').then(s=>{off=s.val()||0;});
    db.ref('seguindo/'+uid).on('value',s=>{seguindo=new Set(Object.keys(s.val()||{}));pintarStories();filtrar();});
    db.ref('stories').on('value',s=>{st=s.val()||{};pintarStories();});
    db.ref('meusgrupos/'+uid).on('value',s=>{mg=new Set(Object.keys(s.val()||{}));listaG();});
    db.ref('grupos').limitToLast(60).on('value',s=>{gs=s.val()||{};listaG();});
    // faixa de stories e filtro no Mural
    const dic=document.querySelector('#mural .dic');
    if(dic&&!$('stRow')){
      const r=document.createElement('div');r.id='stRow';r.style.cssText='display:flex;gap:10px;overflow-x:auto;padding:4px 0 10px';dic.insertBefore(r,dic.firstChild);
      const f=document.createElement('div');f.style.cssText='display:flex;gap:8px;margin-bottom:10px';
      f.innerHTML='<button class="btn alt" data-f="t" style="margin:0">Todos</button><button class="btn alt" data-f="s" style="margin:0">Seguindo</button>';
      dic.insertBefore(f,$('poLista'));
      f.querySelectorAll('button').forEach(b=>{b.onclick=()=>{modoMural=b.dataset.f;filtrar();};});
      new MutationObserver(filtrar).observe($('poLista'),{childList:true});
      pintarStories();filtrar();
    }
    // cartão na Config
    const g=document.querySelector('#config .config-grid');
    if(g&&!$('cfPerfil')){
      const c=document.createElement('div');c.className='config-card';c.id='cfPerfil';
      c.innerHTML='<h3>🖼️ Foto e biografia</h3><p class="aviso">Aparecem no teu perfil público.</p><button class="btn alt" id="cfV">👤 Ver o meu perfil</button><button class="btn alt" id="cfE">✏️ Editar foto e biografia</button>';
      g.insertBefore(c,g.lastElementChild);
      c.querySelector('#cfV').onclick=()=>verPerfil(uid,nome);c.querySelector('#cfE').onclick=editar;
    }
  }
  function filtrar(){
    const so=modoMural==='s';
    document.querySelectorAll('#poLista .item').forEach(e=>{e.style.display=(!so||e.dataset.u===uid||seguindo.has(e.dataset.u))?'':'none';});
    document.querySelectorAll('#mural [data-f]').forEach(b=>{b.style.background=b.dataset.f===modoMural?'#ffb80055':'';});
  }
  let ini=false;const _a=window.abrirApp;
  window.abrirApp=async function(...a){await _a.apply(this,a);if(ini||typeof db==='undefined'||!db||!uid)return;ini=true;iniciar();};
})();

/* ========== 20. FASE C: DÚVIDAS, SALAS DE ESTUDO E QUIZ DA IA ========== */
(function(){
  const $=id=>document.getElementById(id),TS=()=>firebase.database.ServerValue.TIMESTAMP;
  const ler=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:v;}catch(e){return d;}};
  const gr=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
  const tabs=$('tabsApp'),refIA=[...tabs.children].find(t=>(t.getAttribute('onclick')||'').includes("'ia'"))||tabs.lastElementChild;
  function aba(id,rot,html){
    const a=document.createElement('div');a.className='tab';a.textContent=rot;a.onclick=function(){trocarTab(id,this);};
    tabs.insertBefore(a,refIA);
    const p=document.createElement('div');p.id=id;p.className='painel';p.innerHTML=html;document.querySelector('.container').appendChild(p);return a;
  }
  function tela(html){
    const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;background:#000d;z-index:160;overflow:auto;display:flex;align-items:flex-start;justify-content:center;padding:20px 12px';
    const c=document.createElement('div');c.style.cssText='width:100%;max-width:560px;background:var(--bg2);border-radius:18px;padding:18px;position:relative';
    c.innerHTML='<button class="icon-btn" style="position:absolute;top:10px;right:10px;width:34px;height:34px">✕</button>'+html;
    c.firstChild.onclick=()=>w.remove();w.onclick=e=>{if(e.target===w)w.remove();};w.appendChild(c);document.body.appendChild(w);return {w,c};
  }
  const TA='width:100%;padding:12px;background:var(--card);color:var(--text);border:2px solid transparent;border-radius:12px;font-size:16px;font-family:inherit;resize:none;margin:6px 0';
  let off=0,admin=false,ini=false,dvs={},estF={},nomes={},fDv='t',ses=null,tmrS=null;
  const ago=()=>Date.now()+off;
  const ha=t=>{const m=Math.round((Date.now()-t)/60000);return m<1?'agora':m<60?m+' min':m<1440?Math.floor(m/60)+' h':new Date(t).toLocaleDateString('pt-AO',{day:'numeric',month:'short'});};
  const hmin=m=>m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min';

  // ---------- DÚVIDAS ----------
  aba('duvidas','❓ Dúvidas','<div class="barra-topo">❓ Dúvidas da turma</div><div class="dic"><div class="config-card" style="margin-bottom:10px"><h3>Pergunta à turma</h3><input id="dvD" maxlength="30" placeholder="Disciplina (ex.: Matemática)"><textarea id="dvX" rows="3" maxlength="300" placeholder="Qual é a tua dúvida?" style="'+TA+'"></textarea><button class="btn" id="dvP">Perguntar</button></div><h3 class="sec">🏅 Quem mais ajuda</h3><div id="dvRk" style="font-size:14px;margin-bottom:8px"></div><div id="dvF" style="display:flex;gap:8px;margin-bottom:8px"><button class="btn alt" data-f="t" style="margin:0">Todas</button><button class="btn alt" data-f="a" style="margin:0">Sem resposta</button><button class="btn alt" data-f="r" style="margin:0">Resolvidas</button></div><div id="dvL"></div></div>');
  $('dvP').onclick=()=>{
    const d=$('dvD').value.trim(),x=$('dvX').value.trim();
    if(d.length<2||x.length<8)return alert('Escreve a disciplina e a dúvida (mín. 8 letras).');
    const k=db.ref('duvidas').push().key,u={};u['duvidas/'+k]={uid,n:nome,c:cursoAtual,d:d.slice(0,30),x:x.slice(0,300),t:TS()};u['limite/'+uid]=TS();
    db.ref().update(u).then(()=>{$('dvX').value='';}).catch(()=>alert('Não foi possível publicar. Espera uns segundos entre perguntas.'));
  };
  $('dvF').querySelectorAll('button').forEach(b=>{b.onclick=()=>{fDv=b.dataset.f;pintarDv();};});
  function pintarDv(){
    const L=$('dvL');if(!L)return;
    $('dvF').querySelectorAll('button').forEach(b=>{b.style.background=b.dataset.f===fDv?'#ffb80055':'';});
    const es=Object.entries(dvs).filter(([k,v])=>v&&(fDv==='t'||(fDv==='a'?!v.ok:!!v.ok))).sort((a,b)=>b[1].t-a[1].t);
    L.innerHTML=es.length?'':'<p class="aviso">Nenhuma dúvida aqui. Sê o primeiro a perguntar! 🌱</p>';
    es.forEach(([k,v])=>{
      const d=document.createElement('div');d.className='item';d.style.cursor='pointer';
      d.innerHTML='<span class="ctag"></span> <b></b> <small style="color:#8696a0;font-weight:400"></small><div class="q" style="margin-top:4px;font-weight:400"></div><div class="s" style="font-size:12px;margin-top:4px"></div>';
      d.querySelector('.ctag').textContent=v.d;d.querySelector('b').textContent=v.n;d.querySelector('small').textContent='· '+ha(v.t);
      d.querySelector('.q').textContent=v.x.length>140?v.x.slice(0,140)+'…':v.x;
      const s=d.querySelector('.s');s.textContent=v.ok?'✅ Resolvida':'💬 Aberta — toca para responder';s.style.color=v.ok?'var(--verde)':'var(--dourado)';
      d.onclick=()=>abrirDv(k,v);L.appendChild(d);
    });
  }
  function abrirDv(id,v){
    const {w,c}=tela('<span class="ctag"></span> <b></b><div class="q" style="margin:8px 0;white-space:pre-wrap"></div><button class="btn alt" id="dvIA" style="margin-top:0">🤖 Sugestão da IA</button><div id="dvSug" style="display:none;margin:8px 0;padding:10px;border-radius:12px;background:var(--card);font-size:14px;white-space:pre-wrap"></div><h3 class="sec">Respostas</h3><div id="dvR"></div><textarea id="dvRx" rows="2" maxlength="400" placeholder="Escreve a tua resposta…" style="'+TA+'"></textarea><button class="btn" id="dvRe">Responder</button><button class="btn danger" id="dvDel" style="display:none">🗑️ Apagar dúvida</button>');
    c.querySelector('.ctag').textContent=v.d;c.querySelector('b').textContent=v.n+' · '+v.c;c.querySelector('.q').textContent=v.x;
    const ref=db.ref('respostas/'+id);
    ref.on('child_added',s=>{
      const r=s.val();if(!r)return;
      const e=document.createElement('div');e.className='item';e.innerHTML='<b></b> <small style="color:#8696a0;font-weight:400"></small><div class="x" style="font-weight:400;white-space:pre-wrap"></div>';
      e.querySelector('b').textContent=(v.ok===s.key?'✅ ':'')+r.n;e.querySelector('small').textContent='· '+ha(r.t);e.querySelector('.x').textContent=r.x;
      if(v.ok===s.key)e.style.borderLeftColor='var(--verde)';
      if(v.uid===uid&&r.uid!==uid&&!v.ok){
        const b=document.createElement('button');b.className='btn alt';b.textContent='✅ Esta é a melhor resposta';b.style.cssText='width:auto;padding:8px 12px;font-size:13px;margin:6px 0 0';
        b.onclick=async()=>{
          try{
            await db.ref('duvidas/'+id+'/ok').set(s.key);
            await db.ref('reput/'+r.uid+'/'+id).set(true).catch(()=>{});
            db.ref('notif/'+r.uid+'/mel_'+id).set({k:'melhor',d:uid,n:nome,x:v.x.slice(0,80),t:TS(),p:id}).catch(()=>{});
            ref.off();w.remove();alert('Melhor resposta escolhida ✅ Obrigado por ajudares a turma!');
          }catch(e){alert('Não foi possível marcar.');}
        };
        e.appendChild(b);
      }
      c.querySelector('#dvR').appendChild(e);
    });
    c.querySelector('#dvRe').onclick=()=>{
      const x=c.querySelector('#dvRx').value.trim();if(x.length<2)return;
      const rk=ref.push().key,u={};u['respostas/'+id+'/'+rk]={uid,n:nome,x:x.slice(0,400),t:TS()};
      if(v.uid!==uid)u['notif/'+v.uid+'/dv_'+rk]={k:'resposta',d:uid,n:nome,x:x.slice(0,80),t:TS(),p:id};
      c.querySelector('#dvRx').value='';db.ref().update(u).catch(()=>alert('Resposta não enviada.'));
    };
    c.querySelector('#dvIA').onclick=async()=>{
      const sg=c.querySelector('#dvSug');sg.style.display='block';sg.textContent='🤖 A pensar…';
      try{const d=await window.chamarGroq([{role:'user',content:('Responde de forma curta, clara e correta a esta dúvida de estudo ('+v.d+'): '+v.x).slice(0,1400)}]);sg.textContent='🤖 Sugestão da IA (confirma com os teus livros):\n'+String(d.choices[0].message.content||'').trim();}
      catch(e){sg.textContent='A IA não conseguiu responder agora. Tenta outra vez.';}
    };
    if(v.uid===uid||admin){const b=c.querySelector('#dvDel');b.style.display='block';b.onclick=()=>{if(confirm('Apagar esta dúvida?'))db.ref('duvidas/'+id).remove().then(()=>{ref.off();w.remove();});};}
  }
  async function nomeDe(u){if(nomes[u])return nomes[u];try{nomes[u]=(await db.ref('perfis/'+u+'/nome').once('value')).val()||'Aluno';}catch(e){nomes[u]='Aluno';}return nomes[u];}
  async function pintarRk(snap){
    const el=$('dvRk');if(!el)return;
    const top=Object.entries(snap.val()||{}).map(([u,o])=>[u,Object.keys(o||{}).length]).sort((a,b)=>b[1]-a[1]).slice(0,5);
    if(!top.length){el.textContent='Ainda ninguém. Responde às dúvidas e escolhe a melhor resposta! 🌱';return;}
    const ns=await Promise.all(top.map(t=>nomeDe(t[0])));
    el.textContent=top.map((t,i)=>(['🥇','🥈','🥉'][i]||(i+1)+'.')+' '+ns[i]+' — '+t[1]+(t[1]===1?' melhor resposta':' melhores respostas')).join('\n');el.style.whiteSpace='pre-line';
  }

  // ---------- SALAS DE ESTUDO ----------
  aba('salas','⏱️ Salas','<div class="barra-topo">⏱️ Salas de estudo</div><div class="dic"><div class="config-card" style="margin-bottom:10px"><h3>Estuda com a Rede</h3><div id="slRel" style="font-size:44px;font-weight:700;text-align:center;margin:6px 0;color:var(--dourado)">00:00</div><input id="slD" maxlength="30" placeholder="O que vais estudar? (ex.: Física)"><select id="slT"><option value="25">25 minutos</option><option value="45">45 minutos</option><option value="60">1 hora</option><option value="90">1 h 30</option></select><button class="btn" id="slI">▶️ Começar a estudar</button><button class="btn alt" id="slP" style="display:none">⏹️ Parar</button></div><h3 class="sec">📚 Em estudo agora</h3><div id="slA"></div><h3 class="sec">🏆 Quem mais estudou esta semana</h3><div id="slR"></div></div>');
  const semana=()=>{const d=new Date(ago()),t=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()));t.setUTCDate(t.getUTCDate()+4-(t.getUTCDay()||7));const a=new Date(Date.UTC(t.getUTCFullYear(),0,1));return t.getUTCFullYear()+'-W'+String(Math.ceil(((t-a)/864e5+1)/7)).padStart(2,'0');};
  function creditar(min){
    min=Math.min(120,Math.max(0,Math.floor(min)));if(min<1)return;
    db.ref('tempo/'+semana()+'/'+uid).transaction(c=>({n:nome,m:Math.min(10080,((c&&c.m)||0)+min)})).catch(()=>{});
  }
  function correr(){
    clearInterval(tmrS);$('slI').style.display='none';$('slP').style.display='block';
    const tick=()=>{const r=Math.max(0,ses.fim-ago());$('slRel').textContent=String(Math.floor(r/60000)).padStart(2,'0')+':'+String(Math.floor(r/1000)%60).padStart(2,'0');if(r<=0)terminar(true);};
    tick();tmrS=setInterval(tick,1000);
  }
  function terminar(completo){
    clearInterval(tmrS);if(!ses)return;
    const min=completo?ses.min:Math.floor((ago()-ses.ini)/60000);
    creditar(min);gr('sessaoEst','');db.ref('estados/'+uid).remove().catch(()=>{});
    ses=null;$('slRel').textContent='00:00';$('slI').style.display='block';$('slP').style.display='none';
    if(completo){try{navigator.vibrate&&navigator.vibrate([200,100,200]);tocarSom();}catch(e){}alert('🎉 Sessão concluída! +'+min+' minutos de estudo.');}
  }
  $('slI').onclick=()=>{
    const d=$('slD').value.trim();if(d.length<2)return alert('Diz o que vais estudar.');
    const min=parseInt($('slT').value);ses={ini:ago(),fim:ago()+min*60000,d:d.slice(0,30),min};gr('sessaoEst',JSON.stringify(ses));
    db.ref('estados/'+uid).set({n:nome,c:cursoAtual,k:'estudo',x:ses.d,t:TS(),ate:ses.fim}).catch(()=>{});
    correr();
  };
  $('slP').onclick=()=>{if(confirm('Parar a sessão? Só conta o tempo que já estudaste.'))terminar(false);};
  function pintarAgora(){
    const L=$('slA');if(!L)return;const ag=ago();
    const es=Object.entries(estF).filter(([u,v])=>v&&v.k==='estudo'&&v.ate>ag).sort((a,b)=>a[1].ate-b[1].ate);
    L.innerHTML=es.length?'':'<p class="aviso">Ninguém a estudar agora. Começa tu e puxa a turma! 📚</p>';
    es.forEach(([u,v])=>{
      const d=document.createElement('div');d.className='item';d.innerHTML='<b></b> <span class="ctag"></span><br><span class="x"></span><br><small style="color:#8696a0;font-weight:400"></small>';
      d.querySelector('b').textContent=v.n;d.querySelector('.ctag').textContent=v.c;d.querySelector('.x').textContent='📚 '+v.x;
      d.querySelector('small').textContent='termina em '+hmin(Math.max(1,Math.round((v.ate-ag)/60000)));
      if(u!==uid&&window.abrirPrivado){const b=document.createElement('button');b.className='btn alt';b.textContent='💬 Estudar juntos';b.style.cssText='width:auto;padding:8px 12px;font-size:13px;margin:6px 0 0';b.onclick=()=>window.abrirPrivado(u,v.n,'Vamos estudar juntos '+v.x+'?');d.appendChild(b);}
      L.appendChild(d);
    });
  }
  function pintarSemana(snap){
    const L=$('slR');if(!L)return;
    const es=Object.values(snap.val()||{}).filter(v=>v&&v.m).sort((a,b)=>b.m-a.m).slice(0,10);
    L.innerHTML=es.length?'':'<p class="aviso">Esta semana ainda ninguém estudou. Sê o primeiro! 🏁</p>';
    es.forEach((v,i)=>{const d=document.createElement('div');d.className='rank';const a=document.createElement('span'),b=document.createElement('b');a.textContent=(['🥇','🥈','🥉'][i]||(i+1)+'.')+' '+v.n;b.textContent=hmin(v.m);d.append(a,b);L.appendChild(d);});
  }

  // ---------- QUIZ DA IA ----------
  aba('quiz','🧠 Quiz','<div class="barra-topo">🧠 Quiz criado pela IA</div><div class="dic"><div id="qzIn"><textarea id="qzT" rows="6" maxlength="900" placeholder="Cola aqui os teus apontamentos, ou escreve só um tema (ex.: Leis de Newton)…" style="'+TA+'"></textarea><button class="btn" id="qzG">🧠 Criar quiz</button><p class="aviso">A IA cria 5 perguntas de escolha múltipla. Ela pode errar, por isso confirma com os teus livros e apontamentos.</p></div><div id="qzJ" style="display:none"></div></div>');
  function jogarQuiz(qs){
    $('qzIn').style.display='none';const J=$('qzJ');J.style.display='block';let i=0,ac=0;
    const nova=()=>{J.style.display='none';$('qzIn').style.display='block';};
    function mostrar(){
      J.innerHTML='';
      if(i>=qs.length){
        const r=document.createElement('div');r.className='dia';r.innerHTML='<small>Resultado</small><b></b>';r.querySelector('b').textContent=ac+' / '+qs.length+(ac===qs.length?' 🎉':'');J.appendChild(r);
        const b1=document.createElement('button');b1.className='btn';b1.textContent='🔁 Refazer';b1.onclick=()=>{i=0;ac=0;mostrar();};
        const b2=document.createElement('button');b2.className='btn alt';b2.textContent='📝 Novo quiz';b2.onclick=nova;J.append(b1,b2);return;
      }
      const q=qs[i],t=document.createElement('div');t.style.cssText='font-size:18px;font-weight:700;margin:10px 0';t.textContent=(i+1)+'/'+qs.length+' · '+q.p;J.appendChild(t);
      const ex=document.createElement('div');ex.style.cssText='font-size:14px;margin:8px 0;display:none';
      q.o.forEach((o,k)=>{
        const b=document.createElement('button');b.className='opt';b.textContent=String(o);
        b.onclick=()=>{
          if(J.dataset.r==='1')return;J.dataset.r='1';
          [...J.querySelectorAll('.opt')].forEach((x,n)=>{if(n===q.c)x.classList.add('ok');});
          if(k===q.c)ac++;else b.classList.add('no');
          ex.style.display='block';ex.textContent='💡 '+(q.e||'');
          const nx=document.createElement('button');nx.className='btn';nx.textContent=i+1<qs.length?'Seguinte ➡️':'Ver resultado';nx.onclick=()=>{J.dataset.r='';i++;mostrar();};J.appendChild(nx);
        };
        J.appendChild(b);
      });
      J.appendChild(ex);
    }
    J.dataset.r='';mostrar();
  }
  $('qzG').onclick=async()=>{
    const t=$('qzT').value.trim();if(t.length<3)return alert('Escreve um tema ou cola os teus apontamentos.');
    const g=$('qzG');g.disabled=true;g.textContent='A criar o quiz…';
    const base=t.length<60?'sobre o tema: '+t:'sobre este texto:\n'+t;
    const pedido='Cria um quiz de 5 perguntas de escolha múltipla, com 4 opções cada, em português, '+base+'\nResponde APENAS com JSON válido, sem texto antes nem depois, neste formato: [{"p":"pergunta","o":["A","B","C","D"],"c":0,"e":"explicação curta"}] onde c é o índice (0 a 3) da opção certa.';
    try{
      const d=await window.chamarGroq([{role:'user',content:pedido.slice(0,1450)}]);
      const r=String(d.choices[0].message.content||''),a=r.indexOf('['),b=r.lastIndexOf(']');
      const qs=JSON.parse(r.slice(a,b+1)).filter(q=>q&&typeof q.p==='string'&&Array.isArray(q.o)&&q.o.length===4&&Number.isInteger(q.c)&&q.c>=0&&q.c<4).slice(0,5);
      if(qs.length<3)throw new Error('formato');
      jogarQuiz(qs);
    }catch(e){alert('A IA não conseguiu criar o quiz agora. Tenta outra vez, ou com um texto mais curto.');}
    finally{g.disabled=false;g.textContent='🧠 Criar quiz';}
  };

  // ---------- LIGAR AO ENTRAR ----------
  function iniciar(){
    db.ref('.info/serverTimeOffset').once('value').then(s=>{off=s.val()||0;
      try{const sv=JSON.parse(ler('sessaoEst','null'));if(sv&&sv.fim){if(sv.fim<=ago()){creditar(sv.min);gr('sessaoEst','');}else{ses=sv;correr();}}}catch(e){}
      db.ref('tempo/'+semana()).on('value',pintarSemana);
    });
    db.ref('admins/'+uid).once('value').then(s=>{admin=s.val()===true;}).catch(()=>{});
    db.ref('duvidas').orderByChild('t').limitToLast(30).on('value',s=>{dvs=s.val()||{};pintarDv();});
    db.ref('reput').on('value',pintarRk);
    db.ref('estados').on('value',s=>{estF=s.val()||{};pintarAgora();});
    setInterval(pintarAgora,30000);
  }
  const _a=window.abrirApp;
  window.abrirApp=async function(...a){await _a.apply(this,a);if(ini||typeof db==='undefined'||!db||!uid)return;ini=true;iniciar();};
})();

/* ========== 21. FASE D: MODERAÇÃO DO DICIONÁRIO, BLOQUEIOS E APP CHECK ========== */
(function(){
  const $=id=>document.getElementById(id),TS=()=>firebase.database.ServerValue.TIMESTAMP;
  // App Check (opcional): cola aqui a chave do site reCAPTCHA v3 que criares no Firebase. Vazio = desligado.
  const APPCHECK_KEY='';
  if(APPCHECK_KEY){
    const sc=document.createElement('script');sc.src='https://www.gstatic.com/firebasejs/9.23.0/firebase-app-check-compat.js';
    sc.onload=()=>{try{initFB();firebase.appCheck().activate(APPCHECK_KEY,true);}catch(e){}};document.head.appendChild(sc);
  }
  const bloq=new Set();window.__bloq=bloq;
  let admin=false,ini=false,mod=false;const nomes={};
  async function nomeDe(u){if(nomes[u])return nomes[u];try{nomes[u]=(await db.ref('perfis/'+u+'/nome').once('value')).val()||'Aluno';}catch(e){nomes[u]='Aluno';}return nomes[u];}

  // Palavras novas vão para revisão
  window.addPalavra=function(){
    const l=$('novaLingua').value,p=$('novaPalavra').value.trim(),s=$('novoSig').value.trim();
    if(!p||!s)return alert('Escreve a palavra e o significado.');
    db.ref('pendentes').push({lingua:l,palavra:p.slice(0,40),sig:s.slice(0,80),por:nome,u:uid,t:TS()})
      .then(()=>{$('novaPalavra').value='';$('novoSig').value='';alert('Obrigado! A palavra vai ser revista antes de aparecer na Rede. 📖');})
      .catch(()=>alert('Não foi possível enviar a palavra.'));
  };

  // Bloquear pessoas
  window.bloquear=async function(u,n){
    if(!u||u===uid)return;
    if(!confirm('Bloquear '+n+'?\nNão vais ver as mensagens nem as publicações desta pessoa, e ela não te pode escrever em privado.'))return;
    try{
      await db.ref('bloqueios/'+uid+'/'+u).set(true);
      document.querySelectorAll('#poLista .item').forEach(e=>{if(e.dataset.u===u)e.remove();});
      alert('Pessoa bloqueada ✅ Para ver o resto das mensagens dela desaparecer, fecha e abre a app.');
    }catch(e){alert('Não foi possível bloquear.');}
  };
  const g=document.querySelector('#config .config-grid');
  if(g){const c=document.createElement('div');c.className='config-card';c.innerHTML='<h3>🚫 Pessoas bloqueadas</h3><p class="aviso">Não vês as mensagens nem as publicações delas, e elas não te escrevem em privado.</p><div id="cfBloqL"></div>';g.insertBefore(c,g.lastElementChild);}
  async function pintarBloq(){
    const L=$('cfBloqL');if(!L)return;L.innerHTML='';
    if(!bloq.size){L.innerHTML='<p class="aviso">Ninguém bloqueado.</p>';return;}
    for(const u of [...bloq]){
      const n=await nomeDe(u),d=document.createElement('div');d.className='item';d.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:8px';
      const a=document.createElement('span');a.textContent=n;const b=document.createElement('button');b.className='btn alt';b.textContent='Desbloquear';b.style.cssText='width:auto;padding:8px 12px;font-size:13px;margin:0';
      b.onclick=()=>db.ref('bloqueios/'+uid+'/'+u).remove();d.append(a,b);L.appendChild(d);
    }
  }

  // Painel do dono: aprovar palavras e apagar palavras da comunidade
  function montarMod(d){
    const h=document.createElement('div');
    h.innerHTML='<h3 class="sec">📖 Palavras por aprovar</h3><button class="btn alt" id="mdAtu">🔄 Atualizar</button><div id="mdPend"></div><h3 class="sec">🗑️ Palavras da comunidade (últimas)</h3><div id="mdCom"></div>';
    d.appendChild(h);
    const mini=b=>{b.style.cssText='width:auto;padding:8px 12px;font-size:13px;margin:6px 6px 0 0';b.className='btn alt';return b;};
    const pintar=async()=>{
      const P=$('mdPend'),C=$('mdCom');if(!P||!C)return;P.innerHTML='';C.innerHTML='';
      const s=await db.ref('pendentes').limitToLast(30).once('value');let n=0;
      s.forEach(c=>{
        n++;const v=c.val(),id=c.key,e=document.createElement('div');e.className='item';
        e.textContent=v.lingua+': '+v.palavra+' = '+v.sig+' (por '+v.por+')';
        const a=mini(document.createElement('button')),r=mini(document.createElement('button'));a.textContent='✅ Aprovar';r.textContent='❌ Rejeitar';
        a.onclick=async()=>{const k=db.ref('dicionario').push().key,u={};u['dicionario/'+k]={lingua:v.lingua,palavra:v.palavra,sig:v.sig,por:v.por};u['pendentes/'+id]=null;await db.ref().update(u);pintar();};
        r.onclick=async()=>{await db.ref('pendentes/'+id).remove();pintar();};
        e.append(document.createElement('br'),a,r);P.appendChild(e);
      });
      if(!n)P.innerHTML='<p class="aviso">Nada por aprovar ✅</p>';
      const t=await db.ref('dicionario').limitToLast(15).once('value'),arr=[];t.forEach(c=>{arr.push([c.key,c.val()]);});
      arr.reverse().forEach(([id,v])=>{
        const e=document.createElement('div');e.className='item';e.textContent=(v.lingua||'')+': '+v.palavra+' = '+v.sig+' (por '+(v.por||'?')+')';
        const x=mini(document.createElement('button'));x.textContent='🗑️ Apagar';x.onclick=async()=>{if(confirm('Apagar esta palavra?')){await db.ref('dicionario/'+id).remove();pintar();}};
        e.append(document.createElement('br'),x);C.appendChild(e);
      });
    };
    $('mdAtu').onclick=pintar;pintar();
  }
  function iniciar(){
    db.ref('admins/'+uid).once('value').then(s=>{admin=s.val()===true;}).catch(()=>{});
    db.ref('bloqueios/'+uid).on('value',s=>{bloq.clear();Object.keys(s.val()||{}).forEach(k=>bloq.add(k));pintarBloq();});
    setInterval(()=>{if(!admin||mod)return;const d=document.querySelector('#admin .dic');if(!d)return;mod=true;montarMod(d);},2000);
  }
  const _a=window.abrirApp;
  window.abrirApp=async function(...a){await _a.apply(this,a);if(ini||typeof db==='undefined'||!db||!uid)return;ini=true;iniciar();};
})();

/* ========== 22. REFINAMENTO: FOTO NO PERFIL, MODO CLARO COMPLETO, IA INTELIGENTE E VOZ ========== */
(function(){
  const $=id=>document.getElementById(id);
  const ler=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:v;}catch(e){return d;}};
  const gr=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
  const OK=/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/;
  // ---- Modo claro em toda a app
  const css=document.createElement('style');
  css.textContent='.painel{position:relative}#meuAvatar{object-fit:cover;cursor:pointer}'+
  'body.claro header{background:linear-gradient(135deg,#ffffff,#eef2f7)!important}body.claro header small{color:#0a8f4d}'+
  'body.claro .tabs,body.claro .input-area,body.claro #navInf{border-color:#d5dce6!important}body.claro .tab{color:#5b6b7b}body.claro .tab.active{color:#0a8f4d}'+
  'body.claro .barra-topo{background:#eef2f7}body.claro #navInf button{color:#6b7a8a}body.claro #navInf button.on{color:var(--dourado)}'+
  'body.claro .bubble{border-color:#d5dce6;box-shadow:0 2px 6px #0001}body.claro .config-card,body.claro .item,body.claro .rank{box-shadow:0 2px 10px #0001}'+
  'body.claro .msgs{background-image:radial-gradient(#0000000d 1px,transparent 1px)}body.claro .prov{color:#445}body.claro ::-webkit-scrollbar-thumb{background:#0003}'+
  '.hdBtn{margin-left:auto;position:relative;width:40px;height:40px;border-radius:50%;border:2px solid var(--dourado);background:var(--card);cursor:pointer;font-size:18px;flex-shrink:0}'+
  '.hdBtn .nb2{position:absolute;top:-4px;right:-4px;background:#ff4757;color:#fff;border-radius:10px;font-size:10px;padding:0 5px;font-weight:700}';
  document.head.appendChild(css);
  const _m=window.mudarTema;
  window.mudarTema=function(n){_m(n);document.querySelectorAll('meta[name=theme-color]').forEach(x=>{x.content=n?'#0a0f1a':'#ffffff';});};
  const _ms=window.mostrarTelaInicial;
  window.mostrarTelaInicial=function(){_ms();const f=ler('fotoLocal','');if(f&&OK.test(f)&&$('cAvatar'))$('cAvatar').src=f;};

  // ---- utilitários
  const semana=()=>{const d=new Date(),t=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()));t.setUTCDate(t.getUTCDate()+4-(t.getUTCDay()||7));const a=new Date(Date.UTC(t.getUTCFullYear(),0,1));return t.getUTCFullYear()+'-W'+String(Math.ceil(((t-a)/864e5+1)/7)).padStart(2,'0');};
  const hmin=m=>m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min';
  const nivel=p=>p>=700?'Mestre do Kongo 👑':p>=300?'Contador de Histórias 📖':p>=100?'Caminhante 🥁':'Aprendiz 🌱';
  function tela(html){
    const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;background:#000d;z-index:160;overflow:auto;display:flex;align-items:flex-start;justify-content:center;padding:20px 12px';
    const c=document.createElement('div');c.style.cssText='width:100%;max-width:560px;background:var(--bg2);border-radius:18px;padding:18px;position:relative';
    c.innerHTML='<button class="icon-btn" style="position:absolute;top:10px;right:10px;width:34px;height:34px">✕</button>'+html;
    c.firstChild.onclick=()=>{try{speechSynthesis.cancel();}catch(e){}w.remove();};w.onclick=e=>{if(e.target===w)c.firstChild.onclick();};w.appendChild(c);document.body.appendChild(w);return c;
  }
  function resultado(titulo,ped){
    const c=tela('<h3 style="color:var(--dourado);margin-bottom:8px"></h3><div class="rs" style="white-space:pre-wrap;font-size:15px;line-height:1.5">🤖 A pensar…</div><button class="btn alt" style="display:none">🔊 Ouvir</button><p class="aviso">A IA pode errar. Confirma com os teus livros e com quem fala a língua.</p>');
    c.querySelector('h3').textContent=titulo;const rs=c.querySelector('.rs'),b=c.querySelector('.btn');
    window.chamarGroq([{role:'user',content:ped.slice(0,1450)}]).then(d=>{
      rs.textContent=String(d.choices[0].message.content||'').trim();b.style.display='block';
      b.onclick=()=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(rs.textContent.slice(0,1500));u.lang='pt-PT';speechSynthesis.speak(u);}catch(e){}};
    }).catch(e=>{rs.textContent='A IA não conseguiu agora. '+(e&&e.message?e.message:'');});
  }
  window.__traduzir=t=>resultado('🌍 Traduzir / explicar','Se o texto estiver noutra língua (incluindo Kikongo), traduz para português de Angola e avisa se tiveres dúvida. Se já estiver em português, explica o sentido em palavras simples e dá também uma tradução para inglês. Texto: '+String(t).slice(0,900));
  function resumir(cid){
    const ms=[...document.querySelectorAll('#'+cid+' .msg')].slice(-30).map(e=>{const b=e.querySelector('.bubble');if(!b)return '';return (e.classList.contains('mine')?'Eu: ':'')+b.innerText.replace(/\s+/g,' ').trim();}).filter(Boolean);
    if(ms.length<3)return alert('Ainda há poucas mensagens para resumir.');
    resultado('✨ Resumo da conversa','Resume em até 5 tópicos curtos, em português, o que foi falado nesta conversa de estudantes, destacando decisões e perguntas ainda sem resposta:\n'+ms.join('\n').slice(-1250));
  }
  [['chat','msgs'],['curso','msgsCurso']].forEach(([p,c])=>{
    const el=$(p);if(!el)return;const b=document.createElement('button');b.type='button';b.textContent='✨';b.title='Resumir a conversa (IA)';
    b.style.cssText='position:absolute;top:6px;right:8px;z-index:5;width:34px;height:34px;border-radius:50%;border:2px solid var(--dourado);background:var(--card);cursor:pointer;font-size:16px';
    b.onclick=()=>resumir(c);el.appendChild(b);
  });

  // ---- Ditado por voz
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(SR)['texto','textoCurso','textoIA'].forEach(id=>{
    const inp=$(id);if(!inp)return;let r=null;
    const b=document.createElement('button');b.className='icon-btn';b.textContent='🎤';b.title='Ditar';
    b.onclick=()=>{
      if(r){r.stop();return;}
      r=new SR();r.lang='pt-PT';r.interimResults=false;
      r.onresult=e=>{inp.value=(inp.value+' '+e.results[0][0].transcript).trim();inp.dispatchEvent(new Event('input'));};
      r.onend=()=>{r=null;b.style.background='';};r.onerror=()=>{};
      b.style.background='var(--dourado)';try{r.start();}catch(e){r=null;b.style.background='';}
    };
    inp.parentElement.insertBefore(b,inp);
  });

  // ---- Comandos por texto ou voz no assistente 🤖 ("abre o dicionário")
  const NAV=[['dicion','Dicionário'],['desafio','Desafio'],['áfric|afric','África'],['mural|início|inicio','Mural'],['geral','Geral'],['curso','Curso'],['privad','Privado'],['grupo','Grupos'],['dúvida|duvida','Dúvidas'],['sala|cronómetro|cronometro','Salas'],['quiz','Quiz'],['config|definiç','Config'],['admin','Admin'],['aviso|notifica','Avisos'],['estado','Estados']];
  window.__cmd=t=>{
    const m=String(t||'').trim().toLowerCase().match(/^(abre|abrir|vai para|ir para|mostra|mostrar)\s+(?:o |a |os |as )?(.+)$/);if(!m)return false;
    const al=NAV.find(([r])=>new RegExp(r).test(m[2]));if(!al)return false;
    const tab=[...document.querySelectorAll('#tabsApp .tab')].find(x=>x.textContent.includes(al[1]));if(!tab)return false;
    tab.click();return true;
  };
  // ---- Sugestões do assistente conforme o ecrã
  const SUG={Dúvidas:[['💡 Como perguntar bem?','Dá-me 3 dicas para fazer uma boa pergunta de estudo.']],Dicionário:[['🗣️ Ensina-me 5 palavras','Ensina-me 5 palavras simples em Kikongo.']],Desafio:[['🎯 Como subir no ranking?','Como posso ganhar mais pontos no Desafio?']],Salas:[['⏱️ Plano de estudo','Cria-me um plano de estudo de 2 horas com pausas.']],Quiz:[['📝 Dicas de estudo','Dá-me 3 técnicas para estudar melhor para um teste.']],Mural:[['✍️ Ideias de publicação','Dá-me 3 ideias de publicações úteis para os colegas.']]};
  function sugestoes(rot){
    const box=$('ajChips');if(!box)return;const k=Object.keys(SUG).find(x=>rot.includes(x));
    box.querySelectorAll('.ctx').forEach(e=>e.remove());if(!k)return;
    SUG[k].forEach(([t,q])=>{const b=document.createElement('button');b.className='ctx';b.textContent=t;b.style.cssText='white-space:nowrap;padding:8px 12px;border-radius:18px;border:1px solid var(--verde);background:var(--card);color:var(--text);font-size:13px;cursor:pointer';b.onclick=()=>{if(window.__ajAbrir)window.__ajAbrir();if(window.__ajPerguntar)window.__ajPerguntar(q);};box.insertBefore(b,box.firstChild);});
  }

  // ---- Foto no cabeçalho, cartão do perfil e painel de progresso
  let ini=false,card=null;
  const av=(f,n,sz)=>{const d=document.createElement('div');d.style.cssText='width:'+sz+'px;height:'+sz+'px;border-radius:50%;overflow:hidden;background:linear-gradient(135deg,#ffb800,#e63946);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:'+Math.round(sz/2.4)+'px;color:#0a0f1a;margin:0 auto 8px;box-shadow:0 0 0 3px var(--dourado)';if(f&&OK.test(f)){const i=document.createElement('img');i.src=f;i.style.cssText='width:100%;height:100%;object-fit:cover';d.appendChild(i);}else d.textContent=String(n||'?').trim().slice(0,2).toUpperCase();return d;};
  const barra=(l,v,p)=>'<div style="font-size:13px;margin-top:8px;display:flex;justify-content:space-between"><span>'+l+'</span><b>'+v+'</b></div><div style="height:8px;background:var(--bg);border-radius:6px;overflow:hidden"><div style="height:100%;width:'+p+'%;background:linear-gradient(90deg,var(--verde),var(--dourado))"></div></div>';
  async function progresso(){
    if(!card)return;
    try{
      const [t,r,k]=await Promise.all([db.ref('tempo/'+semana()+'/'+uid+'/m').once('value'),db.ref('reput/'+uid).once('value'),db.ref('ranking/'+uid+'/pontos').once('value')]);
      const m=t.val()||0,p=k.val()||0;
      card.innerHTML='<h3>📊 O teu progresso</h3>'+barra('⏱️ Estudo esta semana (meta 5 h)',hmin(m),Math.min(100,Math.round(m/3)))+barra('🏆 Pontos do Desafio · '+nivel(p),String(p),Math.min(100,Math.round(p/7)))+'<div style="font-size:14px;margin-top:10px">🏅 Melhores respostas dadas: <b>'+r.numChildren()+'</b></div>';
    }catch(e){}
  }
  function iniciar(){
    const iu=document.querySelector('.info-user');
    if(iu){card=document.createElement('div');card.className='config-card';card.style.margin='0 20px 15px';iu.insertAdjacentElement('afterend',card);}
    db.ref('perfis/'+uid).on('value',s=>{
      const p=s.val()||{},f=p.foto&&OK.test(p.foto)?p.foto:'';
      if(f){$('meuAvatar').src=f;gr('fotoLocal',f);}
      if(iu){const o=iu.querySelector('.avTop');if(o)o.remove();const w=document.createElement('div');w.className='avTop';w.style.cursor='pointer';w.appendChild(av(f,nome,84));w.onclick=()=>window.verPerfil&&window.verPerfil(uid,nome);iu.insertBefore(w,iu.firstChild);}
    });
    $('meuAvatar').onclick=()=>window.verPerfil&&window.verPerfil(uid,nome);
    // sino de avisos no cabeçalho
    const h=$('headerApp');
    if(h&&!$('hdSino')){const b=document.createElement('button');b.id='hdSino';b.className='hdBtn';b.type='button';b.textContent='🔔';b.title='Avisos';
      b.onclick=()=>{const t=[...document.querySelectorAll('#tabsApp .tab')].find(x=>x.textContent.includes('Avisos'));if(t)t.click();};h.appendChild(b);}
    setInterval(()=>{
      const t=[...document.querySelectorAll('#tabsApp .tab')].find(x=>x.textContent.includes('Avisos')),s=t&&t.querySelector('.bd3'),n=s?(parseInt(s.textContent)||0):0,b=$('hdSino');
      if(b){let nb=b.querySelector('.nb2');if(!n){if(nb)nb.remove();}else{if(!nb){nb=document.createElement('span');nb.className='nb2';b.appendChild(nb);}nb.textContent=n>99?'99+':n;}}
      const f=document.querySelector('#mural [data-f]');
      if(f&&!$('chEst')){const e=document.createElement('button');e.id='chEst';e.className='btn alt';e.style.margin='0';e.textContent='🌟 Estados';e.onclick=()=>{const x=[...document.querySelectorAll('#tabsApp .tab')].find(y=>y.textContent.includes('Estados'));if(x)x.click();};f.parentElement.appendChild(e);}
    },1500);
    progresso();
  }
  const _t=window.trocarTab;
  window.trocarTab=function(tab,el){_t(tab,el);if(tab==='config')progresso();sugestoes(el?el.textContent:'');};
  const _a=window.abrirApp;
  window.abrirApp=async function(...a){await _a.apply(this,a);if(ini||typeof db==='undefined'||!db||!uid)return;ini=true;iniciar();};
})();
