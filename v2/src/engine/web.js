(()=>{
const K="アイウエ", key="gamba-"+UNIT.id, st=JSON.parse(localStorage.getItem(key)||'{"known":[],"best":null}');
const save=()=>localStorage.setItem(key,JSON.stringify(st));
const tabs=document.querySelectorAll(".tabs button");
const show=t=>{tabs.forEach(b=>b.classList.toggle("on",b.dataset.t===t));document.querySelectorAll(".pane").forEach(p=>p.classList.toggle("on",p.id===t));scrollTo(0,0);};
tabs.forEach(b=>b.onclick=()=>show(b.dataset.t));document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>show(b.dataset.go));
// ミニテスト
const qbox=document.getElementById("qbox");let qi=0,score=0,miss=[],order=UNIT.quiz.map((_,i)=>i);
function q(){ if(qi>=order.length) return res();
  const [t,opts,a,h]=UNIT.quiz[order[qi]];
  qbox.innerHTML=`<div class="qcard"><div class="qhead"><span>${qi+1} / ${order.length}</span><span>正解 ${score}</span></div><div class="qbar"><i style="width:${qi/order.length*100}%"></i></div><div class="qq">${t}</div>${opts.map((o,j)=>`<button class="choice" data-j="${j}"><b>${K[j]}</b><span>${o}</span></button>`).join("")}<div id="after"></div></div>`;
  qbox.querySelectorAll(".choice").forEach(b=>b.onclick=()=>{ if(qbox.querySelector(".choice.ok"))return;
    const j=+b.dataset.j, ok=j===a; if(ok)score++; else miss.push(order[qi]);
    qbox.querySelectorAll(".choice")[a].classList.add("ok"); if(!ok)b.classList.add("ng");
    document.getElementById("after").innerHTML=`<div class="fb ${ok?"ok":"ng"}">${ok?"○ 正解！":"× おしい！ 正解は "+K[a]}</div><div class="hint">💡 ${h}</div><button class="btn" id="nx">${qi+1<order.length?"次の問題へ":"結果を見る"}</button>`;
    document.getElementById("nx").onclick=()=>{qi++;q();};});}
function res(){ const n=order.length; if(n===UNIT.quiz.length&&(st.best===null||score>st.best)){st.best=score;save();}
  qbox.innerHTML=`<div class="qcard result"><div>${n}問中</div><div class="big">${score}問 正解</div><p>${score===n?"全問正解！すばらしい！":score>=n*0.8?"よくできました。カードで仕上げましょう。":"解説と赤シートをもう一度見てから、ためしてみよう。"}</p>${st.best!==null?`<p style="color:#888">これまでの最高：${st.best} / ${UNIT.quiz.length}</p>`:""}${miss.length?'<button class="btn" id="rm">まちがえた問題だけもう一度</button>':""}<button class="btn sub" id="ra">最初からもう一度</button><button class="btn sub" id="tc">カードへ進む</button></div>`;
  const m=miss.slice(); const go=o=>{order=o;qi=0;score=0;miss=[];q();};
  if(m.length)document.getElementById("rm").onclick=()=>go(m);
  document.getElementById("ra").onclick=()=>go(UNIT.quiz.map((_,i)=>i)); document.getElementById("tc").onclick=()=>show("cards");}
q();
// フラッシュカード
const cbox=document.getElementById("cbox"),conly=document.getElementById("conly"),cprog=document.getElementById("cprog");let ci=0;
const list=()=>UNIT.cards.map((_,i)=>i).filter(i=>!conly.checked||!st.known.includes(i));
function c(){ const L=list(); cprog.textContent=`覚えた ✅ ${st.known.length} / ${UNIT.cards.length}`;
  if(!L.length){cbox.innerHTML=`<div class="qcard result"><div class="big">✅</div><p>全部覚えました！</p><button class="btn sub" id="cr">覚えた印をリセット</button></div>`;document.getElementById("cr").onclick=()=>{st.known=[];save();ci=0;c();};return;}
  ci=ci%L.length; const i=L[ci],[f,b]=UNIT.cards[i], k=st.known.includes(i);
  cbox.innerHTML=`<div class="flash"><div class="in"><div class="f">${f}<small>${ci+1} / ${L.length}　タップでうら返す</small></div><div class="b">${b}<small>${k?"✅ 覚えた":""}</small></div></div></div><div class="crow"><button class="btn sub" id="cm">まだ</button><button class="btn know" id="ck">✅ 覚えた</button></div>`;
  const fl=cbox.querySelector(".flash"); fl.onclick=()=>fl.classList.toggle("flip");
  document.getElementById("ck").onclick=()=>{if(!st.known.includes(i))st.known.push(i);save();if(!conly.checked)ci++;c();};
  document.getElementById("cm").onclick=()=>{st.known=st.known.filter(x=>x!==i);save();ci++;c();};}
conly.onchange=()=>{ci=0;c();}; c();
// 赤シート
const sh=document.querySelector(".sheet");
document.getElementById("hideall").onclick=()=>{sh.classList.add("hide");sh.querySelectorAll(".red.open").forEach(e=>e.classList.remove("open"));};
document.getElementById("showall").onclick=()=>sh.classList.remove("hide");
sh.addEventListener("click",e=>{const r=e.target.closest(".red");if(r&&sh.classList.contains("hide"))r.classList.toggle("open");});
sh.classList.add("hide");
})();
