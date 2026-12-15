<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ERR · Eco Rapid Rail</title>
<style>
:root{color-scheme:dark;--bg:#0b1018;--panel:#151e2b;--line:#304154;--text:#edf4fc;--muted:#a7b8cb;--green:#47e59b;--yellow:#ffd166;--red:#ff6474;--blue:#5bb9ff}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font:14px/1.5 system-ui,sans-serif}
header{padding:18px 20px;background:#111b29;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px}
header h1{font-size:23px;margin:0}header p{color:var(--muted);margin:5px 0 0}
.route-selector{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
main{max-width:1450px;margin:auto;padding:14px;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:14px;min-width:0}
.s12{grid-column:span 12}.s8{grid-column:span 8}.s6{grid-column:span 6}.s4{grid-column:span 4}
h2{font-size:16px;margin:0 0 12px}h3{font-size:14px;margin:13px 0 7px}
.muted,small{color:var(--muted)}
.row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.between{justify-content:space-between}
.g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.stat{background:#0d1520;border:1px solid var(--line);padding:10px;border-radius:9px;min-width:0}
.stat small{display:block}.stat strong{font-size:17px}
.big{font-size:44px;font-weight:800;line-height:1.2}.unit{color:var(--muted)}
button,input,select{background:#0b1420;color:var(--text);border:1px solid #41566d;border-radius:7px;padding:9px;font:inherit}
button{cursor:pointer}button:hover{border-color:var(--blue)}button.active{background:#174b3a;border-color:var(--green)}
button.danger{border-color:#943947}button.warn{border-color:#8a5d25}
input[type=number],input[type=text]{width:100%;min-width:60px}select{max-width:100%}
label{display:block;color:var(--muted);margin:7px 0 4px}
.progress{height:12px;background:#08101a;border-radius:99px;overflow:hidden;border:1px solid var(--line)}
.progress span{display:block;height:100%;background:var(--green);width:0%}
.badge{display:inline-block;padding:3px 8px;border-radius:99px;background:#27364a}
.good{color:var(--green)}.warntext{color:var(--yellow)}.bad{color:var(--red)}
.track{height:100px;position:relative;background:linear-gradient(#17283a,#0b121d);border-radius:99px;overflow:hidden;border:1px solid var(--line);margin-top:8px}
.rail{position:absolute;left:0;right:0;top:53%;border-top:3px solid #72869c}
.mark{position:absolute;top:30%;width:12px;height:26px;background:var(--blue);border:2px solid #e7f6ff;border-radius:3px;transform:translateX(-50%)}
.mark.user{background:var(--green)}.mark.target{background:var(--yellow)}
.tracklabel{position:absolute;top:5px;font-size:11px;color:var(--muted);transform:translateX(-50%);white-space:nowrap}
table{width:100%;border-collapse:collapse;font-size:12px}
th,td{text-align:left;padding:7px 5px;border-bottom:1px solid var(--line);white-space:nowrap}
th{color:var(--muted)}.scroll{overflow:auto;max-height:310px}
.log{height:145px;overflow:auto;background:#080e16;border:1px solid var(--line);border-radius:8px;padding:8px;font:12px/1.6 monospace}
.log div{border-bottom:1px solid #1b2838;padding:2px}
hr{border:0;border-top:1px solid var(--line);margin:12px 0}
.signal-grid{display:grid;grid-template-columns:repeat(3,minmax(90px,130px));gap:8px;align-items:start}
.signal-ats-col{display:flex;flex-direction:column;gap:8px}
#timetable tr.running,#timetable tr.running td{color:#47e59b}
#timetable tr.completed,#timetable tr.completed td{color:#ff6474}
#timetable tr.pending,#timetable tr.pending td{color:#ffd166}
#otherTrains tr.running,#otherTrains tr.running td{color:#47e59b}
#otherTrains tr.completed,#otherTrains tr.completed td{color:#ff6474}
#otherTrains tr.pending,#otherTrains tr.pending td{color:#ffd166}
@media(max-width:850px){.s8,.s6,.s4{grid-column:span 12}.big{font-size:36px}}
</style>
</head>
<body>
<header>
<div>
<h1>ERR · Eco Rapid Rail</h1>
<p id="headerSub">경부선 (서울 ~ 부산센텀) · 기기 시각 연동 시뮬레이터</p>
</div>
<div class="row">
<div class="route-selector">
<label for="trainTypeSelect" style="margin:0;font-weight:bold;">차종:</label>
<select id="trainTypeSelect">
<option value="ERR" data-speed="330" selected>ERR</option>
<option value="새마을호 II" data-speed="220">새마을호 II</option>
<option value="무궁화호 II" data-speed="197">무궁화호 II</option>
<option value="통일호 II" data-speed="180">통일호 II</option>
<option value="KTX" data-speed="300">KTX</option>
<option value="KTX-산천" data-speed="305">KTX-산천</option>
<option value="ITX-새마을" data-speed="180">ITX-새마을</option>
<option value="ITX-마음" data-speed="160">ITX-마음</option>
<option value="새마을호" data-speed="170">새마을호</option>
<option value="ITX-청춘" data-speed="180">ITX-청춘</option>
<option value="무궁화호" data-speed="150">무궁화호</option>
<option value="누리로" data-speed="150">누리로</option>
<option value="GTX" data-speed="180">GTX계열</option>
<option value="서울광역선" data-speed="110">서울광역선</option>
<option value="대전광역선" data-speed="110">대전광역선</option>
<option value="대구광역선" data-speed="110">대구광역선</option>
<option value="부산광역선" data-speed="110">부산광역선</option>
<option value="광주광역선" data-speed="110">광주광역선</option>
<option value="양양속초강릉권역광역선" data-speed="110">양양속초강릉권역광역선</option>
<option value="CUSTOM">직접 입력...</option>
</select>
<input id="customTrainType" type="text" placeholder="차종 입력" style="width:100px; display:none;">
<label for="trainNoInput" style="margin:0;font-weight:bold;">번호:</label>
<input id="trainNoInput" type="text" value="001" style="width:65px;">
</div>
<button id="saveGame" class="active">💾 게임 저장</button>
<button id="loadGame">📂 저장 불러오기</button>
<div class="route-selector" style="margin-left:5px;">
<label for="routeSelect" style="margin:0;font-weight:bold;">노선:</label>
<select id="routeSelect">
<option value="gyeongbu">경부선 (서울 ~ 부산센텀)</option>
<option value="honam">호남선 (서울 ~ 목포)</option>
<option value="jeolla">전라선 (서울 ~ 여수엑스포)</option>
<option value="gyeongjeon">경전선 (서울 ~ 진주)</option>
<option value="donghae">동해선 (서울 ~ 포항)</option>
<option value="yangyang">양양선 (서울 ~ 낙산사)</option>
<option value="sokcho">속초선 (서울 ~ 속초)</option>
<option value="gangneung">강릉선 (서울 ~ 강릉)</option>
<option value="jungang">중앙선 (서울 ~ 영천)</option>
<option value="nambu_naeryuk">남부내륙선 (서울 ~ 거제)</option>
</select>
</div>
</div>
</header>
<main>
<section class="panel s8">
<div class="row between"><h2 id="cabinTitle">운전실 · ERR 001</h2><span id="clock" class="badge">--:--:--</span></div>
<div class="g2">
<div class="stat"><small>현재 속도</small><span id="speed" class="big">0</span> km/h<div class="progress"><span id="speedbar"></span></div></div>
<div class="stat"><small>현재 위치</small><strong id="station">서울</strong><div id="distance" class="muted">0.0 km</div>다음 역: <strong id="next">영등포</strong></div>
</div>
<div class="g3" style="margin-top:8px">
<div class="stat"><small>노치</small><strong id="notch">N</strong></div>
<div class="stat"><small>현재 구간 제한속도</small><strong id="limit">330 km/h</strong></div>
<div class="stat"><small>차량 제한속도</small><strong id="vehLimit">330 km/h</strong></div>
<div class="stat"><small id="powerSysLabel1">VCB</small><strong id="vcb">OFF</strong></div>
<div class="stat"><small id="powerSysLabel2">팬터그래프</small><strong id="pant">하강</strong></div>
<div class="stat" id="thirdSysBox" style="display:none;"><small id="powerSysLabel3">디젤엔진</small><strong id="diesel">OFF</strong></div>
<div class="stat"><small>상태</small><strong id="status">정차</strong></div>
</div>

<div id="propaneInfoBox" class="stat" style="display:none; margin-top:8px;">
 <small>110MW 3대 배터리 환원 시스템 · 프로판 가스 잔여 운행 가능 시간</small>
 <strong id="propaneTime" style="color:var(--green)">20시간 00분 00초 (100.0%)</strong>
</div>

<h3>운전 제어</h3>
<div class="row">
<button id="forward">F · 전진</button><button id="reverse">R · 후진</button>
<button id="vcbButton">O · VCB</button><button id="pantButton">P · 팬터그래프</button>
<button id="dieselButton" style="display:none;">I · 디젤엔진</button>
<button id="coast">C · 타행</button><button id="eb" class="danger">비상제동</button><button id="release">Space · 제동 해제</button>
</div>

<h3>신호체계</h3>
<div class="signal-grid">
<button id="modeATC" class="active">ATC</button>
<div class="signal-ats-col">
<button id="modeATS">ATS</button>
<button id="ackButton" class="warn">ACK</button>
</div>
<button id="modeATP">ATP</button>
</div>
<p class="muted" id="signalStatusText">현재 신호모드: ATC · ATS 경보 확인(ACK) 대기 상태 없음</p>

<h3>역행 / 제동 노치</h3>
<div class="row">
<button data-notch="P1">P1</button><button data-notch="P2">P2</button><button data-notch="P3">P3</button><button data-notch="P4">P4</button><button data-notch="P5">P5</button><button data-notch="N">N</button>
<button data-notch="B1">B1</button><button data-notch="B2">B2</button><button data-notch="B3">B3</button><button data-notch="B4">B4</button><button data-notch="B5">B5</button>
</div>
<p class="muted" id="controlKeyGuide">P5: +1.8 km/h/s · B5: −1.8 km/h/s · O: 프로판 · P: 환원기 · I: 디젤 · Space: 경계</p>
</section>

<section class="panel s4">
<h2>추월 모드 · 앞앞차 기준</h2>
<button id="overtake" class="warn">추월 모드 OFF</button>
<label for="baseTrain">기준 열차</label><select id="baseTrain" style="width:100%"></select>
<div class="g2" style="margin-top:8px">
<div class="stat"><small>앞앞차</small><strong id="frontFront">미검출</strong></div>
<div class="stat"><small>간격</small><strong id="gap">- km</strong></div>
<div class="stat"><small>목표 간격</small><strong id="gapSetting">2.0 km</strong></div>
<div class="stat"><small>간격 제어</small><strong id="gapStatus">대기</strong></div>
</div>
<label for="gapInput">목표 간격 (km)</label>
<div class="row"><input id="gapInput" type="number" min=".5" max="20" step=".5" value="2"><button id="setGap">적용</button></div>
<p id="autoExplanation" class="muted">추월 모드 OFF</p>
<div class="stat"><small>목표 제한속도</small><strong id="autoLimit">330 km/h</strong></div>
</section>

<section class="panel s12">
<h2>노선 및 열차 위치</h2><div class="track" id="track"><div class="rail"></div><div id="trackMarks"></div></div>
<div class="row between" id="trackTerminals"><span class="muted">서울 0 km</span><span class="muted">부산센텀 442.2 km</span></div>
</section>

<section class="panel s6">
<h2>안전 · 경계장치</h2>
<div class="g2">
<div class="stat"><small>감속 예고</small><strong id="speedWarning" class="good">정상</strong></div>
<div class="stat"><small>속도 초과</small><strong id="overspeed" class="good">정상</strong></div>
<div class="stat"><small>경계장치</small><strong id="vigilance" class="good">정상</strong></div>
<div class="stat"><small>비상제동</small><strong id="emergencyStatus">해제</strong></div>
</div>
<p class="muted">구간 제한속도를 10초 넘게 초과하면 경고음이 울리고, 14초 안에 감속하지 않으면 구간 제한속도까지만 비상제동합니다. 차량 제한속도까지는 주행할 수 있습니다.</p>
<p class="muted">55초 동안 입력이 없으면 경고음이 10번(14초) 울리고, 응답이 없으면 비상제동합니다. 제동 해제: Space</p>
<button id="pedal">Space · 경계 페달</button> <span id="pedalTime" class="muted">입력 대기</span>
</section>

<section class="panel s6">
<h2>진로 · 출입문</h2>
<div class="g3"><button id="turnL">4 · 좌측</button><button id="turnS" class="active">5 · 직진</button><button id="turnR">6 · 우측</button></div>
<p>현재 진로: <strong id="turnout">직진</strong></p><hr>
<div class="g2">
<div class="stat"><strong>좌측 출입문</strong><p id="leftStatus" class="muted">닫힘 · 허가 없음</p><button id="permitL">2 · 허가</button> <button id="leftDoor">W · 문</button></div>
<div class="stat"><strong>우측 출입문</strong><p id="rightStatus" class="muted">닫힘 · 허가 없음</p><button id="permitR">3 · 허가</button> <button id="rightDoor">E · 문</button></div>
</div>
<p class="muted">주행 중에는 출입문을 열 수 없습니다.</p>
</section>

<section class="panel s6">
<h2 id="timetableTitle">시간표 · ERR 001</h2>
<p class="muted">시계는 기기 시각, 색상은 역별 운행 진행 상태를 표시합니다.</p>
<div class="scroll"><table><thead><tr><th>역</th><th>도착</th><th>출발</th><th>거리</th><th>상태</th></tr></thead><tbody id="timetable"></tbody></table></div>
</section>

<section class="panel s6">
<h2>다른 KTX 운행 현황</h2>
<div class="scroll"><table><thead><tr><th>열차</th><th>상태</th><th>위치</th><th>속도</th><th>ERR와 거리</th></tr></thead><tbody id="otherTrains"></tbody></table></div>
<p class="muted">일반 KTX 최고 300km/h · 가감속 1km/h/s</p>
</section>
<section class="panel s12"><h2>운행 기록</h2><div id="log" class="log"></div></section>
<section class="panel s12">
<h2>시작 지점 입력</h2>
<p class="muted">원하는 역을 고르거나 km를 직접 입력한 뒤 적용하면 열차가 그 지점으로 이동합니다. (주행 중에도 가능하며 속도와 노치는 그대로 유지됩니다)</p>
<div class="g3">
<div><label for="startStationSelect">시작 역</label><select id="startStationSelect" style="width:100%"></select></div>
<div><label for="startKmInput">또는 위치 직접 입력 (km)</label><input id="startKmInput" type="number" min="0" step="0.1" value="0"></div>
<div><label>&nbsp;</label><button id="applyStart" class="active" style="width:100%">시작 지점 적용</button></div>
</div>
</section>
</main>

<script>
"use strict";
const $=id=>document.getElementById(id);
const DAY=86400;

let userTrainType = "ERR";
let userTrainNo = "001";
let userTrainId = "ERR 001";
let maxLimitSpeed = 330;

let speed=0,distance=0,direction=0,power=0;
let vcb=false, pantograph=false, dieselEngine=false;
let propaneSecLeft = 72000;

let signalMode = "ATC";
let atsAckPending = false;

let emergency=false,leftDoor=false,rightDoor=false,allowL=false,allowR=false;
let turnout="직진",stationIndex=0,arrived=false;
let lastFrame=performance.now(),vigilanceLast=performance.now(),warningStart=null;
let overtakeMode=false,targetGap=2,targetSpeed=330,notchLabel="N";
let ebToLimit=false,overStart=null,overWarnStart=null,overBeepCount=0;
const trains=[],heldKeys=new Set();

let audioCtx = null;
function initAudio() {
 if (!audioCtx) {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
 }
 if (audioCtx.state === 'suspended') {
  audioCtx.resume();
 }
}

const routes = {
 gyeongbu: {
  name: "경부선",
  startName: "서울",
  endName: "부산센텀",
  len: 442.2,
  startHour: 5,
  startMinute: 0,
  stations: [
   {name:"서울",km:0,limit:220,arr:4*3600+50*60,dep:5*3600},
   {name:"영등포",km:9.1,limit:220,arr:5*3600+8*60,dep:5*3600+10*60},
   {name:"안양",km:23.9,limit:330,arr:5*3600+20*60,dep:5*3600+22*60},
   {name:"수원",km:41.5,limit:330,arr:5*3600+34*60,dep:5*3600+37*60},
   {name:"오산",km:55.0,limit:330,arr:5*3600+47*60,dep:5*3600+49*60},
   {name:"평택",km:75.0,limit:330,arr:6*3600+2*60,dep:6*3600+4*60},
   {name:"천안",km:96.6,limit:330,arr:6*3600+18*60,dep:6*3600+21*60},
   {name:"대전",km:166.3,limit:330,arr:7*3600+0*60,dep:7*3600+5*60},
   {name:"옥천",km:181.4,limit:330,arr:7*3600+16*60,dep:7*3600+18*60},
   {name:"영동",km:211.6,limit:330,arr:7*3600+38*60,dep:7*3600+40*60},
   {name:"황간",km:226.2,limit:330,arr:7*3600+50*60,dep:7*3600+52*60},
   {name:"추풍령",km:234.7,limit:330,arr:7*3600+58*60,dep:8*3600+0*60},
   {name:"김천",km:253.8,limit:330,arr:8*3600+13*60,dep:8*3600+15*60},
   {name:"구미",km:276.7,limit:330,arr:8*3600+30*60,dep:8*3600+33*60},
   {name:"왜관",km:296.7,limit:330,arr:8*3600+47*60,dep:8*3600+49*60},
   {name:"신동",km:306.3,limit:330,arr:8*3600+55*60,dep:8*3600+57*60},
   {name:"대구",km:323.1,limit:330,arr:9*3600+9*60,dep:9*3600+11*60},
   {name:"동대구",km:326.3,limit:330,arr:9*3600+15*60,dep:9*3600+20*60},
   {name:"하양",km:340.3,limit:330,arr:9*3600+30*60,dep:9*3600+32*60},
   {name:"영천",km:359.3,limit:330,arr:9*3600+45*60,dep:9*3600+47*60},
   {name:"아화",km:374.0,limit:330,arr:9*3600+57*60,dep:9*3600+59*60},
   {name:"경주",km:388.0,limit:270,arr:10*3600+10*60,dep:10*3600+13*60},
   {name:"북울산",km:409.0,limit:270,arr:10*3600+28*60,dep:10*3600+30*60},
   {name:"울산시내(태화강)",km:418.7,limit:270,arr:10*3600+38*60,dep:10*3600+41*60},
   {name:"신해운대",km:435.0,limit:270,arr:10*3600+53*60,dep:10*3600+55*60},
   {name:"부산센텀",km:442.2,limit:270,arr:11*3600+0*60,dep:11*3600+30*60}
  ],
  majorMarks: [{n:"서울",k:0},{n:"수원",k:41.5},{n:"대전",k:166.3},{n:"동대구",k:326.3},{n:"경주",k:388.0},{n:"부산센텀",k:442.2}]
 },
 honam: {
  name: "호남선",
  startName: "서울",
  endName: "목포",
  len: 373.8,
  startHour: 5,
  startMinute: 10,
  stations: [
   {name:"서울",km:0,limit:170,arr:"",dep:5*3600+15*60},
   {name:"용산",km:3.2,limit:170,arr:5*3600+20*60,dep:5*3600+22*60},
   {name:"영등포",km:9.1,limit:170,arr:5*3600+20*60,dep:5*3600+22*60},
   {name:"광명",km:17.7,limit:330,arr:5*3600+32*60,dep:5*3600+35*60},
   {name:"오송",km:132.6,limit:330,arr:6*3600+18*60,dep:6*3600+21*60},
   {name:"공주",km:164.8,limit:330,arr:6*3600+32*60,dep:6*3600+35*60},
   {name:"익산",km:208.6,limit:330,arr:6*3600+51*60,dep:6*3600+56*60},
   {name:"정읍",km:254.0,limit:330,arr:7*3600+15*60,dep:7*3600+18*60},
   {name:"광주송정",km:307.0,limit:330,arr:7*3600+38*60,dep:7*3600+43*60},
   {name:"나주",km:326.0,limit:330,arr:7*3600+53*60,dep:7*3600+56*60},
   {name:"목포",km:373.8,limit:330,arr:8*3600+18*60,dep:8*3600+48*60}
  ],
  majorMarks: [{n:"서울",k:0},{n:"광명",k:17.7},{n:"오송",k:132.6},{n:"익산",k:208.6},{n:"광주송정",k:307.0},{n:"목포",k:373.8}]
 },
 jeolla: {
  name: "전라선",
  startName: "서울",
  endName: "여수엑스포",
  len: 389.0,
  startHour: 5,
  startMinute: 15,
  stations: [
   {name:"서울",km:0,limit:170,arr:"",dep:5*3600+15*60},
   {name:"용산",km:3.2,limit:170,arr:5*3600+20*60,dep:5*3600+22*60},
   {name:"영등포",km:9.1,limit:170,arr:5*3600+20*60,dep:5*3600+22*60},
   {name:"광명",km:17.7,limit:330,arr:5*3600+32*60,dep:5*3600+35*60},
   {name:"오송",km:132.6,limit:330,arr:6*3600+23*60,dep:6*3600+26*60},
   {name:"익산",km:208.6,limit:330,arr:6*3600+56*60,dep:7*3600+1*60},
   {name:"전주",km:234.1,limit:330,arr:7*3600+15*60,dep:7*3600+20*60},
   {name:"남원",km:288.1,limit:330,arr:7*3600+47*60,dep:7*3600+50*60},
   {name:"곡성",km:305.7,limit:330,arr:8*3600+0*60,dep:8*3600+3*60},
   {name:"순천",km:338.9,limit:330,arr:8*3600+22*60,dep:8*3600+27*60},
   {name:"여천",km:377.9,limit:330,arr:8*3600+47*60,dep:8*3600+50*60},
   {name:"여수엑스포",km:389.0,limit:330,arr:9*3600+0*60,dep:9*3600+30*60}
  ],
  majorMarks: [{n:"서울",k:0},{n:"용산",k:3.2},{n:"오송",k:132.6},{n:"익산",k:208.6},{n:"전주",k:234.1},{n:"순천",k:338.9},{n:"여수엑스포",k:389.0}]
 },
 gyeongjeon: {
  name: "경전선",
  startName: "서울",
  endName: "진주",
  len: 452.0,
  startHour: 5,
  startMinute: 20,
  stations: [
   {name:"서울",km:0,limit:170,arr:"",dep:5*3600+20*60},
   {name:"광명",km:17,limit:330,arr:5*3600+37*60,dep:5*3600+40*60},
   {name:"천안아산",km:96.5,limit:330,arr:6*3600+10*60,dep:6*3600+13*60},
   {name:"오송",km:131.5,limit:330,arr:6*3600+30*60,dep:6*3600+33*60},
   {name:"대전",km:166.3,limit:330,arr:6*3600+50*60,dep:6*3600+55*60},
   {name:"동대구",km:293.1,limit:330,arr:7*3600+40*60,dep:7*3600+45*60},
   {name:"밀양",km:381.6,limit:330,arr:8*3600+23*60,dep:8*3600+28*60},
   {name:"창원중앙",km:417.2,limit:330,arr:8*3600+50*60,dep:8*3600+53*60},
   {name:"창원",km:420.8,limit:330,arr:8*3600+56*60,dep:8*3600+59*60},
   {name:"마산",km:426.4,limit:330,arr:9*3600+8*60,dep:9*3600+13*60},
   {name:"진주",km:452.0,limit:330,arr:9*3600+32*60,dep:10*3600}
  ],
  majorMarks: [{n:"서울",k:0},{n:"대전",k:166.3},{n:"동대구",k:293.1},{n:"밀양",k:381.6},{n:"마산",k:426.4},{n:"진주",k:452.0}]
 },
 donghae: {
  name: "동해선",
  startName: "서울",
  endName: "포항",
  len: 365.0,
  startHour: 5,
  startMinute: 25,
  stations: [
   {name:"서울",km:0,limit:330,arr:"",dep:5*3600+25*60},
   {name:"광명",km:17,limit:330,arr:5*3600+42*60,dep:5*3600+45*60},
   {name:"천안아산",km:96.5,limit:330,arr:6*3600+15*60,dep:6*3600+18*60},
   {name:"오송",km:131.5,limit:330,arr:6*3600+35*60,dep:6*3600+38*60},
   {name:"대전",km:166.3,limit:330,arr:6*3600+55*60,dep:7*3600+0*60},
   {name:"동대구",km:293.1,limit:330,arr:7*3600+45*60,dep:7*3600+50*60},
   {name:"서경주",km:342.3,limit:330,arr:8*3600+20*60,dep:8*3600+23*60},
   {name:"포항",km:365.0,limit:330,arr:8*3600+40*60,dep:9*3600}
  ],
  majorMarks: [{n:"서울",k:0},{n:"대전",k:166.3},{n:"동대구",k:293.1},{n:"포항",k:365.0}]
 },
 yangyang: {
  name: "양양선",
  startName: "서울",
  endName: "낙산사",
  len: 187.0,
  startHour: 5,
  startMinute: 5,
  stations: [
    {name:"서울", km:0, limit:220, arr:4*3600+55*60, dep:5*3600+5*60},
    {name:"용산", km:3.2, limit:190, arr:5*3600+10*60, dep:5*3600+15*60},
    {name:"청량리", km:15.9, limit:220, arr:5*3600+30*60, dep:5*3600+40*60},
    {name:"덕소", km:33.2, limit:220, arr:6*3600+0*60, dep:6*3600+5*60},
    {name:"마석", km:43.2, limit:270, arr:6*3600+10*60, dep:6*3600+15*60},
    {name:"가평설악", km:59.2, limit:270, arr:6*3600+25*60, dep:6*3600+30*60},
    {name:"춘천조양", km:86.8, limit:270, arr:6*3600+50*60, dep:7*3600},
    {name:"동홍천", km:103.4, limit:270, arr:7*3600+10*60, dep:7*3600+15*60},
    {name:"인제상남", km:145.4, limit:300, arr:7*3600+45*60, dep:7*3600+50*60},
    {name:"양양역KTX", km:181.2, limit:220, arr:8*3600+5*60, dep:8*3600+10*60},
    {name:"낙산사", km:187.0, limit:190, arr:8*3600+35*60, dep:8*3600+40*60}
   ],
   majorMarks: [{n:"서울",k:0},{n:"가평설악",k:59.2},{n:"춘천조양",k:86.8},{n:"동홍천",k:103.4},{n:"낙산사",k:187.0}]
 },
 sokcho: {
  name: "속초선",
  startName: "서울",
  endName: "속초",
  len: 199.0,
  startHour: 5,
  startMinute: 5,
  stations: [
    {name:"서울", km:0, limit:220, arr:4*3600+55*60, dep:5*3600+5*60},
    {name:"용산", km:3.2, limit:190, arr:5*3600+10*60, dep:5*3600+15*60},
    {name:"청량리", km:15.9, limit:220, arr:5*3600+30*60, dep:5*3600+40*60},
    {name:"덕소", km:33.2, limit:220, arr:6*3600+0*60, dep:6*3600+5*60},
    {name:"마석", km:43.2, limit:270, arr:6*3600+10*60, dep:6*3600+15*60},
    {name:"가평설악", km:59.2, limit:270, arr:6*3600+25*60, dep:6*3600+30*60},
    {name:"춘천조양", km:86.8, limit:270, arr:6*3600+50*60, dep:7*3600},
    {name:"동홍천", km:103.4, limit:270, arr:7*3600+10*60, dep:7*3600+15*60},
    {name:"인제상남", km:145.4, limit:300, arr:7*3600+45*60, dep:7*3600+50*60},
    {name:"양양역KTX", km:181.2, limit:220, arr:8*3600+5*60, dep:8*3600+10*60},
    {name:"낙산사", km:187.0, limit:190, arr:8*3600+35*60, dep:8*3600+40*60},
    {name:"속초", km:199.0, limit:190, arr:9*3600, dep:9*3600+20*60}
  ],
  majorMarks: [{n:"서울",k:0},{n:"가평설악",k:59.2},{n:"춘천조양",k:86.8},{n:"동홍천",k:103.4}]
 },
 gangneung: {
  name: "강릉선",
  startName: "서울",
  endName: "강릉",
  len: 228.0,
  startHour: 5,
  startMinute: 5,
  stations: [
    {name:"서울", km:0, limit:220, arr:4*3600+55*60, dep:5*3600+5*60},
    {name:"용산", km:3.2, limit:190, arr:5*3600+10*60, dep:5*3600+15*60},
    {name:"청량리", km:15.9, limit:220, arr:5*3600+30*60, dep:5*3600+40*60},
    {name:"덕소", km:33.2, limit:220, arr:6*3600+0*60, dep:6*3600+5*60},
    {name:"마석", km:43.2, limit:270, arr:6*3600+10*60, dep:6*3600+15*60},
    {name:"가평설악", km:59.2, limit:270, arr:6*3600+25*60, dep:6*3600+30*60},
    {name:"춘천조양", km:86.8, limit:270, arr:6*3600+50*60, dep:7*3600},
    {name:"동홍천", km:103.4, limit:270, arr:7*3600+10*60, dep:7*3600+15*60},
    {name:"인제상남", km:145.4, limit:300, arr:7*3600+45*60, dep:7*3600+50*60},
    {name:"주문진", km:209.2, limit:220, arr:8*3600+10*60, dep:8*3600+20*60},
    {name:"강릉", km:228.0, limit:190, arr:8*3600+50*60, dep:9*3600+10*60}
  ],
  majorMarks: [{n:"서울",k:0},{n:"가평설악",k:59.2},{n:"춘천조양",k:86.8},{n:"동홍천",k:103.4}]
 },
 jungang: {
  name: "중앙선",
  startName: "서울",
  endName: "영천",
  len: 305.9,
  startHour: 5,
  startMinute: 5,
  stations: [
    {name:"서울", km:0, limit:220, arr:4*3600+55*60, dep:5*3600+5*60},
    {name:"용산", km:3.2, limit:190, arr:5*3600+10*60, dep:5*3600+15*60},
    {name:"청량리", km:15.9, limit:220, arr:5*3600+30*60, dep:5*3600+40*60},
    {name:"덕소", km:33.2, limit:220, arr:6*3600+0*60, dep:6*3600+5*60},
    {name:"양평", km:63.8, limit:270, arr:6*3600+20*60, dep:6*3600+25*60},
    {name:"용문", km:70.4, limit:270, arr:6*3600+35*60, dep:6*3600+40*60},
    {name:"서원주", km:95.1, limit:270, arr:7*3600, dep:7*3600+5*60},
    {name:"원주", km:110.6, limit:270, arr:7*3600+15*60, dep:7*3600+20*60},
    {name:"제천", km:138.0, limit:220, arr:7*3600+50*60, dep:8*3600},
    {name:"도담", km:164.4, limit:270, arr:8*3600+30*60, dep:8*3600+35*60},
    {name:"단양", km:180.4, limit:270, arr:8*3600+45*60, dep:8*3600+50*60},
    {name:"영주", km:204.2, limit:270, arr:9*3600+40*60, dep:9*3600+50*60},
    {name:"안동", km:219.4, limit:270, arr:10*3600, dep:10*3600+20*60},
    {name:"의성", km:246.0, limit:270, arr:10*3600+40*60, dep:10*3600+43*60},
    {name:"탑리", km:257.1, limit:170, arr:11*3600, dep:11*3600+3*60},
    {name:"화본", km:273.7, limit:270, arr:11*3600+35*60, dep:11*3600+40*60},
    {name:"신녕", km:288.9, limit:270, arr:12*3600, dep:12*3600+3*60},
    {name:"북영천", km:303.4, limit:270, arr:12*3600+15*60, dep:12*3600+18*60},
    {name:"영천", km:305.9, limit:270, arr:12*3600+25*60, dep:12*3600+45*60}
  ],
  majorMarks: [{n:"서울",k:0},{n:"원주",k:110.6},{n:"도담",k:164.4},{n:"안동",k:219.4},{n:"신녕",k:288.9},{n:"영천",k:305.9}]
 },
 nambu_naeryuk: {
  name: "남부내륙선",
  startName: "서울",
  endName: "거제",
  len: 390.0,
  startHour: 5,
  startMinute: 0,
  stations: [
   {name:"서울",km:0,limit:220,arr:4*3600+50*60,dep:5*3600},
   {name:"영등포",km:9.1,limit:220,arr:5*3600+8*60,dep:5*3600+10*60},
   {name:"안양",km:23.9,limit:330,arr:5*3600+20*60,dep:5*3600+22*60},
   {name:"수원",km:41.5,limit:330,arr:5*3600+34*60,dep:5*3600+37*60},
   {name:"오산",km:55.0,limit:330,arr:5*3600+47*60,dep:5*3600+49*60},
   {name:"평택",km:75.0,limit:330,arr:6*3600+2*60,dep:6*3600+4*60},
   {name:"천안",km:96.6,limit:330,arr:6*3600+18*60,dep:6*3600+21*60},
   {name:"대전",km:166.3,limit:330,arr:7*3600+0*60,dep:7*3600+5*60},
   {name:"옥천",km:181.4,limit:330,arr:7*3600+16*60,dep:7*3600+18*60},
   {name:"영동",km:211.6,limit:330,arr:7*3600+38*60,dep:7*3600+40*60},
   {name:"황간",km:226.2,limit:330,arr:7*3600+50*60,dep:7*3600+52*60},
   {name:"추풍령",km:234.7,limit:330,arr:7*3600+58*60,dep:8*3600+0*60},
   {name:"김천",km:253.8,limit:330,arr:8*3600+13*60,dep:8*3600+15*60},
   {name:"성주",km:268.0,limit:330,arr:8*3600+30*60,dep:8*3600+33*60},
   {name:"합천",km:300.0,limit:330,arr:8*3600+47*60,dep:8*3600+49*60},
   {name:"진주",km:355.0,limit:330,arr:9*3600,dep:9*3600+7*60},
   {name:"고성",km:370.0,limit:330,arr:9*3600+17*60,dep:9*3600+20*60},
   {name:"통영",km:380.0,limit:330,arr:9*3600+30*60,dep:9*3600+32*60},
   {name:"거제",km:390.0,limit:330,arr:9*3600+40*60,dep:10*3600}
  ],
  majorMarks: [{n:"서울",k:0},{n:"수원",k:41.5},{n:"대전",k:166.3},{n:"김천",k:253.8},{n:"진주",k:355.0},{n:"거제",k:390.0}]
 }
};

let currentRouteKey = "gyeongbu";
let activeRoute = routes[currentRouteKey];
let LEN = activeRoute.len;
let stations = activeRoute.stations;

function isHighSpeedTrain(type){
 return ["ERR","KTX","KTX-산천"].includes(type);
}

function isDieselTrain(type){
 return type === "무궁화호 II";
}

function updateTrainTypeAndNo(){
 const sel = $("trainTypeSelect");
 if(sel.value === "CUSTOM"){
  $("customTrainType").style.display = "inline-block";
  userTrainType = $("customTrainType").value.trim() || "열차";
  maxLimitSpeed = 150;
 } else {
  $("customTrainType").style.display = "none";
  userTrainType = sel.value;
  const opt = sel.options[sel.selectedIndex];
  maxLimitSpeed = Number(opt.dataset.speed) || 330;
 }

 userTrainNo = $("trainNoInput").value.trim();
 if(isHighSpeedTrain(userTrainType)){
  if(userTrainNo.length === 4 && userTrainNo.startsWith("0")){
   userTrainNo = userTrainNo.slice(1);
   $("trainNoInput").value = userTrainNo;
  }
 } else {
  if(userTrainNo.length === 3){
   userTrainNo = "1" + userTrainNo;
   $("trainNoInput").value = userTrainNo;
  }
 }

 userTrainId = userTrainType + " " + userTrainNo;
 $("cabinTitle").textContent = "운전실 · " + userTrainId;
 $("timetableTitle").textContent = "시간표 · " + userTrainId;

 if(isDieselTrain(userTrainType)){
  $("powerSysLabel1").textContent = "프로판엔진";
  $("powerSysLabel2").textContent = "환원기";
  $("thirdSysBox").style.display = "block";
  $("dieselButton").style.display = "inline-block";
  $("propaneInfoBox").style.display = "block";

  $("vcbButton").textContent = "O · 프로판엔진";
  $("pantButton").textContent = "P · 환원기";
  $("dieselButton").textContent = "I · 디젤엔진";
  $("controlKeyGuide").textContent = "P5: +1.8 km/h/s · B5: −1.8 km/h/s · O: 프로판 · P: 환원기 · I: 디젤 · Space: 경계";
 } else {
  $("powerSysLabel1").textContent = "VCB";
  $("powerSysLabel2").textContent = "팬터그래프";
  $("thirdSysBox").style.display = "none";
  $("dieselButton").style.display = "none";
  $("propaneInfoBox").style.display = "none";

  $("vcbButton").textContent = "O · VCB";
  $("pantButton").textContent = "P · 팬터그래프";
  $("controlKeyGuide").textContent = "P5: +1.8 km/h/s · B5: −1.8 km/h/s · Space: 경계 페달 · T: 추월 모드";
 }
}

function setSignalMode(mode){
 initAudio();
 signalMode = mode;
 if(mode === "ATS"){
  atsAckPending = true;
  log("신호모드 ATS 전환 · ACK 확인 대기");
 } else {
  atsAckPending = false;
  log("신호모드 " + mode + " 전환");
 }
 render();
}

function pressACK(){
 initAudio();
 if(atsAckPending){
  atsAckPending = false;
  log("ATS 신호 경보 확인(ACK) 완료");
 } else {
  log("ACK 입력 확인 (대기 중인 ATS 경보 없음)");
 }
 render();
}

function saveGameData(){
 updateTrainTypeAndNo();
 const data = {
  userTrainTypeSelect: $("trainTypeSelect").value,
  customTrainTypeVal: $("customTrainType").value,
  userTrainNo,
  userTrainId,
  currentRouteKey,
  speed,
  distance,
  direction,
  power,
  vcb,
  pantograph,
  dieselEngine,
  propaneSecLeft,
  signalMode,
  atsAckPending,
  emergency,
  leftDoor,
  rightDoor,
  allowL,
  allowR,
  turnout,
  stationIndex,
  arrived,
  overtakeMode,
  targetGap,
  notchLabel
 };
 localStorage.setItem("err_save_data", JSON.stringify(data));
 log("게임이 성공적으로 저장되었습니다.");
}

function loadGameData(){
 const saved = localStorage.getItem("err_save_data");
 if(!saved){
  log("저장된 게임 데이터가 없습니다.");
  return;
 }
 try {
  const data = JSON.parse(saved);
  $("trainTypeSelect").value = data.userTrainTypeSelect || "ERR";
  $("customTrainType").value = data.customTrainTypeVal || "";
  $("trainNoInput").value = data.userTrainNo || "001";

  updateTrainTypeAndNo();

  currentRouteKey = data.currentRouteKey;
  activeRoute = routes[currentRouteKey];
  LEN = activeRoute.len;
  stations = activeRoute.stations;
  $("routeSelect").value = currentRouteKey;

  speed = data.speed;
  distance = data.distance;
  direction = data.direction;
  power = data.power;
  vcb = data.vcb;
  pantograph = data.pantograph;
  dieselEngine = data.dieselEngine || false;
  propaneSecLeft = data.propaneSecLeft !== undefined ? data.propaneSecLeft : 72000;
  signalMode = data.signalMode || "ATC";
  atsAckPending = Boolean(data.atsAckPending);
  emergency = data.emergency;
  leftDoor = data.leftDoor;
  rightDoor = data.rightDoor;
  allowL = data.allowL;
  allowR = data.allowR;
  turnout = data.turnout;
  stationIndex = data.stationIndex;
  arrived = data.arrived;
  overtakeMode = data.overtakeMode;
  targetGap = data.targetGap;
  notchLabel = data.notchLabel;

  $("headerSub").textContent = activeRoute.name + " (" + activeRoute.startName + " ~ " + activeRoute.endName + ") · 기기 시각 연동 시뮬레이터";
  document.querySelector("#trackTerminals").innerHTML = `<span class="muted">${activeRoute.startName} 0 km</span><span class="muted">${activeRoute.endName} ${LEN} km</span>`;
  $("gapInput").value = targetGap;

  populateStartSelect();
  $("startKmInput").value=distance;
  initTrains();
  updateTimetable();
  updateOtherTable();
  updateTrack();
  render();
  log("저장된 게임을 불러왔습니다.");
 } catch(e){
  log("저장된 데이터를 불러오는 중 오류가 발생했습니다.");
 }
}

function populateStartSelect(){
 const sel=$("startStationSelect");
 sel.innerHTML="";
 stations.forEach((st,i)=>{
  const o=document.createElement("option");
  o.value=String(i);
  o.textContent=st.name+" ("+st.km+" km · 제한 "+st.limit+" km/h)";
  sel.appendChild(o);
 });
 sel.value="0";
 $("startKmInput").max=LEN;
 $("startKmInput").value=0;
}

function applyStartPoint(km){
 initAudio();
 if(!Number.isFinite(km)||km<0||km>LEN){alert("시작 위치는 0~"+LEN+" km 사이로 입력하세요.");return}
 distance=km;
 arrived=(distance>=LEN);
 stationIndex=0;
 for(let i=0;i<stations.length;i++){if(stations[i].km<=distance)stationIndex=i}
 $("startKmInput").value=km;
 log("시작 지점 설정 · "+km.toFixed(1)+" km (제한속도 "+getSectionSpeedLimit()+" km/h)");
 render();updateTrack();updateTimetable();
}

function changeRoute(key){
 currentRouteKey = key;
 activeRoute = routes[key];
 LEN = activeRoute.len;
 stations = activeRoute.stations;

 if(distance > LEN) distance = LEN;
 arrived = (distance >= LEN);

 stationIndex = 0;
 for(let i=0; i<stations.length; i++){
  if(stations[i].km <= distance) stationIndex = i;
 }

 $("headerSub").textContent = activeRoute.name + " (" + activeRoute.startName + " ~ " + activeRoute.endName + ") · 기기 시각 연동 시뮬레이터";
 document.querySelector("#trackTerminals").innerHTML = `<span class="muted">${activeRoute.startName} 0 km</span><span class="muted">${activeRoute.endName} ${LEN} km</span>`;

 populateStartSelect();
 initTrains();
 updateTimetable();
 updateOtherTable();
 updateTrack();
 render();
 log(activeRoute.name + " 노선으로 변경되었습니다. (현재 제한속도: " + getSectionSpeedLimit() + " km/h)");
}

function playWarningSound() {
 initAudio();
 try {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(880, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.4);
 } catch(e) {}
}

let warningBeepCount = 0;
function stopWarningSound() {}

function deviceSeconds(){
 const d=new Date();
 return d.getHours()*3600+d.getMinutes()*60+d.getSeconds()+d.getMilliseconds()/1000;
}
function deviceTimeText(){
 const d=new Date();
 return [d.getHours(),d.getMinutes(),d.getSeconds()].map(v=>String(v).padStart(2,"0")).join(":");
}
function formatSec(sec){
 if(isNaN(sec)||sec==="")return "-";
 let h=Math.floor(sec/3600), m=Math.floor((sec%3600)/60);
 return String(h).padStart(2,"0")+":"+String(m).padStart(2,"0");
}

function formatDistance(){
 const s = stations.find(st => st.km - distance > -0.001);
 if(s){
  const remain = s.km - distance;
  const totalMm = Math.round(distance * 1e6);
  const km = Math.floor(totalMm / 1e6);
  const m  = Math.floor((totalMm % 1e6) / 1000);
  const mm = totalMm % 1000;
  if(Math.abs(remain) <= 0.001){
   return km + "km " + m + "m " + mm + "mm";
  }
  if(remain > 0 && remain <= 1){
   return km + "km " + m + "m";
  }
 }
 return distance.toFixed(1) + " km";
}

function syncClock(){$("clock").textContent=deviceTimeText()}
function log(msg){
 const el=document.createElement("div");
 el.textContent="["+deviceTimeText()+"] "+msg;
 $("log").prepend(el);
 while($("log").children.length>100)$("log").lastChild.remove();
}

function getSectionSpeedLimit(){
 let sectionLimit = maxLimitSpeed;
 for(let i = 0; i < stations.length; i++){
  if(distance + 0.02 >= stations[i].km && typeof stations[i].limit === "number"){
   sectionLimit = stations[i].limit;
  }
 }
 return sectionLimit;
}

function currentLimit(){return getSectionSpeedLimit();}

function currentStationName(){
 let result=stations[0].name;
 for(const s of stations)if(s.km<=distance+.02)result=s.name;
 return result;
}
function nextStationIndex(){return stations.findIndex(s=>s.km>distance+.02)}

function checkPowerReady(){
 if(isDieselTrain(userTrainType)){
  return vcb && pantograph && dieselEngine && propaneSecLeft > 0;
 }
 return vcb && pantograph;
}

function setNotch(v){
 initAudio();
 if(emergency&&!v.startsWith("B")&&v!=="N")return;
 if(/^P[1-5]$/.test(v)){
  if(!checkPowerReady()||direction===0){
   power=0;notchLabel="N";
   let msg = isDieselTrain(userTrainType) ? "역행 불가: 방향·프로판엔진(O)·환원기(P)·디젤엔진(I) 및 가스 잔량 확인" : "역행 불가: 방향·VCB·팬터그래프 확인";
   log(msg);
   render();return;
  }
  power=Number(v.slice(1));notchLabel=v;emergency=false;
 }else if(/^B[1-5]$/.test(v)){
  power=-Number(v.slice(1));notchLabel=v;
 }else{power=0;notchLabel="N";}
 render();
}

function setDirection(d){
 initAudio();
 if(speed>.1){log("정차 후 방향 변경 필요");return}
 direction=d;log(d===1?"전진 설정":"후진 설정");render();
}

function applyEmergency(){
 initAudio();
 emergency=true;ebToLimit=false;power=-5;notchLabel="EB";
 stopWarningSound();
 log("비상제동 작동");
 render();
}

function releaseBrake(){
 initAudio();
 emergency=false;ebToLimit=false;overStart=null;overWarnStart=null;power=0;notchLabel="N";warningStart=null;warningBeepCount=0;vigilanceLast=performance.now();log("비상제동 해제");render();
}

function toggleVCB(){
 initAudio();
 vcb=!vcb;
 if(!vcb){power=0;notchLabel="N"}
 let msg = isDieselTrain(userTrainType) ? ("프로판엔진 " + (vcb ? "ON" : "OFF")) : ("VCB " + (vcb ? "ON" : "OFF"));
 log(msg);
 render();
}

function togglePantograph(){
 initAudio();
 pantograph=!pantograph;
 if(!pantograph){power=0;notchLabel="N"}
 let msg = isDieselTrain(userTrainType) ? ("환원기 " + (pantograph ? "ON" : "OFF")) : ("팬터그래프 " + (pantograph ? "상승" : "내림"));
 log(msg);
 render();
}

function toggleDiesel(){
 initAudio();
 dieselEngine=!dieselEngine;
 if(!dieselEngine){power=0;notchLabel="N"}
 log("디젤엔진 " + (dieselEngine ? "ON" : "OFF"));
 render();
}

function setTurnout(v){initAudio();turnout=v;render();log("진로 설정: "+v)}
function togglePermission(side){
 initAudio();
 if(side==="L"){allowL=!allowL;if(!allowL)leftDoor=false}
 else{allowR=!allowR;if(!allowR)rightDoor=false}
 render();
}
function toggleDoor(side){
 initAudio();
 if(speed>.1){log("주행 중 출입문 조작 불가");return}
 if(side==="L"){
  if(!allowL){log("좌측 출입문 허가가 필요합니다");return}
  leftDoor=!leftDoor;
 }else{
  if(!allowR){log("우측 출입문 허가가 필요합니다");return}
  rightDoor=!rightDoor;
 }
 log((side==="L"?"좌측":"우측")+" 출입문 "+((side==="L"?leftDoor:rightDoor)?"열림":"닫힘"));render();
}

function initTrains(){
 trains.length = 0;
 $("baseTrain").innerHTML = "";
 const baseStartSec = activeRoute.startHour * 3600 + activeRoute.startMinute * 60;
 for(let n=1;n<=109;n+=2){
  const id="KTX"+String(n).padStart(3,"0");
  trains.push({id,km:-1,speed:0,active:false,departure:baseStartSec+((n-1)/2)*1200});
  const opt=document.createElement("option");opt.value=id;opt.textContent=id;
  $("baseTrain").appendChild(opt);
 }
 $("baseTrain").value="KTX001";
}

function getTrainState(t, nowSec){
 let elapsed=(nowSec-t.departure+DAY)%DAY;
 if(elapsed<0 || elapsed>60000) return {active:false, km:-1, speed:0};

 let currentT=0;
 for(let i=0; i<stations.length-1; i++){
  let startKm=stations[i].km;
  let endKm=stations[i+1].km;
  let dist=endKm - startKm;

  let sName = stations[i].name;
  let isLongStop = (sName==="대전" || sName==="동대구" || sName==="익산" || sName==="광주송정" || sName==="전주" || sName==="순천" || sName==="밀양" || sName==="마산");
  let stopTime = (i===0)?0:(isLongStop?300:180);

  let a=1.0;
  let maxSpd = Math.min(300, typeof stations[i].limit === "number" ? stations[i].limit : 300);
  let vPeak=Math.min(maxSpd, Math.sqrt(dist * a * 3600));

  let accelTime=vPeak / a;
  let accelDist=0.5 * a * (accelTime * accelTime) / 3600;
  let decelTime=vPeak / a;
  let decelDist=0.5 * a * (decelTime * decelTime) / 3600;

  let cruiseDist=Math.max(0, dist - accelDist - decelDist);
  let cruiseTime=cruiseDist / (vPeak / 3600);

  let sectionTime=accelTime + cruiseTime + decelTime + stopTime;

  if(elapsed >= currentT && elapsed < currentT + sectionTime){
   let relT=elapsed - currentT;
   let curSpd=0; let currentKm=startKm;

   if(relT < accelTime){
    curSpd=relT * a;
    currentKm=startKm + 0.5 * a * (relT * relT) / 3600;
   }else if(relT < accelTime + cruiseTime){
    curSpd=vPeak;
    currentKm=startKm + accelDist + (relT - accelTime) * (vPeak / 3600);
   }else if(relT < accelTime + cruiseTime + decelTime){
    let dt=relT - (accelTime + cruiseTime);
    curSpd=Math.max(0, vPeak - dt * a);
    currentKm=endKm - decelDist + curSpd * (dt / 3600) + 0.5 * a * (dt * dt) / 3600;
   }else{
    curSpd=0;
    currentKm=endKm;
   }
   return {active:true, km:currentKm, speed:curSpd};
  }
  currentT += sectionTime;
 }
 if(elapsed >= currentT) return {active:true, km:LEN, speed:0};
 return {active:false, km:-1, speed:0};
}

function updateOtherTrains(){
 const now=deviceSeconds();
 for(const t of trains){
  const st=getTrainState(t, now);
  t.active=st.active; t.km=st.km; t.speed=st.speed;
 }
}

function getTrain(id){return trains.find(t=>t.id===id)}
function getAheadAhead(){
 const base=getTrain($("baseTrain").value);
 if(!base||!base.active)return {base,front:null,gap:null};
 const ahead=trains.filter(t=>t.active&&t.id!==base.id&&t.km>base.km).sort((a,b)=>a.km-b.km);
 const front=ahead[1]||ahead[0]||null;
 return {base,front,gap:front?front.km-distance:null};
}

function calculateTargetSpeed(){
 const limit=getSectionSpeedLimit();
 if(!overtakeMode){
  $("autoExplanation").textContent="추월 모드 OFF · 수동 운전";
  $("autoLimit").textContent=limit+" km/h";return limit;
 }
 const info=getAheadAhead();
 if(!info.front){
  $("autoExplanation").textContent="앞앞차 미검출 · 제한속도 적용";
  $("autoLimit").textContent=limit+" km/h";return limit;
 }
 const g=info.gap;let allowed=limit;
 if(g<=.2)allowed=0;
 else if(g<targetGap*.5)allowed=Math.min(limit,60);
 else if(g<targetGap*.75)allowed=Math.min(limit,120);
 else if(g<targetGap)allowed=Math.min(limit,180);
 else if(g<targetGap+1)allowed=Math.min(limit,260);
 $("autoExplanation").textContent=info.front.id+" 기준 · 간격 "+g.toFixed(2)+" km";
 $("autoLimit").textContent=Math.round(allowed)+" km/h";
 return allowed;
}

function updateTimetable(){
 const body=$("timetable");body.innerHTML="";
 stations.forEach((s,i)=>{
  let state,cls;
  if(arrived || distance > s.km + 0.15){
   state="운행 완료"; cls="completed";
  }else if(Math.abs(distance - s.km) <= 0.15){
   if(i === 0 && distance === 0 && speed === 0){
    state="운행 전"; cls="pending";
   } else {
    state="운행 중"; cls="running";
   }
  }else if(distance > s.km){
   state="운행 완료"; cls="completed";
  }else{
   state="운행 전"; cls="pending";
  }
  const tr=document.createElement("tr");tr.className=cls;
  [s.name, formatSec(s.arr), formatSec(s.dep), s.km.toFixed(1)+" km", state].forEach(v=>{
   const td=document.createElement("td");td.textContent=v;tr.appendChild(td);
  });
  body.appendChild(tr);
 });
}

function updateOtherTable(){
 const body=$("otherTrains");body.innerHTML="";
 const now=deviceSeconds();
 for(const t of trains){
  const st=getTrainState(t, now);
  let actualStatus, cls;
  if(st.km >= LEN - 0.1){
   actualStatus="운행 완료"; cls="completed";
  }else if(st.active){
   actualStatus="운행 중"; cls="running";
  }else if(now < t.departure){
   actualStatus="운행 전"; cls="pending";
  }else{
   actualStatus="운행 완료"; cls="completed";
  }

  const row=document.createElement("tr");
  row.className=cls;
  const vals=[t.id, actualStatus, st.active?st.km.toFixed(1)+" km":"-", st.active?Math.round(st.speed)+" km/h":"-",
   st.active?((st.km-distance>=0?"+":"")+(st.km-distance).toFixed(1)+" km"):"-"];
  vals.forEach(v=>{const td=document.createElement("td");td.textContent=v;row.appendChild(td)});
  body.appendChild(row);
 }
}

function updateTrack(){
 const box=$("trackMarks");box.innerHTML="";
 activeRoute.majorMarks.forEach(p=>{
  const l=document.createElement("div");l.className="tracklabel";l.style.left=p.k/LEN*100+"%";l.textContent=p.n;box.appendChild(l);
 });
 const u=document.createElement("div");u.className="mark user";u.style.left=Math.max(0,Math.min(100,distance/LEN*100))+"%";u.title=userTrainId;box.appendChild(u);
 trains.filter(t=>t.km >= 0 && t.km <= LEN).forEach(t=>{
  const m=document.createElement("div");m.className="mark";m.style.left=t.km/LEN*100+"%";m.title=t.id;box.appendChild(m);
 });
 const info=getAheadAhead();
 if(overtakeMode&&info.front){
  const m=document.createElement("div");m.className="mark target";m.style.left=info.front.km/LEN*100+"%";m.title="앞앞차";box.appendChild(m);
 }
}

function render(){
 updateTrainTypeAndNo();
 const secLimit = getSectionSpeedLimit();
 const ni = nextStationIndex();
 const nextLimit = ni >= 0 && typeof stations[ni].limit === "number"
  ? stations[ni].limit
  : secLimit;
 const distToNext = ni >= 0 ? stations[ni].km - distance : Infinity;
 const warnSpeed = nextLimit < secLimit && distToNext <= 3;

 $("modeATC").classList.toggle("active", signalMode === "ATC");
 $("modeATS").classList.toggle("active", signalMode === "ATS");
 $("modeATP").classList.toggle("active", signalMode === "ATP");
 $("ackButton").classList.toggle("active", !atsAckPending && signalMode === "ATS");
 $("signalStatusText").textContent =
  "현재 신호모드: " + signalMode + " · " +
  (signalMode === "ATS"
   ? (atsAckPending ? "ATS 경보 확인(ACK) 필요" : "ATS 경보 확인 완료")
   : "ATS 경보 확인(ACK) 대기 상태 없음");

 $("speed").textContent=Math.round(speed);
 $("speedbar").style.width=Math.min(100,speed/maxLimitSpeed*100)+"%";
 $("distance").textContent=formatDistance();
 $("station").textContent=currentStationName();
 $("next").textContent=ni<0?"종착역":stations[ni].name;
 $("notch").textContent=notchLabel;
 $("limit").textContent=secLimit + " km/h";
 $("vehLimit").textContent=maxLimitSpeed + " km/h";

 if(isDieselTrain(userTrainType)){
  $("vcb").textContent=vcb?"ON":"OFF";
  $("pant").textContent=pantograph?"ON":"OFF";
  $("diesel").textContent=dieselEngine?"ON":"OFF";

  let h = Math.floor(propaneSecLeft / 3600);
  let m = Math.floor((propaneSecLeft % 3600) / 60);
  let s = Math.floor(propaneSecLeft % 60);
  let pct = (propaneSecLeft / 72000 * 100).toFixed(1);
  $("propaneTime").textContent = `${h}시간 ${String(m).padStart(2,'0')}분 ${String(s).padStart(2,'0')}초 (${pct}%)`;
 } else {
  $("vcb").textContent=vcb?"ON":"OFF";
  $("pant").textContent=pantograph?"상승":"하강";
 }

 $("status").textContent=arrived?"운행 완료":emergency?"비상제동":speed>.1?"주행":"정차";
 $("turnout").textContent=turnout;
 $("leftStatus").textContent=(leftDoor?"열림":"닫힘")+" · "+(allowL?"허가":"허가 없음");
 $("rightStatus").textContent=(rightDoor?"열림":"닫힘")+" · "+(allowR?"허가":"허가 없음");
 $("permitL").classList.toggle("active",allowL);$("permitR").classList.toggle("active",allowR);
 $("turnL").classList.toggle("active",turnout==="좌측");$("turnS").classList.toggle("active",turnout==="직진");$("turnR").classList.toggle("active",turnout==="우측");
 $("overtake").textContent="추월 모드 "+(overtakeMode?"ON":"OFF");$("overtake").classList.toggle("active",overtakeMode);
 $("gapSetting").textContent=targetGap.toFixed(1)+" km";$("emergencyStatus").textContent=emergency?"작동":"해제";
 const over=speed>secLimit+1;$("overspeed").textContent=over?(overStart!==null?"초과 "+Math.floor((performance.now()-overStart)/1000)+"초":"초과"):"정상";$("overspeed").className=over?"bad":"good";
 $("speedWarning").textContent=warnSpeed?`감속 필요 (${nextLimit} km/h)`:"정상";
 $("speedWarning").className=warnSpeed?"warntext":"good";
 $("vigilance").textContent=warningStart!==null?"경고":"정상";$("vigilance").className=warningStart!==null?"bad":"good";
 const info=getAheadAhead();
 $("frontFront").textContent=info.front?info.front.id:"미검출";
 $("gap").textContent=info.gap===null?"- km":info.gap.toFixed(2)+" km";
 $("gapStatus").textContent=!overtakeMode?"대기":!info.front?"기준 열차 대기":info.gap<=targetGap?"간격 조절":"간격 확보";
 syncClock();
}

function passStations(){
 while(stationIndex<stations.length&&distance>=stations[stationIndex].km){
  if(stationIndex===0){stationIndex++;continue}
  const s=stations[stationIndex];
  if(stationIndex===stations.length-1){
   if(distance>=LEN){distance=LEN;speed=0;power=0;notchLabel="N";arrived=true;log(activeRoute.endName+" 도착")}
   break;
  }
  if(overtakeMode){stationIndex++;continue}
  if(distance>s.km+.2){stationIndex++;continue}
  break;
 }
}

function tick(now){
 const dt=Math.min((now-lastFrame)/1000,.1);lastFrame=now;
 syncClock();updateOtherTrains();
 const limit=getSectionSpeedLimit();targetSpeed=calculateTargetSpeed();

 if(isDieselTrain(userTrainType) && (vcb || dieselEngine)){
  propaneSecLeft = Math.max(0, propaneSecLeft - dt);
  if(propaneSecLeft === 0){
   power = 0; notchLabel = "N";
   vcb = false; dieselEngine = false;
   log("프로판 가스 소진 · 엔진 정지");
  }
 }

 let acceleration=0;
 if(emergency)acceleration=-5;
 else if(power>0){
  if(checkPowerReady()&&direction!==0)acceleration=power*0.36;
  else{power=0;notchLabel="N"}
 }else if(power<0)acceleration=power*0.36;

 if(overtakeMode&&!emergency){
  const info=getAheadAhead();
  if(info.front&&info.gap!==null){
   const g=info.gap;
   if(g<=.2)acceleration=Math.min(acceleration,-1.8);
   else if(g<targetGap*.5)acceleration=Math.min(acceleration,-1.4);
   else if(g<targetGap*.75)acceleration=Math.min(acceleration,-.9);
   else if(g<targetGap)acceleration=Math.min(acceleration,-.36);
  }
  if(speed>targetSpeed+1)acceleration=Math.min(acceleration,-1.8);
 }

 if(speed >= maxLimitSpeed && acceleration > 0) acceleration = 0;

 speed = Math.max(0, speed + acceleration * dt);
 if(speed > maxLimitSpeed) speed = maxLimitSpeed;

 if(emergency && ebToLimit && speed <= limit){
  speed = limit;
  emergency = false; ebToLimit = false;
  power = 0; notchLabel = "N";
  overStart = null; overWarnStart = null;
  log("구간 제한속도(" + limit + " km/h) 도달 · 비상제동 해제");
 }

 if(emergency || speed <= limit + 1){
  overStart = null; overWarnStart = null;
 } else {
  const nowMs = performance.now();
  if(overStart === null) overStart = nowMs;
  if(nowMs - overStart >= 10000){
   if(overWarnStart === null){
    overWarnStart = nowMs; overBeepCount = 0;
    log("구간 제한속도 10초 초과 · 경고");
   }
   const ow = nowMs - overWarnStart;
   while(overBeepCount < 10 && ow >= overBeepCount * 1400){playWarningSound();overBeepCount++}
   if(ow >= 14000){
    overStart = null; overWarnStart = null;
    applyEmergency();
    ebToLimit = true;
    log("구간 제한속도 초과 · " + limit + " km/h까지 비상제동");
   }
  }
 }

 if(speed>.05&&direction!==0&&!arrived){distance+=direction*speed/3600*dt;distance=Math.max(0,Math.min(LEN,distance))}
 if(distance>=LEN&&direction===1&&!arrived){distance=LEN;speed=0;power=0;notchLabel="N";arrived=true;log(activeRoute.endName+" 도착")}
 if(distance<=0&&direction===-1){distance=0;speed=0}

 const since=performance.now()-vigilanceLast;
 if(since>55000&&warningStart===null&&!emergency){
  warningStart=performance.now();
  warningBeepCount=0;
  log("경계장치 경고");
 }
 if(warningStart!==null&&!emergency){
  const w=performance.now()-warningStart;
  while(warningBeepCount<10&&w>=warningBeepCount*1400){playWarningSound();warningBeepCount++}
  if(w>=14000){
   warningStart=null;
   applyEmergency();
   log("경계장치 응답 없음 · 비상제동");
  }
 }

 passStations();render();updateTimetable();updateOtherTable();updateTrack();
 requestAnimationFrame(tick);
}

function pedalPress(){
 initAudio();
 if(emergency){releaseBrake();$("pedalTime").textContent="최근 입력: "+deviceTimeText();return}
 vigilanceLast=performance.now();
 warningStart=null;
 stopWarningSound();
 $("pedalTime").textContent="최근 입력: "+deviceTimeText();
}
function toggleOvertake(){initAudio();overtakeMode=!overtakeMode;log("추월 모드 "+(overtakeMode?"ON · 앞앞차 기준":"OFF"));render();updateTrack()}

function notchUp(){
 initAudio();
 if(power < 0){
  setNotch(power === -1 ? "N" : "B" + (Math.abs(power) - 1));
 } else if(power === 0){
  setNotch("P1");
 } else {
  setNotch("P" + Math.min(5, power + 1));
 }
}

function notchDown(){
 initAudio();
 if(power > 0){
  setNotch(power === 1 ? "N" : "P" + (power - 1));
 } else if(power === 0){
  setNotch("B1");
 } else {
  setNotch("B" + Math.min(5, Math.abs(power) + 1));
 }
}

$("routeSelect").addEventListener("change", (e)=>{
 initAudio();
 changeRoute(e.target.value);
});

$("trainTypeSelect").addEventListener("change", ()=>{
 updateTrainTypeAndNo();
 updateTrack();
});

$("customTrainType").addEventListener("input", ()=>{
 updateTrainTypeAndNo();
 updateTrack();
});

$("trainNoInput").addEventListener("input", ()=>{
 updateTrainTypeAndNo();
 updateTrack();
});

$("startStationSelect").addEventListener("change",()=>{
 const st=stations[Number($("startStationSelect").value)];
 if(st)$("startKmInput").value=st.km;
});
$("applyStart").addEventListener("click",()=>applyStartPoint(Number($("startKmInput").value)));
$("saveGame").addEventListener("click", saveGameData);
$("loadGame").addEventListener("click", loadGameData);

$("forward").addEventListener("click",()=>setDirection(1));
$("reverse").addEventListener("click",()=>setDirection(-1));
$("vcbButton").addEventListener("click",toggleVCB);
$("pantButton").addEventListener("click",togglePantograph);
$("dieselButton").addEventListener("click",toggleDiesel);
$("coast").addEventListener("click",()=>setNotch("N"));
$("eb").addEventListener("click",applyEmergency);$("release").addEventListener("click",releaseBrake);
$("modeATC").addEventListener("click",()=>setSignalMode("ATC"));
$("modeATS").addEventListener("click",()=>setSignalMode("ATS"));
$("modeATP").addEventListener("click",()=>setSignalMode("ATP"));
$("ackButton").addEventListener("click",pressACK);
$("turnL").addEventListener("click",()=>setTurnout("좌측"));
$("turnS").addEventListener("click",()=>setTurnout("직진"));
$("turnR").addEventListener("click",()=>setTurnout("우측"));
$("permitL").addEventListener("click",()=>togglePermission("L"));
$("permitR").addEventListener("click",()=>togglePermission("R"));
$("leftDoor").addEventListener("click",()=>toggleDoor("L"));
$("rightDoor").addEventListener("click",()=>toggleDoor("R"));
$("pedal").addEventListener("click",pedalPress);
$("overtake").addEventListener("click",toggleOvertake);
$("setGap").addEventListener("click",()=>{
 initAudio();
 const v=Number($("gapInput").value);
 if(Number.isFinite(v)&&v>=.5&&v<=20){targetGap=v;log("목표 간격 "+v.toFixed(1)+" km");render()}
 else alert("목표 간격은 0.5~20km로 입력하세요.");
});
$("baseTrain").addEventListener("change",()=>{render();updateTrack()});
document.querySelectorAll("[data-notch]").forEach(b=>b.addEventListener("click",()=>setNotch(b.dataset.notch)));
document.addEventListener("keydown",e=>{
 initAudio();
 if(["INPUT","SELECT","TEXTAREA"].includes(document.activeElement.tagName))return;
 if(e.code==="Space"){e.preventDefault();if(!heldKeys.has("Space"))pedalPress();heldKeys.add("Space");return}
 if(e.code==="ArrowUp"||e.code==="ArrowDown"){e.preventDefault(); e.stopPropagation();}
 if(heldKeys.has(e.code))return;heldKeys.add(e.code);
 const k=e.key.toLowerCase();
 if(k==="f")setDirection(1);else if(k==="r")setDirection(-1);
 else if(k==="o")toggleVCB();else if(k==="p")togglePantograph();
 else if(k==="i"&&isDieselTrain(userTrainType))toggleDiesel();
 else if(k==="c")setNotch("N");else if(k==="t")toggleOvertake();
 else if(k==="w")toggleDoor("L");else if(k==="e")toggleDoor("R");
 else if(k==="a")togglePermission("L");else if(k==="d")togglePermission("R");
 else if(k==="4")setTurnout("좌측");else if(k==="5")setTurnout("직진");else if(k==="6")setTurnout("우측");
 else if(e.key==="ArrowUp"){ notchUp(); }
 else if(e.key==="ArrowDown"){ notchDown(); }
});
document.addEventListener("keyup",e=>heldKeys.delete(e.code));
window.addEventListener("blur",()=>heldKeys.clear());

changeRoute("gyeongbu");
log("시뮬레이터 시작 · 신호체계(ATC/ATS/ATP/ACK) 추가 완료");
requestAnimationFrame(tick);
</script>
</body>
</html>
