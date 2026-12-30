// ERR 시뮬레이터 → 관제 연동 (시뮬레이터 index.html에 넣습니다)
(()=>{
  const ch=new BroadcastChannel("err-ctc");
  let talking=false, armed=0;
  // 무선 창: 교신 내용 표시 + 글자로 송신
  const box=document.createElement("details");box.open=true;
  box.style.cssText="position:fixed;right:8px;bottom:8px;z-index:9999;width:min(340px,90vw);background:#14232b;color:#e8eeea;border:1px solid #6f8790;padding:8px;font:14px/1.5 sans-serif";
  box.innerHTML='<summary style="cursor:pointer;font-weight:700">무선 교신</summary><div style="height:150px;overflow:auto;margin:6px 0"></div><input placeholder="말할 내용 입력 후 Enter" style="box-sizing:border-box;width:100%;padding:6px;font:inherit;background:#fff;color:#000">';
  document.body.append(box);
  const view=box.querySelector("div"), input=box.querySelector("input");
  const add=(who,text)=>{const p=document.createElement("div");p.textContent="["+who+"] "+text;if(who==="나")p.style.color="#ffd23f";view.append(p);view.scrollTop=view.scrollHeight;while(view.childNodes.length>50)view.firstChild.remove();
    if(who==="관제"&&window.speechSynthesis){const u=new SpeechSynthesisUtterance(text.replace(/ERR/g,"이 알 알"));u.lang="ko-KR";u.rate=1.1;speechSynthesis.speak(u)}
  };
  // 관제를 운전실 화면 안에서 실행 (뒤에 있는 창은 브라우저가 늦게 처리함)
  const ctc=document.createElement("iframe");
  ctc.src="ERR-control.html?embed";ctc.allow="microphone";ctc.title="ERR 관제";
  const hide="position:fixed;left:-10000px;top:0;width:900px;height:600px";
  ctc.style.cssText=hide;document.body.append(ctc);
  const toggle=document.createElement("button");toggle.type="button";toggle.textContent="관제 화면 열기 / 닫기";
  toggle.style.cssText="margin-top:6px;width:100%;padding:6px;font:inherit;background:#fff;color:#000";
  toggle.onclick=()=>{const open=ctc.style.left==="-10000px";ctc.style.cssText=open?"position:fixed;left:0;top:0;width:100vw;height:55vh;z-index:9998;border:0;border-bottom:2px solid #6f8790":hide;toggle.blur()};
  box.append(toggle);
  // 입력 중에는 운전 키가 작동하지 않도록 막습니다
  addEventListener("keydown",e=>{
    if(e.target!==input)return;
    e.stopImmediatePropagation();
    if(e.key==="Enter"&&!e.isComposing&&input.value.trim()){ch.postMessage({type:"say",text:input.value.trim()});input.value=""}
  },true);
  addEventListener("keyup",e=>{if(e.target===input)e.stopImmediatePropagation()},true);
  // S → 3: 송신 시작, S: 송신 종료 (3번 키의 출입문 동작은 이때 막습니다)
  addEventListener("keydown",e=>{
    if(e.repeat||e.target.matches("textarea,input:not([type=checkbox]):not([type=radio]):not([type=button])"))return;
    if(e.code==="KeyS"){
      if(talking){talking=false;armed=0;mic.style.display="none";ch.postMessage({type:"key",start:false})}else armed=Date.now();
    }else if((e.code==="Digit3"||e.code==="Numpad3")&&Date.now()-armed<3000){
      armed=0;talking=true;e.preventDefault();e.stopImmediatePropagation();
      ch.postMessage({type:"key",start:true});
    }else armed=0;
  },true);
  const mic=document.createElement("div");
  mic.textContent="● 무선 송신 중 (S로 종료)";
  mic.style.cssText="position:fixed;top:8px;right:8px;z-index:9999;padding:8px 12px;background:#c62828;color:#fff;font-weight:700;display:none";
  document.body.append(mic);
  setInterval(()=>{
    const s=document.body.innerText;
    const v=s.match(/현재 속도\s*([\d.]+)/), p=s.match(/현재 위치\D*?([\d.]+)\s*km/);
    const route=[...document.querySelectorAll("select")].map(e=>e.selectedOptions[0]?.text).find(x=>/선 \(/.test(x||""));
    // 시뮬레이터의 폐색 신호기, 폐색 길이, 다른 열차 현황
    const sig=s.match(/(Y-G|Y-Y|G|Y|R)\s*(?:진행|감속|주의|경계|정지)\s*·/), len=s.match(/폐색구간:[^\n]*?(\d+)\s*m/);
    const table=[...document.querySelectorAll("table")].find(t=>t.textContent.includes("ERR와 거리"));
    const others=[...(table?.querySelectorAll("tr")||[])].map(tr=>{
      const c=[...tr.cells].map(x=>x.textContent.trim()), k=c[2]?.match(/([\d.]+)\s*km/);
      return k&&{id:c[0],km:+k[1],v:parseFloat(c[3])||0};
    }).filter(Boolean);
    if(v&&p)ch.postMessage({type:"pos",v:+v[1],km:+p[1],route:route||"",sig:sig?.[1],panel:s.match(/신호체계 · 폐색 신호기([\s\S]*?)(?=역행 \/ 제동|$)/)?.[1].trim().slice(0,600),len:len&&+len[1],others});
  },500);
  ch.onmessage=({data:m})=>{
    if(m.type==="mic"){talking=m.on;mic.style.display=m.on?"block":"none";return}
    if(m.type==="log")return add(m.who,m.text);
    if(m.type!=="cmd")return;
    if(m.stop)[...document.querySelectorAll("button")].find(b=>b.textContent.includes("비상제동"))?.click();
  };
})();
