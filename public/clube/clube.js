/* =========================================================
   CLUBE DA ONÇA — núcleo da Müller Burger
   Mesa (QR), noite, modo Valendo/Diversão, notas 0–1000,
   placar da mesa e da casa, Brasas, níveis, missões e álbum.
   Todos os jogos falam com este arquivo.
   ========================================================= */
(function(){
'use strict';

const CFG = {
  loja: 'Müller Burger',
  pedidoURL: 'https://mullerburger.menudino.com',
  insta: '@mullerburger.jgva',
  endereco: 'Rua Armando Ribas, 376 · Jaguariaíva',
  horario: 'Quinta a domingo · 18h às 23h',
  whats: '(43) 99923-3562',
  totalMesas: 20,
  sessaoHoras: 3,            // quanto tempo o QR da mesa "vale" depois de escaneado
  turmaInativaMin: 40,       // mesa parada esse tempo = a próxima pessoa que escanear começa um grupo novo
  // Em produção, ligue para só valer no horário da casa (qui–dom, 17h–24h).
  exigirHorario: false,
  horarioValendo: { dias:[4,5,6,0], inicio:17, fim:24 },
  // Placar entre celulares: preencha com um projeto Supabase (ver supabase.sql).
  // Vazio = modo teste: o placar junta as abas deste navegador.
  backend: { url: '', anonKey: '' },
  recompensasAtivas: false,
  recompensas: [
    {id:'molho', nome:'Molho da casa extra', custo:300},
    {id:'smile', nome:'Batata smile', custo:900},
    {id:'churros', nome:'Churros espanhol', custo:1600},
    {id:'cheese', nome:'Müller Cheeseburger', custo:2800},
  ],
};

/* nota(score) converte cada jogo para 0–1000; ranking=false fica fora do placar */
const curva = k => s => Math.round(1000*(1-Math.exp(-Math.max(0,s)/k)));
const JOGOS = {
  torre:      {nome:'Torre da Onça Brava', curto:'Torre',   tipo:'Precisão',  url:'jogos/torre.html',      desc:'Empilhe os burgers do cardápio sem deixar cair.', fator:1/20, ranking:true, nota:curva(2200)},
  chapa:      {nome:'Chapa da Parrilla',   curto:'Chapa',   tipo:'Agilidade', url:'jogos/chapa.html',      desc:'Vire e sirva cada burger no ponto certo.',       fator:1/10, ranking:true, nota:curva(1100)},
  motoboy:    {nome:'Motoboy Müller',      curto:'Motoboy', tipo:'Corrida',   url:'jogos/motoboy.html',    desc:'Entregue pelas ruas de Jaguariaíva desviando de tudo.', fator:1/8, ranking:true, nota:curva(1800)},
  palavra:    {nome:'Palavra do Dia',      curto:'Palavra', tipo:'Desafio do dia', url:'jogos/palavra.html', desc:'Uma palavra por dia, a mesma pra casa toda.',  fator:1, ranking:true, nota:s=>s},
  raspadinha: {nome:'Raspadinha da Onça',  curto:'Raspadinha', tipo:'Coleção', url:'jogos/raspadinha.html', desc:'Uma por noite. Complete o álbum de figurinhas.', fator:1, ranking:false},
};
const JOGOS_RANK = Object.keys(JOGOS).filter(k=>JOGOS[k].ranking);

const NIVEIS = [
  {nome:'Filhote', min:0},
  {nome:'Onça do Cerrado', min:400},
  {nome:'Onça do Cânion', min:1200},
  {nome:'Onça Tropeira', min:3000},
  {nome:'Onça Brava', min:6000},
];

const FIGURINHAS = [
  {id:'bacon',    nome:'Müller Bacon',          tipo:'burger', raridade:1, cor:'#b84a2c'},
  {id:'salada',   nome:'Müller Salada',         tipo:'burger', raridade:1, cor:'#5c9a38'},
  {id:'cheddar',  nome:'Müller Cheddar',        tipo:'burger', raridade:1, cor:'#f08a1c'},
  {id:'baconjam', nome:'Bacon Jam',             tipo:'burger', raridade:2, cor:'#5c2612'},
  {id:'catupiry', nome:'Müller Catupiry',       tipo:'burger', raridade:2, cor:'#e8b04a'},
  {id:'triplo',   nome:'Triplo Cheese',         tipo:'burger', raridade:3, cor:'#f6c544'},
  {id:'goiaba',   nome:'Ketchup de goiaba',     tipo:'molho',  raridade:2, cor:'#c4314a'},
  {id:'fachada',  nome:'Fachada Müller',        tipo:'lugar',  raridade:1, cor:'#2f5a3a'},
  {id:'cerrado',  nome:'Parque do Cerrado',     tipo:'lugar',  raridade:1, cor:'#e7874a'},
  {id:'canion',   nome:'Cânion do Jaguariaíva', tipo:'lugar',  raridade:2, cor:'#b9653a'},
  {id:'tropeiros',nome:'Rota dos Tropeiros',    tipo:'lugar',  raridade:2, cor:'#a33f3c'},
  {id:'onca',     nome:'A Onça Brava',          tipo:'lenda',  raridade:3, cor:'#eaa63e'},
];

const MISSOES = [
  {id:'palavra',  txt:'Resolva a Palavra do Dia',           meta:1,  f:(g,m)=>g==='palavra'&&m.win?1:0},
  {id:'perfeitos',txt:'Faça 6 perfeitos na Torre',          meta:6,  f:(g,m)=>g==='torre'?(m.perfects||0):0},
  {id:'ponto',    txt:'Sirva 10 burgers no ponto na Chapa', meta:10, f:(g,m)=>g==='chapa'?(m.noPonto||0):0},
  {id:'entregas', txt:'Entregue 15 lanches no Motoboy',     meta:15, f:(g,m)=>g==='motoboy'?(m.entregas||0):0},
  {id:'raspar',   txt:'Raspe a figurinha da noite',         meta:1,  f:(g)=>g==='raspadinha'?1:0},
  {id:'variar',   txt:'Jogue 3 jogos diferentes',           meta:3,  f:()=>0, especial:'variar'},
  {id:'chapa800', txt:'Faça 800 pontos na Chapa',           meta:1,  f:(g,m,s)=>g==='chapa'&&s>=800?1:0},
];
const BONUS_MISSAO = 60;
const JOGADAS_PREMIADAS = 5;

/* ---------- datas ---------- */
function dia(d=new Date()){
  try{ return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(d); }
  catch(e){ return d.toISOString().slice(0,10); }
}
function diaNum(k=dia()){ return Math.floor(Date.parse(k+'T12:00:00Z')/864e5); }
/* a "noite" vai das 6h de um dia até as 6h do outro: quem joga 0h30 ainda está na noite anterior */
function noite(d=new Date()){ return dia(new Date(d.getTime()-6*3600e3)); }
function horaSP(){ try{ const s=new Date().toLocaleString('en-US',{timeZone:'America/Sao_Paulo',hour12:false,weekday:'short',hour:'numeric'}); const [wd,h]=s.split(' '); return {dow:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(wd.replace(',','')), h:parseInt(h,10)%24}; }catch(e){ const d=new Date(); return {dow:d.getDay(),h:d.getHours()}; } }
function hash(s){ let h=2166136261; for(const ch of s){ h^=ch.charCodeAt(0); h=Math.imul(h,16777619); } return h>>>0; }
const uid=()=>Math.random().toString(36).slice(2,10);

/* ---------- armazenamento ---------- */
const ler=(k,d)=>{ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } };
const gravarK=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
const KEY='clube_onca_v2';
function novoPerfil(){ return {id:uid(), nome:'', brasas:0, total:0, noites:[], jogos:{}, missoes:{noite:'',prog:{},feitas:[],jogados:[]}, album:{}, rasp:{noite:'',extraNoite:'',extraUsada:''}, resgates:[]}; }
let P = Object.assign(novoPerfil(), ler(KEY,{})||{});
const gravar=()=>{ gravarK(KEY,P); if(P.socio) agendarSync(); };

/* ---------- canal entre abas (modo teste e telão) ---------- */
let canal=null; try{ canal=new BroadcastChannel('clube_onca'); }catch(e){}
const ouvintes=[];
function avisar(){ try{ canal&&canal.postMessage({t:'placar'}); }catch(e){} ouvintes.forEach(f=>f()); }
if(canal) canal.onmessage=()=>ouvintes.forEach(f=>f());
window.addEventListener('storage',e=>{ if(['clube_placar','clube_mesa','clube_turmas'].includes(e.key)) ouvintes.forEach(f=>f()); });

/* =========================================================
   TURMAS — cada grupo que ocupa uma mesa numa noite
   Uma turma acaba quando: o caixa fecha a mesa, ou a mesa fica
   CFG.turmaInativaMin sem nenhuma jogada/entrada.
   Registro: {noite, mesas:{ "7":[{id, inicio, ativo, fechada, nomes:[]}] }}
   Sem servidor, o registro vive neste navegador (abas compartilham).
   ========================================================= */
const TURMA_MS = ()=> (CFG.turmaInativaMin||40)*60e3;
const turmas = {
  ler(){ const t=ler('clube_turmas',null); return (t && t.noite===noite()) ? t : {noite:noite(), mesas:{}}; },
  gravar(t){ gravarK('clube_turmas',t); avisar(); },
  lista(mesa){ return (this.ler().mesas[mesa]||[]); },
  viva(t){ return t && !t.fechada && (Date.now()-t.ativo) < TURMA_MS(); },
  ativa(mesa){ const l=this.lista(mesa); const t=l[l.length-1]; return this.viva(t) ? t : null; },
  busca(mesa,id){ return this.lista(mesa).find(t=>t.id===id)||null; },
  criar(mesa){ const r=this.ler(); const l=r.mesas[mesa]||(r.mesas[mesa]=[]);
    l.forEach(t=>{ if(!t.fechada) t.fechada=true; });            // turma anterior acaba quando nasce outra
    const t={id:uid(), inicio:Date.now(), ativo:Date.now(), fechada:false, nomes:[]}; l.push(t); this.gravar(r); return t; },
  tocar(mesa,id,nome){ const r=this.ler(); const t=(r.mesas[mesa]||[]).find(x=>x.id===id); if(!t) return;
    t.ativo=Date.now(); if(nome && !t.nomes.some(n=>n.toLowerCase()===nome.toLowerCase())) t.nomes.push(nome); this.gravar(r); },
  fechar(mesa){ const r=this.ler(); (r.mesas[mesa]||[]).forEach(t=>t.fechada=true); this.gravar(r); },
  ativas(){ const r=this.ler(); return Object.entries(r.mesas).map(([m,l])=>({mesa:+m, turma:l[l.length-1]})).filter(x=>this.viva(x.turma)).sort((a,b)=>a.mesa-b.mesa); },
};
const hhmmSP = ts => { try{ return new Date(ts).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:'America/Sao_Paulo'}); }catch(e){ return ''; } };

/* =========================================================
   MESA (sessão deste aparelho)
   sessão: {mesa, turma, turmaInicio, noite, inicio, jogadores:[{id,nome}], atual}
   ========================================================= */
/* a mesa fica na aba (sessionStorage) e tem cópia no aparelho (localStorage):
   no celular dá na mesma; no computador, cada aba pode ser uma mesa diferente (bom pra testar) */
function lerMesa(){ try{ const s=sessionStorage.getItem('clube_mesa'); if(s) return JSON.parse(s); }catch(e){} return ler('clube_mesa',null); }
function gravarMesa(m){ try{ sessionStorage.setItem('clube_mesa',JSON.stringify(m)); }catch(e){} gravarK('clube_mesa',m); }
function dentroHorario(){ if(!CFG.exigirHorario) return true; const {dow,h}=horaSP(), hv=CFG.horarioValendo; return hv.dias.includes(dow) && h>=hv.inicio && h<hv.fim; }
/* motivo de a sessão não valer mais (ou null se vale) */
function statusSessao(){
  const m=lerMesa(); if(!m) return {ok:false, motivo:'sem'};
  if(m.noite!==noite() || (Date.now()-m.inicio) >= CFG.sessaoHoras*3600e3) return {ok:false, motivo:'expirou', m};
  if(!dentroHorario()) return {ok:false, motivo:'horario', m};
  const t=turmas.busca(m.mesa, m.turma);
  if(!t || !turmas.viva(t)) return {ok:false, motivo:'turma', m};
  return {ok:true, m};
}
function mesaAtiva(){ const s=statusSessao(); return s.ok ? s.m : null; }
/* Entrar numa mesa. Retorna {m} quando entrou, ou {escolher:{mesa,turma}} quando já há uma turma
   jogando ali e a pessoa precisa dizer se é dela ou se é um grupo novo. */
function entrarMesa(num, nome, opc={}){
  num=parseInt(num,10); if(!(num>=1 && num<=999)) return null;
  const atual=lerMesa(), st=statusSessao();
  // já estou numa turma viva desta mesa: só adiciono o nome
  if(st.ok && atual.mesa===num){ if(nome) adicionarJogadorEm(atual,nome); gravarMesa(atual); turmas.tocar(num,atual.turma,nome); avisar(); return {m:atual}; }
  let t;
  if(opc.turma) t=turmas.busca(num,opc.turma);
  else if(opc.nova) t=turmas.criar(num);
  else { const viva=turmas.ativa(num); if(viva) return {escolher:{mesa:num, turma:viva}}; t=turmas.criar(num); }
  if(!t || !turmas.viva(t)) t=turmas.criar(num);
  const m={mesa:num, turma:t.id, turmaInicio:t.inicio, noite:noite(), inicio:Date.now(), jogadores:[], atual:null};
  if(nome) adicionarJogadorEm(m, nome); else if(P.nome) adicionarJogadorEm(m, P.nome);
  gravarMesa(m);
  turmas.tocar(num, t.id, m.jogadores.length ? m.jogadores[0].nome : '');
  if(!P.noites.includes(m.noite)){ P.noites.push(m.noite); gravar(); }
  avisar(); return {m};
}
function adicionarJogadorEm(m, nome){
  nome=String(nome||'').trim().slice(0,16); if(!nome) return null;
  let j=m.jogadores.find(x=>x.nome.toLowerCase()===nome.toLowerCase());
  if(!j){ j={id:uid(), nome}; m.jogadores.push(j); }
  m.atual=j.id; if(m.jogadores.length===1){ P.nome=nome; gravar(); }
  return j;
}
function adicionarJogador(nome){ const m=mesaAtiva(); if(!m) return null; const j=adicionarJogadorEm(m,nome); gravarMesa(m); turmas.tocar(m.mesa,m.turma,j&&j.nome); avisar(); return j; }
function trocarJogador(id){ const m=lerMesa(); if(!m) return; if(m.jogadores.some(j=>j.id===id)){ m.atual=id; gravarMesa(m); avisar(); } }
function sairMesa(){ try{ localStorage.removeItem('clube_mesa'); sessionStorage.removeItem('clube_mesa'); }catch(e){} avisar(); }
function jogadorAtual(){ const m=mesaAtiva(); return m ? m.jogadores.find(j=>j.id===m.atual)||null : null; }
function fimSessao(){ const m=mesaAtiva(); return m ? new Date(m.inicio+CFG.sessaoHoras*3600e3) : null; }
/* ler ?mesa=7 do link do QR: entra direto, ou deixa a escolha pendente pro hub perguntar */
(function(){ try{ const q=new URLSearchParams(location.search); const n=q.get('mesa'); if(!n) return;
  const r=entrarMesa(n);
  if(r && r.escolher) sessionStorage.setItem('clube_escolher', JSON.stringify(r.escolher));
  else sessionStorage.removeItem('clube_escolher');
  history.replaceState && history.replaceState(null,'',location.pathname+location.hash);
}catch(e){} })();
function escolhaPendente(){ try{ const e=JSON.parse(sessionStorage.getItem('clube_escolher')||'null'); if(!e) return null; const t=turmas.busca(e.mesa,e.turma.id); return (t&&turmas.viva(t)) ? {mesa:e.mesa, turma:t} : null; }catch(e){ return null; } }
function resolverEscolha(tipo, nome){ const e=escolhaPendente(); try{ sessionStorage.removeItem('clube_escolher'); }catch(x){} const num=e?e.mesa:null; if(!num) return null;
  return entrarMesa(num, nome, tipo==='minha' ? {turma:e.turma.id} : {nova:true}); }

/* modo da partida: valendo (entra no placar) ou diversão */
let modoPartida = null;
function modo(){ if(!mesaAtiva()||!jogadorAtual()) return 'diversao'; return modoPartida || ler('clube_modo','valendo'); }
function setModo(m){ modoPartida=m; gravarK('clube_modo',m); }

/* =========================================================
   PLACAR — cada linha é um jogador de uma turma de uma mesa
   ========================================================= */
const local = {
  ativo:false,
  _ler(){ const p=ler('clube_placar',null); return (p && p.noite===noite()) ? p : {noite:noite(), linhas:{}}; },
  async registrar(l){ const p=this._ler(); const r=p.linhas[l.jogador]||(p.linhas[l.jogador]={nome:l.nome,mesa:l.mesa,turma:l.turma,turmaInicio:l.turmaInicio,notas:{}});
    Object.assign(r,{nome:l.nome,mesa:l.mesa,turma:l.turma,turmaInicio:l.turmaInicio}); r.notas[l.jogo]=Math.max(r.notas[l.jogo]||0,l.nota); gravarK('clube_placar',p); avisar(); },
  async placar(){ const p=this._ler(); return Object.entries(p.linhas).map(([id,r])=>({jogador:id,...r})); },
};
const supa = {
  ativo:true,
  h(){ return {'apikey':CFG.backend.anonKey,'Authorization':'Bearer '+CFG.backend.anonKey,'Content-Type':'application/json'}; },
  async registrar(l){ await fetch(CFG.backend.url+'/rest/v1/placar',{method:'POST',headers:{...this.h(),'Prefer':'return=minimal'},body:JSON.stringify({noite:noite(),mesa:l.mesa,turma:l.turma,turma_inicio:new Date(l.turmaInicio).toISOString(),jogador:l.jogador,nome:l.nome,jogo:l.jogo,nota:l.nota})}); avisar(); },
  async placar(){
    const r=await fetch(`${CFG.backend.url}/rest/v1/placar_notas?noite=eq.${noite()}`,{headers:this.h()});
    const a=await r.json(), por={};
    a.forEach(x=>{ const p=por[x.jogador]||(por[x.jogador]={jogador:x.jogador,nome:x.nome,mesa:x.mesa,turma:x.turma,turmaInicio:Date.parse(x.turma_inicio),notas:{}}); p.notas[x.jogo]=x.nota; });
    return Object.values(por);
  },
};
const API = (CFG.backend.url && CFG.backend.anonKey) ? supa : local;
let SOCIO = null; // definido abaixo, depois do módulo de sócio

/* jogadores (total = soma da melhor nota de cada jogo) e turmas de mesa (média dos jogadores) */
async function placar(){
  let linhas=[]; try{ linhas=await API.placar(); }catch(e){ linhas=[]; }
  const jogadores=linhas.map(l=>({...l, total:JOGOS_RANK.reduce((s,j)=>s+(l.notas[j]||0),0), jogos:JOGOS_RANK.filter(j=>l.notas[j]).length}))
    .filter(j=>j.total>0).sort((a,b)=>b.total-a.total);
  const pm={}; jogadores.forEach(j=>{ const k=j.mesa+'|'+(j.turma||''); (pm[k]||(pm[k]=[])).push(j); });
  const mesas=Object.values(pm).map(js=>{ const a=js[0], t=turmas.busca(a.mesa,a.turma);
    return {mesa:a.mesa, turma:a.turma, hora:hhmmSP(a.turmaInicio), ativa: t ? turmas.viva(t) : false,
      media:Math.round(js.reduce((s,j)=>s+j.total,0)/js.length), jogadores:js.length, craque:js[0]}; }).sort((a,b)=>b.media-a.media);
  const destaques={}; JOGOS_RANK.forEach(g=>{ const best=jogadores.filter(j=>j.notas[g]).sort((a,b)=>b.notas[g]-a.notas[g])[0]; if(best) destaques[g]={nome:best.nome,mesa:best.mesa,hora:hhmmSP(best.turmaInicio),nota:best.notas[g]}; });
  return {jogadores, mesas, destaques};
}

/* ---------- níveis e missões ---------- */
function nivelDe(total){ let n=0; NIVEIS.forEach((v,i)=>{ if(total>=v.min) n=i; }); return n; }
function nivelInfo(){ const i=nivelDe(P.total), cur=NIVEIS[i], prox=NIVEIS[i+1];
  return {i, nome:cur.nome, prox: prox?prox.nome:null, falta: prox? prox.min-P.total : 0, pct: prox? (P.total-cur.min)/(prox.min-cur.min) : 1}; }
function missoesHoje(){
  const k=noite();
  if(P.missoes.noite!==k){ P.missoes={noite:k,prog:{},feitas:[],jogados:[]}; gravar(); }
  let s=hash('missoes'+k); const pool=MISSOES.slice(), out=[];
  while(out.length<3 && pool.length){ s=(Math.imul(s,1103515245)+12345)>>>0; out.push(pool.splice(s%pool.length,1)[0]); }
  return out.map(m=>({...m, prog:Math.min(m.meta, P.missoes.prog[m.id]||0), feita:P.missoes.feitas.includes(m.id)}));
}

/* =========================================================
   RECOMPENSA CENTRAL — todo jogo chama ao terminar
   ========================================================= */
function reward(jogo, pontos, meta={}){
  const k=noite(), info=JOGOS[jogo]; meta=meta||{};
  const antes=nivelDe(P.total);
  const j = P.jogos[jogo] || (P.jogos[jogo]={recorde:0,jogadas:0,hoje:0,noite:''});
  if(j.noite!==k){ j.noite=k; j.hoje=0; }
  j.jogadas++; j.hoje++;
  const novoRecorde = pontos>j.recorde; j.recorde=Math.max(j.recorde,pontos);
  const premiada = j.hoje<=JOGADAS_PREMIADAS;
  let ganhou = premiada ? Math.max(0, Math.round(meta.brasas!=null?meta.brasas:pontos*info.fator)) : 0;
  const extras=[];
  const ms=missoesHoje(); if(!P.missoes.jogados.includes(jogo)) P.missoes.jogados.push(jogo);
  ms.forEach(m=>{ if(m.feita) return;
    P.missoes.prog[m.id] = m.especial==='variar' ? P.missoes.jogados.length : (P.missoes.prog[m.id]||0)+m.f(jogo,meta,pontos);
    if(P.missoes.prog[m.id]>=m.meta){ P.missoes.feitas.push(m.id); ganhou+=BONUS_MISSAO; extras.push(`Missão cumprida: ${m.txt} (+${BONUS_MISSAO})`); }
  });
  if(P.missoes.feitas.length>=3 && P.rasp.extraNoite!==k){ P.rasp.extraNoite=k; extras.push('Missões completas: raspadinha extra liberada!'); }
  if(mesaAtiva() && !P.noites.includes(k)) P.noites.push(k);   // jogou na casa = conta a visita
  P.brasas+=ganhou; P.total+=ganhou; gravar();
  // placar
  let placarInfo=null;
  if(info.ranking){
    const jog=jogadorAtual(), m=mesaAtiva();
    const nota = Math.max(0,Math.min(1000, meta.nota!=null ? meta.nota : info.nota(pontos)));
    if(modo()==='valendo' && jog && m){
      placarInfo={valendo:true, nota, mesa:m.mesa, nome:jog.nome};
      API.registrar({mesa:m.mesa, turma:m.turma, turmaInicio:m.turmaInicio, jogador:jog.id, nome:jog.nome, jogo, nota}).catch(()=>{});
      turmas.tocar(m.mesa, m.turma, jog.nome);
    } else placarInfo={valendo:false, nota, temMesa:!!m};
  }
  const depois=nivelDe(P.total);
  const res={ganhou, premiada, novoRecorde, recorde:j.recorde, extras, total:P.brasas, subiu: depois>antes ? NIVEIS[depois].nome : null, placar:placarInfo};
  toastReward(res);
  return res;
}

/* ---------- álbum ---------- */
function sortearFigurinha(seed){
  const pesos=FIGURINHAS.map(f=>f.raridade===1?10:f.raridade===2?5:1.6), tot=pesos.reduce((a,b)=>a+b,0);
  let r=seed*tot; for(let i=0;i<FIGURINHAS.length;i++){ r-=pesos[i]; if(r<=0) return FIGURINHAS[i]; } return FIGURINHAS[0];
}
function raspadinhasDisponiveis(){ const k=noite(); return (P.rasp.noite!==k?1:0) + (P.rasp.extraNoite===k && P.rasp.extraUsada!==k ? 1:0); }
function usarRaspadinha(){
  const k=noite();
  if(P.rasp.noite!==k) P.rasp.noite=k;
  else if(P.rasp.extraNoite===k && P.rasp.extraUsada!==k) P.rasp.extraUsada=k;
  else return null;
  const f=sortearFigurinha(Math.random()), repetida=!!P.album[f.id];
  P.album[f.id]=(P.album[f.id]||0)+1; gravar();
  const brasas = repetida ? 25 : 40 + f.raridade*20;
  const res = reward('raspadinha', brasas, {brasas, fig:f.id});
  return {fig:f, repetida, brasas, res, completo: FIGURINHAS.every(x=>P.album[x.id])};
}

/* =========================================================
   SÓCIO — cartão de fidelidade com nome e WhatsApp
   O jogador se cadastra uma vez; o dono vê a lista em dono.html.
   P.socio = {nome, whats, codigo, segredo, aceite}
   Sem servidor: a lista do dono fica neste navegador ('clube_socios').
   Com servidor: vai para a tabela 'socios' (ver supabase.sql).
   ========================================================= */
const soDig = s => String(s||'').replace(/\D/g,'');
function whatsValido(w){ w=soDig(w); if(w.length===13 && w.startsWith('55')) w=w.slice(2); return (w.length===10||w.length===11) ? w : null; }
function fmtWhats(w){ w=soDig(w); return w.length===11 ? `(${w.slice(0,2)}) ${w.slice(2,7)}-${w.slice(7)}` : w.length===10 ? `(${w.slice(0,2)}) ${w.slice(2,6)}-${w.slice(6)}` : w; }
function novoCodigo(){ const a='ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let c=''; const r=new Uint32Array(6); try{ crypto.getRandomValues(r); }catch(e){ for(let i=0;i<6;i++) r[i]=Math.random()*1e9; } for(let i=0;i<6;i++) c+=a[r[i]%a.length]; return c.slice(0,3)+'-'+c.slice(3); }
function dadosSocio(){ return {brasas:P.brasas, total:P.total, noites:P.noites, album:P.album, resgates:P.resgates, jogos:Object.fromEntries(Object.entries(P.jogos).map(([k,v])=>[k,{recorde:v.recorde,jogadas:v.jogadas}]))}; }
function fichaSocio(){ const s=P.socio, n=nivelDe(P.total);
  return {id:P.id, codigo:s.codigo, nome:s.nome, whats:s.whats, aceite:s.aceite, nivel:NIVEIS[n].nome, brasas:P.brasas, total:P.total,
    noites:P.noites.length, ultima:P.noites[P.noites.length-1]||null, figurinhas:FIGURINHAS.filter(f=>P.album[f.id]).length,
    resgates:P.resgates, recordes:Object.fromEntries(Object.entries(P.jogos).map(([k,v])=>[k,v.recorde])), dados:dadosSocio(), atualizado:Date.now()}; }
const socioLocal = {
  ler(){ return ler('clube_socios',{}); },
  async salvar(){ const l=this.ler(); l[P.id]=fichaSocio(); gravarK('clube_socios',l); },
  async recuperar(whats,codigo){ const f=Object.values(this.ler()).find(x=>x.whats===whats && x.codigo===codigo); return f ? {achou:true, id:f.id, segredo:uid()+uid()+uid(), nome:f.nome, dados:f.dados||{brasas:f.brasas,total:f.total}} : {achou:false}; },
};
const socioSupa = {
  async rpc(fn,body){ const r=await fetch(`${CFG.backend.url}/rest/v1/rpc/${fn}`,{method:'POST',headers:supa.h(),body:JSON.stringify(body)}); if(!r.ok) throw new Error(await r.text()); return r.json().catch(()=>null); },
  async salvar(){ const s=P.socio; await this.rpc('salvar_socio',{p_id:P.id, p_segredo:s.segredo, p_codigo:s.codigo, p_nome:s.nome, p_whats:s.whats, p_dados:dadosSocio()}); },
  async recuperar(whats,codigo){ const r=await this.rpc('recuperar_socio',{p_whats:whats, p_codigo:codigo}); const x=Array.isArray(r)?r[0]:r; return x ? {achou:true, id:x.id, segredo:x.segredo, nome:x.nome, dados:x.dados} : {achou:false}; },
};
let syncT=null;
function agendarSync(){ clearTimeout(syncT); syncT=setTimeout(()=>{ SOCIO.salvar().catch(()=>{}); }, 800); }
function cadastrarSocio(nome, whats, aceite){
  nome=String(nome||'').trim().replace(/\s+/g,' ').slice(0,40); const w=whatsValido(whats);
  if(nome.length<2) return {erro:'Digite seu nome.'};
  if(!w) return {erro:'WhatsApp inválido. Use DDD + número, ex.: 43 99923-3562.'};
  if(!aceite) return {erro:'Marque a autorização para guardar seus dados.'};
  P.socio={nome, whats:w, codigo:(P.socio&&P.socio.codigo)||novoCodigo(), segredo:(P.socio&&P.socio.segredo)||(uid()+uid()+uid()), aceite:Date.now()};
  if(!P.nome) P.nome=nome.split(' ')[0].slice(0,16);
  gravar(); return {ok:true, socio:P.socio};
}
async function recuperarSocio(whats, codigo){
  const w=whatsValido(whats); codigo=String(codigo||'').toUpperCase().replace(/[^A-Z0-9]/g,''); if(codigo.length===6) codigo=codigo.slice(0,3)+'-'+codigo.slice(3);
  if(!w || codigo.length!==7) return {erro:'Confira o WhatsApp e o código do cartão (ex.: ONC-4F7).'};
  let r; try{ r=await SOCIO.recuperar(w,codigo); }catch(e){ return {erro:'Sem conexão agora. Tente de novo em instantes.'}; }
  if(!r.achou) return {erro:'Não achamos esse cartão. Confira o código ou peça ajuda no caixa.'};
  const d=r.dados||{}, hoje=P.noites.slice(); P.id=r.id; P.socio={nome:r.nome, whats:w, codigo, segredo:r.segredo, aceite:Date.now()};
  Object.assign(P,{brasas:d.brasas||0, total:d.total||0, noites:[...new Set([...(d.noites||[]),...hoje])].sort(), album:d.album||{}, resgates:d.resgates||[]});
  if(!P.nome) P.nome=P.socio.nome.split(' ')[0].slice(0,16);
  gravar(); return {ok:true, socio:P.socio};
}
SOCIO = API.ativo ? socioSupa : socioLocal;
function sairCartao(){ P=novoPerfil(); gravar(); }

/* ---------- UI compartilhada ---------- */
function toastBox(){ let b=document.querySelector('.clube-toast'); if(!b){ b=document.createElement('div'); b.className='clube-toast'; document.body.appendChild(b); } return b; }
function toast(msg,cls=''){ const b=toastBox(), d=document.createElement('div'); if(cls) d.className=cls; d.innerHTML=msg; b.appendChild(d); setTimeout(()=>d.remove(),2600); }
function toastReward(r){
  if(r.placar && r.placar.valendo) toast(`Mesa ${r.placar.mesa}: ${r.placar.nome} fez nota ${r.placar.nota}`);
  if(r.ganhou>0) setTimeout(()=>toast(`<i class="brasa-ico"></i> +${r.ganhou} Brasas`),r.placar&&r.placar.valendo?400:0);
  r.extras.filter(e=>e.startsWith('Miss')).forEach((e,i)=>setTimeout(()=>toast(e),800+i*500));
  if(r.subiu) setTimeout(()=>toast(`Novo nível: ${r.subiu}!`,'lvl'),1200);
}
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function rewardHTML(r){
  if(!r) return '';
  let pl='';
  if(r.placar){
    pl = r.placar.valendo
      ? `<div class="reward-box placar-box"><div class="rb-top">Valendo pra Mesa ${r.placar.mesa}</div><small><b style="color:var(--brioche)">${esc(r.placar.nome)}</b> fez nota <b style="color:var(--brioche)">${r.placar.nota}</b> de 1000. No placar entra sempre a sua melhor nota de cada jogo.</small><small><a href="${raiz()}index.html#placar" style="color:var(--brioche);font-weight:800">Ver placar da noite →</a></small></div>`
      : `<div class="reward-box"><small>Modo diversão: nota ${r.placar.nota}, fora do placar.${r.placar.temMesa?'':' Escaneie o QR da mesa pra disputar.'}</small></div>`;
  }
  const lines=r.extras.map(e=>`<small>${esc(e)}</small>`).join('');
  return pl+`<div class="reward-box"><div class="rb-top"><i class="brasa-ico"></i><b>+${r.ganhou}</b> Brasas</div>${r.premiada?'':'<small>Brasas deste jogo já no limite da noite.</small>'}${lines}${r.subiu?`<small>Subiu de nível: <b style="color:var(--brioche)">${r.subiu}</b></small>`:''}</div>`;
}
function raiz(){ return /\/jogos\//.test(location.pathname) ? '../' : ''; }

/* seletor "Valendo / Diversão" para a tela inicial de cada jogo */
function seletorModo(el, onChange){
  if(!el) return;
  const draw=()=>{
    const m=mesaAtiva(), j=jogadorAtual(), md=modo();
    if(!m||!j){ el.innerHTML=`<div class="modo-sel"><div class="modo-info">Jogando por diversão. <a href="${raiz()}index.html#mesa">Entrar numa mesa</a> pra valer no placar.</div></div>`; return; }
    el.innerHTML=`<div class="modo-sel" role="radiogroup" aria-label="Modo da partida">
      <button type="button" role="radio" aria-checked="${md==='valendo'}" data-m="valendo"><b>Valendo</b><span>Mesa ${m.mesa} · ${esc(j.nome)}</span></button>
      <button type="button" role="radio" aria-checked="${md==='diversao'}" data-m="diversao"><b>Só diversão</b><span>fora do placar</span></button>
    </div>${m.jogadores.length>1?`<div class="modo-quem">Quem joga: ${m.jogadores.map(x=>`<button type="button" data-j="${x.id}" aria-pressed="${x.id===m.atual}">${esc(x.nome)}</button>`).join('')}</div>`:''}`;
    el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{ setModo(b.dataset.m); draw(); onChange&&onChange(); });
    el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{ trocarJogador(b.dataset.j); draw(); onChange&&onChange(); });
  };
  draw(); return draw;
}
(function mobile(){ const go=()=>{ if(/\/jogos\//.test(location.pathname) && !/raspadinha/.test(location.pathname)){ document.body.classList.add('jogo'); const d=document.createElement('div'); d.className='girar'; d.innerHTML='<b>Gire o celular</b>Os jogos do Clube são feitos pra jogar em pé.'; document.body.appendChild(d); } }; if(document.body) go(); else document.addEventListener('DOMContentLoaded',go); })();
(function css(){ const s=document.createElement('style'); s.textContent=`
.modo-sel{display:flex;gap:8px}
.modo-sel button{flex:1;border:2px solid #cdbb9b;background:#f1e4c8;border-radius:10px;padding:9px 8px;display:flex;flex-direction:column;align-items:center;gap:2px;color:#2a2119;font:inherit}
.modo-sel button b{font-size:15px}.modo-sel button span{font-size:11.5px;color:#6b5a45;font-weight:600}
.modo-sel button[aria-checked="true"]{background:#2a2119;border-color:#2a2119;color:#f6ead2}
.modo-sel button[aria-checked="true"][data-m="valendo"]{background:#ff6b2c;border-color:#8f3210;color:#1b0d05}
.modo-sel button[aria-checked="true"] span{color:inherit;opacity:.8}
.modo-info{font-size:13.5px;color:#5a4a38;background:#eadcc0;border-radius:10px;padding:9px 11px;line-height:1.4;width:100%}
.modo-info a{color:#8a3a10;font-weight:800}
.modo-quem{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12.5px;color:#6b5a45;font-weight:700;margin-top:8px}
.modo-quem button{border:2px solid #cdbb9b;background:#fffaf0;border-radius:999px;padding:4px 10px;font:inherit;font-weight:700;color:#2a2119}
.modo-quem button[aria-pressed="true"]{background:#2a2119;color:#f6ead2;border-color:#2a2119}
.placar-box{background:#8a3a10}`; (document.head||document.documentElement).appendChild(s); })();

function share(txt){
  return (async()=>{ try{ if(navigator.share){ await navigator.share({text:txt}); return 'ok'; } }catch(e){ if(e&&e.name==='AbortError') return 'cancel'; }
    try{ await navigator.clipboard.writeText(txt); toast('Copiado! Cole no story e marque '+CFG.insta); return 'copy'; }catch(e){ toast('Tire um print e marque '+CFG.insta); return 'fail'; } })();
}

window.Clube = {
  CFG, JOGOS, JOGOS_RANK, NIVEIS, FIGURINHAS, MISSOES,
  get perfil(){ return P; },
  setNome(n){ P.nome=String(n||'').trim().slice(0,16); gravar(); },
  nivel:nivelInfo, missoes:missoesHoje, reward, rewardHTML, toast, share, esc,
  dia, diaNum, noite, hash,
  raspadinhasDisponiveis, usarRaspadinha,
  // mesa
  mesa:mesaAtiva, statusSessao, jogadorAtual, entrarMesa, adicionarJogador, trocarJogador, sairMesa, fimSessao,
  escolhaPendente, resolverEscolha, turmasAtivas:()=>turmas.ativas(), fecharMesa:(n)=>turmas.fechar(+n), hora:hhmmSP,
  modo, setModo, seletorModo,
  // placar
  placar, online: API.ativo, aoMudar(f){ ouvintes.push(f); },
  palavraStats: async()=>null,
  // cartão do sócio
  get socio(){ return P.socio||null; }, cadastrarSocio, recuperarSocio, sairCartao, fmtWhats, whatsValido, fichaSocio:()=>P.socio?fichaSocio():null,
  sociosLocais:()=>Object.values(socioLocal.ler()),
  sessaoHoras: CFG.sessaoHoras,
  resgatar(id){ const r=CFG.recompensas.find(x=>x.id===id); if(!CFG.recompensasAtivas||!r||P.brasas<r.custo) return null;
    P.brasas-=r.custo; const cod=(id.slice(0,3)+'-'+Math.random().toString(36).slice(2,6)).toUpperCase(); P.resgates.push({id,cod,noite:noite()}); gravar(); return cod; },
};
})();
