"use strict";
const app=document.getElementById("app");
const shareDialog=document.getElementById("shareDialog");
const entryDialog=document.getElementById("entryDialog");
const toast=document.getElementById("toast");
const homeButton=document.getElementById("homeButton");
const keys=Object.keys(TYPES);
let state={screen:"home",index:0,answers:Array(QUESTIONS.length).fill(null),result:null};
let toastTimer;
const art=t=>'<div class="art" role="img" aria-label="'+t.name+'를 묘사한 조선풍 일러스트" style="--pos-x:'+t.col*50+'%;--pos-y:'+t.row*100+'%"></div>';
const showToast=(msg)=>{toast.textContent=msg;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),3200);};
function setLocation(result){const url=new URL(location.href);url.search="";if(result)url.searchParams.set("result",result);history.replaceState(null,"",url);}
function focusPage(){window.scrollTo({top:0,behavior:"instant"});app.focus({preventScroll:true});}
function home(){state={screen:"home",index:0,answers:Array(QUESTIONS.length).fill(null),result:null};setLocation(null);renderHome();focusPage();}
function start(){state={screen:"quiz",index:0,answers:Array(QUESTIONS.length).fill(null),result:null};setLocation(null);renderQuiz();focusPage();}
function renderHome(){
  state.screen="home";
  homeButton.hidden=true;
  app.innerHTML='<div class="container"><section class="hero" aria-labelledby="home-title"><div class="hero-copy"><img class="hero-logo" src="./assets/official-logo.png" alt="무함영에서 뭐함영?" width="1285" height="240"><h1 id="home-title">선비 유형 고사</h1><p class="intro">그대는 어떤 선비이오?</p><p class="lead">무안·함평·영광, 나만의 2박 3일 행차가 시작됩니다.</p><button class="btn btn-primary" id="startTest">고사 응시하기</button><p class="meta">8문항 · 약 2분 · 6가지 선비 유형</p></div></section><section class="subsection" aria-labelledby="types-heading"><div class="section-head"><h2 id="types-heading">여섯 가지 선비, 여섯 가지 남도</h2><p>그대의 여행 취향은 어느 쪽에 가까울까?</p></div><div class="types-grid">'+keys.map(k=>{const t=TYPES[k];return '<div class="mini">'+art(t)+'<div class="mini-caption">'+t.name+'<small>'+t.region+'</small></div></div>'}).join("")+'</div></section></div>';
  document.getElementById("startTest").addEventListener("click",start);
}
function renderQuiz(){
  state.screen="quiz";homeButton.hidden=false;
  const q=QUESTIONS[state.index], selected=state.answers[state.index], n=state.index+1;
  app.innerHTML='<div class="quiz-wrap"><div class="quiz-progress"><span>선비 유형 고사</span><span class="progress-count">'+String(n).padStart(2,"0")+' / '+String(QUESTIONS.length).padStart(2,"0")+'</span></div><div class="progress-track" role="progressbar" aria-label="응시 진행" aria-valuemin="0" aria-valuemax="'+QUESTIONS.length+'" aria-valuenow="'+n+'"><div class="progress-fill" style="width:'+(n/QUESTIONS.length*100)+'%"></div></div><section class="quiz-paper" aria-labelledby="question-title"><p class="question-section">제 '+n+' 문</p><h1 class="question-title" id="question-title">'+q.text+'</h1><p class="question-detail">'+q.detail+'</p><div class="options" role="group" aria-label="답변 선택">'+q.options.map((opt,i)=>'<button type="button" class="option'+(selected===i?' selected':'')+'" data-answer="'+i+'" aria-pressed="'+(selected===i)+'"><span class="choice-letter" aria-hidden="true">'+String.fromCharCode(65+i)+'</span><span class="option-text">'+opt.label+'</span></button>').join("")+'</div><div class="quiz-nav"><button class="btn-text" id="prevQuestion" '+(state.index===0?'disabled':'')+'>이전 문항</button></div></section></div>';
  let advancing=false;
  app.querySelectorAll("[data-answer]").forEach(b=>b.addEventListener("click",()=>{
    if(advancing)return;
    advancing=true;
    const answeredIndex=state.index;
    state.answers[answeredIndex]=Number(b.dataset.answer);
    app.querySelectorAll("[data-answer]").forEach(el=>{const s=el===b;el.classList.toggle("selected",s);el.setAttribute("aria-pressed",String(s));el.disabled=true;});
    document.getElementById("prevQuestion").disabled=true;
    setTimeout(()=>{
      if(state.screen!=="quiz"||state.index!==answeredIndex||!b.isConnected)return;
      if(state.index<QUESTIONS.length-1){state.index++;renderQuiz();focusPage();}else finish();
    },140);
  }));
  document.getElementById("prevQuestion").addEventListener("click",()=>{if(!advancing&&state.index>0){state.index--;renderQuiz();focusPage();}});
}
function calculate(answers){
  const scores=Object.fromEntries(keys.map(k=>[k,0])), primary=Object.fromEntries(keys.map(k=>[k,0]));
  for(let i=0;i<QUESTIONS.length;i++){const opt=QUESTIONS[i].options[answers[i]];if(!opt)continue;scores[opt.scores[0]]+=2;primary[opt.scores[0]]++;scores[opt.scores[1]]+=1;}
  const recent=Object.fromEntries(keys.map(k=>[k,-1]));for(let i=0;i<QUESTIONS.length;i++){const opt=QUESTIONS[i].options[answers[i]];if(opt)recent[opt.scores[0]]=i;}
  return keys.slice().sort((a,b)=>scores[b]-scores[a]||primary[b]-primary[a]||recent[b]-recent[a]||keys.indexOf(a)-keys.indexOf(b))[0];
}
function finish(){const result=calculate(state.answers);renderResult(result);focusPage();}
function resultUrl(key){const u=new URL(location.href);u.search="";u.hash="";u.searchParams.set("result",key);return u.href;}
function renderResult(key){
  if(!Object.hasOwn(TYPES,key)){renderHome();return;}
  state.screen="result";state.result=key;homeButton.hidden=false;setLocation(key);
  const t=TYPES[key];
  app.innerHTML=`
    <div class="result-wrap" style="--type-color:${t.color}">
      <article class="result-paper" aria-labelledby="result-title">
        <header class="certificate-header">
          <img class="certificate-cloud" src="./assets/figma-cloud.png" alt="">
          <p>선비 유형 고사</p>
          <img class="certificate-cloud reflected" src="./assets/figma-cloud.png" alt="">
        </header>
        <div class="result-feature">
          <div class="result-portrait">${art(t)}</div>
          <div class="result-copy">
            <p class="result-overline">${t.title}</p>
            <h1 class="result-title" id="result-title">${t.name}<span aria-label="한자 ${t.hanja}" class="hanja">${t.hanja}</span></h1>
            <ul class="tags">${t.tags.map(x=>'<li>#'+x+'</li>').join("")}</ul>
            <p class="result-desc">${t.description}</p>
          </div>
        </div>
        <section class="route-panel" aria-labelledby="route-title">
          <div class="route-heading">
            <p class="eyebrow">그대에게 어울리는 무함영 코스</p>
            <p class="route-day">${t.day} · ${t.region}</p>
            <h2 id="route-title">${t.place}</h2>
            <p class="route-place">${t.experience}</p>
          </div>
          <div class="route-detail">
            <p class="route-subtitle">${t.subtitle}</p>
            <p>${t.recommend}</p>
          </div>
        </section>
      </article>
      <section class="share-panel" aria-labelledby="share-heading">
        <div class="share-heading">
          <h2 id="share-heading">벗에게도 그대의 취향을 알려 보시오</h2>
          <img src="./assets/figma-plum.png" alt="">
        </div>
        <div class="action-row">
          <button id="shareResult" class="btn btn-navy">SNS 공유하기</button>
          <button id="downloadCard" class="btn btn-outline">결과 카드 이미지 저장</button>
        </div>
      </section>
      <section class="campaign" aria-labelledby="campaign-title">
        <img class="campaign-logo" src="./assets/official-logo.png" alt="무함영에서 뭐함영?" width="1285" height="240">
        <h2 id="campaign-title">이제, 남도로 행차하시겠소?</h2>
        <p>그대에게 꼭 맞는 순간을 찾으러 무함영으로 떠나 보시오.</p>
        <p class="campaign-journey">무안 · 함평 · 영광 <span>2박 3일 남도행차</span></p>
        <div class="ticket-panel">
          <h3>무함영 무료 여행권 응모</h3>
          <button class="btn btn-primary" id="enterTicket">응모 체험하기</button>
        </div>
      </section>
      <div class="footer-action"><button class="btn-text" id="tryAgain">고사 다시 응시하기</button></div>
    </div>`;

  document.getElementById("shareResult").addEventListener("click",()=>openShare(key));
  document.getElementById("downloadCard").addEventListener("click",()=>saveCard(key));
  document.getElementById("enterTicket").addEventListener("click",()=>openEntry(key));
  document.getElementById("tryAgain").addEventListener("click",start);
}
function openShare(key){
  const t=TYPES[key],u=resultUrl(key),title="나는 "+t.name+"! 선비 유형 고사";
  shareDialog.innerHTML='<div class="dialog-head"><h2 id="shareTitle">결과 공유하기</h2><button class="close" aria-label="닫기" data-close>×</button></div><p class="dialog-text">나는 '+t.name+'! 친구에게 결과를 알려 보세요.</p><div class="link-field"><input id="shareUrl" aria-label="결과 공유 링크" readonly><button id="copyLink">링크 복사</button></div><div class="dialog-actions"><button class="btn btn-navy" id="nativeShare">다른 앱으로 공유</button><button class="btn btn-outline" id="shareX">X에 공유하기</button><button class="btn btn-outline" id="shareFacebook">Facebook에 공유하기</button><button class="btn btn-outline" id="shareImg">인스타그램용 이미지 저장</button></div><p class="meta">Instagram 스토리는 이미지를 저장한 뒤 앱에서 직접 게시해 주세요.</p>';
  shareDialog.showModal();shareDialog.querySelector("[data-close]").onclick=()=>shareDialog.close();
  document.getElementById("shareUrl").value=u;
  document.getElementById("copyLink").onclick=async()=>{
    try{await navigator.clipboard.writeText(u);showToast("결과 링크를 복사했어요.");}
    catch(err){const input=document.getElementById("shareUrl");input.select();try{if(document.execCommand("copy"))showToast("결과 링크를 복사했어요.");else showToast("선택된 링크를 직접 복사해 주세요.");}catch{showToast("선택된 링크를 직접 복사해 주세요.");}}
  };
  document.getElementById("nativeShare").onclick=async()=>{
    if(navigator.share){try{await navigator.share({title,text:"나는 "+t.name+"! 그대는 어떤 선비이오?",url:u});}catch(err){if(err.name!=="AbortError")showToast("공유가 어려우면 링크 복사를 이용해 주세요.");}}
    else{document.getElementById("copyLink").click();}
  };
  document.getElementById("shareX").onclick=()=>window.open("https://twitter.com/intent/tweet?text="+encodeURIComponent(title)+"&url="+encodeURIComponent(u),"_blank","noopener,noreferrer");
  document.getElementById("shareFacebook").onclick=()=>window.open("https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(u),"_blank","noopener,noreferrer");
  document.getElementById("shareImg").onclick=()=>saveCard(key);
}
function openEntry(key){
  const t=TYPES[key];
  entryDialog.innerHTML='<div class="dialog-head"><h2 id="entryTitle">무료 여행권 응모</h2><button class="close" aria-label="닫기" data-close>×</button></div><div class="notice"><strong>응모 시연</strong><br>실제 응모 접수 및 경품 제공은 하지 않습니다.</div><p class="dialog-text">'+t.name+' 결과를 SNS에 공유한 뒤 응모하는 방식을 체험해 보세요.</p><label class="check-row"><input id="entryCheck" type="checkbox">SNS 공유를 완료했습니다.</label><button class="btn btn-primary" id="confirmEntry" style="width:100%" disabled>응모 체험하기</button>';
  entryDialog.showModal();entryDialog.querySelector("[data-close]").onclick=()=>entryDialog.close();
  const ck=document.getElementById("entryCheck"), btn=document.getElementById("confirmEntry");
  ck.onchange=()=>{btn.disabled=!ck.checked;};
  btn.onclick=()=>{if(!ck.checked)return;entryDialog.innerHTML='<div class="dialog-head"><h2 id="entryTitle">응모 완료</h2><button class="close" aria-label="닫기" data-close>×</button></div><div class="success-mark">✓</div><h3 style="text-align:center;margin-bottom:8px">응모 체험을 완료하였소!</h3><p class="dialog-text" style="text-align:center">실제 응모는 접수되지 않았습니다.<br>무함영으로 떠날 날을 함께 기대해 주세요.</p><button class="btn btn-navy" style="width:100%" data-done>확인</button>';entryDialog.querySelector("[data-close]").onclick=()=>entryDialog.close();entryDialog.querySelector("[data-done]").onclick=()=>entryDialog.close();};
}
let spritePromise;
function loadSprite(){if(!spritePromise)spritePromise=new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src="./assets/types.png";});return spritePromise;}
function wrapCanvas(ctx,txt,maxWidth){const words=txt.split(" ");let out=[],line="";for(const word of words){let test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){out.push(line);line=word;}else line=test;}if(line)out.push(line);return out;}
async function saveCard(key){
  const t=TYPES[key];showToast("결과 카드를 만들고 있어요.");
  try{
    if(document.fonts?.ready)await document.fonts.ready;
    const loadAsset=src=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src="./assets/"+src;});
    const [img,logo,paper]=await Promise.all([loadSprite(),loadAsset("official-logo.png"),loadAsset("figma-paper.png")]);
    const canvas=document.createElement("canvas");
    canvas.width=1080;canvas.height=1350;const ctx=canvas.getContext("2d");
    const pw=paper.naturalWidth,ph=paper.naturalHeight;
    ctx.drawImage(paper,pw*.037,ph*.051,pw*.926,ph*.898,0,0,1080,1350);
    ctx.strokeStyle="#b78a4a";ctx.lineWidth=2;ctx.strokeRect(26,26,1028,1298);
    const lw=530,lh=lw*logo.naturalHeight/logo.naturalWidth;
    ctx.drawImage(logo,(1080-lw)/2-17,33,lw,lh);
    ctx.fillStyle="#963b2d";ctx.textAlign="center";ctx.textBaseline="middle";ctx.font='700 32px SeonbiSerif, serif';ctx.fillText("선비 유형 고사",540,156);
    const w=img.naturalWidth/3,h=img.naturalHeight/2;
    ctx.strokeStyle="#ab8951";ctx.lineWidth=2;ctx.strokeRect(133,191,814,814);
    ctx.drawImage(img,t.col*w,t.row*h,w,h,140,198,800,800);
    ctx.fillStyle=t.color;ctx.font='700 33px SeonbiSerif, serif';ctx.fillText(t.title,540,1041);
    ctx.fillStyle="#173044";ctx.font='700 88px SeonbiSerif, serif';ctx.fillText(t.name,540,1110);
    ctx.strokeStyle="#b78a4a";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(165,1165);ctx.lineTo(915,1165);ctx.stroke();
    ctx.font='700 27px SeonbiSans, sans-serif';ctx.fillStyle="#963b2d";ctx.fillText(t.day+" · "+t.region,540,1201);
    ctx.font='700 38px SeonbiSerif, serif';ctx.fillStyle="#173044";ctx.fillText(t.place,540,1246);
    ctx.font='400 25px SeonbiSans, sans-serif';ctx.fillStyle="#584c3b";ctx.fillText(t.experience,540,1285);
    canvas.toBlob(blob=>{if(!blob){showToast("이미지를 저장하지 못했어요. 다시 시도해 주세요.");return;}const anchor=document.createElement("a");const url=URL.createObjectURL(blob);anchor.href=url;anchor.download="무함영-선비유형-"+t.name+".png";document.body.append(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);showToast("결과 카드 이미지 저장을 요청했어요.");},"image/png");
  }catch(e){showToast("이미지를 저장하지 못했어요. 다시 시도해 주세요.");}
}
homeButton.addEventListener("click",()=>{if(state.screen==="quiz"&&state.answers.some(v=>v!==null)&&!confirm("응시 중인 답변을 지우고 처음으로 돌아갈까요?"))return;home();});
const initial=new URL(location.href).searchParams.get("result");
if(initial&&Object.hasOwn(TYPES,initial))renderResult(initial);else renderHome();
