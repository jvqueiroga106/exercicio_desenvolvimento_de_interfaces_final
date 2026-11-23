const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], R=document.documentElement;
const salvar=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}, ler=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
// Acessibilidade
let fs=+(ler('fs')||100);
function aplicar(){R.style.setProperty('--fs',fs+'%')}
if(ler('tema')==='escuro')R.dataset.tema='escuro';
aplicar();
$('#abrirA11y').onclick=e=>{const p=$('#painelA11y');p.hidden=!p.hidden;e.target.setAttribute('aria-expanded',!p.hidden)};
$('#tema').onclick=()=>{const e=R.dataset.tema==='escuro';e?delete R.dataset.tema:R.dataset.tema='escuro';salvar('tema',e?'claro':'escuro')};
$('#maisFonte').onclick=()=>{fs=Math.min(150,fs+10);aplicar();salvar('fs',fs)};
$('#menosFonte').onclick=()=>{fs=Math.max(80,fs-10);aplicar();salvar('fs',fs)};
// Abas + busca
let cat='todos';
function filtrar(){const q=$('#busca').value.toLowerCase();let n=0;
 $$('#lista li').forEach(li=>{const ok=(cat==='todos'||li.dataset.cat===cat)&&li.textContent.toLowerCase().includes(q);li.hidden=!ok;if(ok)n++});
 $('#vazio').hidden=n>0}
$$('[role=tab]').forEach(t=>t.onclick=()=>{cat=t.dataset.cat;$$('[role=tab]').forEach(x=>x.setAttribute('aria-selected',x===t));filtrar()});
$('#busca').oninput=filtrar;
// Contato
$('#formContato').onsubmit=e=>{e.preventDefault();const ok=$$('#formContato [required]').every(c=>c.validity.valid);
 $('#msgContato').textContent=ok?'Mensagem enviada (simulação). Obrigado!':'Preencha todos os campos corretamente.'};