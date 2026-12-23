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
header h1{font-size:23px;margin:0}
header p{color:var(--muted);margin:5px 0 0}
.route-selector{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
main{max-width:1450px;margin:auto;padding:14px;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:14px;min-width:0}
.s12{grid-column:span 12}.s8{grid-column:span 8}.s6{grid-column:span 6}.s4{grid-column:span 4}
h2{font-size:16px;margin:0 0 12px}
h3{font-size:14px;margin:13px 0 7px}
.muted,small{color:var(--muted)}
.row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.between{justify-content:space-between}
.g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.stat{background:#0d1520;border:1px solid var(--line);padding:10px;border-radius:9px;min-width:0}
.stat small{display:block}
.stat strong{font-size:17px}
.big{font-size:44px;font-weight:800;line-height:1.2}
button,input,select{background:#0b1420;color:var(--text);border:1px solid #41566d;border-radius:7px;padding:9px;font:inherit}
button{cursor:pointer}
button:hover{border-color:var(--blue)}
button.active{background:#174b3a;border-color:var(--green)}
button.danger{border-color:#943947}
button.warn{border-color:#8a5d25}
input[type=number],input[type=text]{width:100%;min-width:60px}
select{max-width:100%}
label{display:block;color:var(--muted);margin:7px 0 4px}
.progress{height:12px;background:#08101a;border-radius:99px;overflow:hidden;border:1px solid var(--line)}
.progress span{display:block;height:100%;background:var(--green);width:0%}
.badge{display:inline-block;padding:3px 8px;border-radius:99px;background:#27364a}
.good{color:var(--green)}
.warntext{color:var(--yellow)}
.bad{color:var(--red)}

/* 제한속도 감소 1km 전 흰색 그대로 점멸만 */
@keyframes blinkLimit {
  0%, 100% { color: #ffffff; opacity: 1; }
  50% { color: #ffffff; opacity: 0.15; }
}
.limit-blink {
  animation: blinkLimit 0.6s infinite;
}
.limit-blink strong, .limit-blink small {
  color: #ffffff !important;
}

.track{height:100px;position:relative;background:linear-gradient(#17283a,#0b121d);border-radius:99px;overflow:hidden;border:1px solid var(--line);margin-top:8px}
.rail{position:absolute;left:0;right:0;top:53%;border-top:3px solid #72869c}
.mark{position:absolute;top:30%;width:12px;height:26px;background:var(--blue);border:2px solid #e7f6ff;border-radius:3px;transform:translateX(-50%)}
.mark.user{background:var(--green)}
.mark.target{background:var(--yellow)}
.neutral-mark{position:absolute;top:46%;height:14px;background:rgba(255,100,116,0.45);border:1px solid var(--red);border-radius:2px;pointer-events:none}
.neutral-mark.ad{background:rgba(255,209,102,0.5);border-color:var(--yellow)}
.neutral-mark.dd{background:rgba(91,185,255,0.5);border-color:var(--blue)}
.tracklabel{position:absolute;top:5px;font-size:11px;color:var(--muted);transform:translateX(-50%);white-space:nowrap}
table{width:100%;border-collapse:collapse;font-size:12px}
th,td{text-align:left;padding:7px 5px;border-bottom:1px solid var(--line);white-space:nowrap}
th{color:var(--muted)}
.scroll{overflow:auto;max-height:310px}
.log{height:145px;overflow:auto;background:#080e16;border:1px solid var(--line);border-radius:8px;padding:8px;font:12px/1.6 monospace}
.log div{border-bottom:1px solid #1b2838;padding:2px}
hr{border:0;border-top:1px solid var(--line);margin:12px 0}
.signal-grid{display:grid;grid-template-columns:repeat(3,minmax(90px,130px));gap:8px;align-items:start}
.signal-ats-col{display:flex;flex-direction:column;gap:8px}

/* 폐색 신호기 2개 (왼쪽: 지금, 오른쪽: 다음) · 등 5개 */
.block-signals-wrap{display:grid;grid-template-columns:repeat(2,minmax(220px,1fr));gap:10px;margin-top:8px}
.block-signal-card{background:#0d1520;border:1px solid var(--line);border-radius:10px;padding:10px;display:flex;align-items:center;gap:12px}
.aspect-mast{background:#070c13;border:1px solid #3c5067;border-radius:9px;padding:6px;display:flex;flex-direction:column;gap:4px;width:36px;flex-shrink:0}
.aspect-lamp{width:22px;height:22px;border-radius:50%;background:#182230;border:1px solid #324459;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;color:#6c7f96}
.aspect-lamp.lit-r{background:var(--red);border-color:#ffd0d6;color:#1b0407;box-shadow:0 0 8px rgba(255,100,116,.7)}
.aspect-lamp.lit-y{background:var(--yellow);border-color:#fff0c2;color:#231800;box-shadow:0 0 8px rgba(255,209,102,.7)}
.aspect-lamp.lit-g{background:var(--green);border-color:#c8ffe5;color:#042014;box-shadow:0 0 8px rgba(71,229,155,.7)}
.aspect-meta strong{display:block;font-size:15px}
.aspect-meta small{display:block;margin-top:2px}

#timetable tr.running,#timetable tr.running td,
#otherTrains tr.running,#otherTrains tr.running td{color:#47e59b}
#timetable tr.completed,#timetable tr.completed td,
#otherTrains tr.completed,#otherTrains tr.completed td{color:#ff6474}
#timetable tr.pending,#timetable tr.pending td,
#otherTrains tr.pending,#otherTrains tr.pending td{color:#ffd166}
#stationTrackTrains tr.own,#stationTrackTrains tr.own td{color:#ffd43b}
#stationTrackTrains tr.other,#stationTrackTrains tr.other td{color:#ff6474}
#stationTrackTrains tr.empty,#stationTrackTrains tr.empty td{color:#47e59b}
@media(max-width:850px){.s8,.s6,.s4{grid-column:span 12}.big{font-size:36px}.block-signals-wrap{grid-template-columns:1fr}}

.station-layout{display:flex;flex-direction:column;gap:8px;overflow-x:auto;padding:14px 12px;background:#0b1420;border:1px solid var(--line);border-radius:9px;min-height:90px}
.track-pattern{display:flex;align-items:center;gap:0;min-width:max-content;padding:12px 10px;font:700 25px/1.4 ui-monospace,monospace;white-space:pre}
.track-symbol{display:inline-block;min-width:10px;text-align:center;color:#39d98a;text-shadow:0 0 5px #39d98a66}
.track-symbol.own{color:#ffd43b;text-shadow:0 0 7px #ffd43b99}
.track-symbol.other{color:#4da3ff;text-shadow:0 0 7px #4da3ff99}
.track-symbol.platform{font-size:23px;line-height:1.05;margin:0 3px 4px;padding:0 7px}
.track-symbol.empty{color:#39d98a}
.station-legend{display:flex;gap:12px;flex-wrap:wrap;margin:8px 0;color:var(--muted)}
.station-legend .legend-empty{color:#39d98a}
.station-legend .legend-own{color:#ffd43b}
.station-legend .legend-other{color:#4da3ff}
.station-legend b{color:var(--text)}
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
<input id="customTrainType" type="text" placeholder="차종 입력" style="width:100px;display:none;">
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
<option value="seoul_line1">서울1호선 (광운대 ~ 영등포)</option>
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
<div class="stat" id="limitBox"><small>현재 구간 제한속도</small><strong id="limit">330 km/h</strong></div>
<div class="stat"><small>차량 제한속도</small><strong id="vehLimit">330 km/h</strong></div>

<div class="stat" id="blockSectionBox" style="grid-column:span 3;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
  <div>
    <small>폐색구간 기준 · 점유 현황 (다중폐색 허용 · 5현시 · 5등)</small>
    <strong id="blockSectionInfo" class="good">고속선계열 복선 · 1500m (1.50 km)</strong>
  </div>
  <span id="blockOccupancyBadge" class="badge">다중폐색 허용 · 전방 0구간 점유</span>
</div>

<div class="stat" id="neutralBox" style="grid-column:span 3;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
  <div>
    <small>다음 절연구간까지 남은 거리 · 구분(A-A/A-D/D-D) · 통과제한속도</small>
    <strong id="neutralDist" class="good">없음</strong>
  </div>
  <span id="neutralState" class="badge">정상</span>
</div>

<div class="stat"><small id="powerSysLabel1">VCB</small><strong id="vcb">OFF</strong></div>
<div class="stat"><small id="powerSysLabel2">팬터그래프</small><strong id="pant">하강</strong></div>
<div class="stat" id="thirdSysBox" style="display:none;"><small id="powerSysLabel3">디젤엔진</small><strong id="diesel">OFF</strong></div>
<div class="stat" id="acdcSysBox" style="display:none;"><small>교직 전원 (AC/DC)</small><strong id="acdcMode" class="good">AC (교류)</strong></div>
<div class="stat"><small>상태</small><strong id="status">정차</strong></div>
</div>

<div id="propaneInfoBox" class="stat" style="display:none;margin-top:8px;">
<small>110MW 3대 배터리 환원 시스템 · 프로판 가스 잔여 운행 가능 시간</small>
<strong id="propaneTime" style="color:var(--green)">20시간 00분 00초 (100.0%)</strong>
</div>

<h3>운전 제어</h3>
<div class="row">
<button id="forward">F · 전진</button>
<button id="reverse">R · 후진</button>
<button id="vcbButton">O · VCB</button>
<button id="pantButton">P · 팬터그래프</button>
<button id="dieselButton" style="display:none;">I · 디젤엔진</button>
<button id="acdcButton" style="display:none;">G · 교직전환 (중립 시)</button>
<button id="coast">C · 타행</button>
<button id="eb" class="danger">비상제동</button>
<button id="release">Space · 제동 해제</button>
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

<h3>폐색 신호기 · 5현시 · 등 5개 (왼쪽: 지금 · 오른쪽: 다음)</h3>
<div class="block-signals-wrap">
  <div class="block-signal-card" id="currentBlockSignalCard">
    <div class="aspect-mast" id="currentSignalMast"></div>
    <div class="aspect-meta">
      <small>현재 폐색 신호기 (지금 · 5등)</small>
      <strong id="currentSignalName" class="good">진행</strong>
      <small id="currentSignalDetail">제한: 설정된 현재 구간 제한속력</small>
    </div>
  </div>
  <div class="block-signal-card" id="nextBlockSignalCard">
    <div class="aspect-mast" id="nextSignalMast"></div>
    <div class="aspect-meta">
      <small>다음 폐색 신호기 (다음 · 5등)</small>
      <strong id="nextSignalName" class="good">진행</strong>
      <small id="nextSignalDetail">제한: 설정된 현재 구간 제한속력</small>
    </div>
  </div>
</div>

<h3>역행 / 제동 노치</h3>
<div class="row">
<button data-notch="P1">P1</button><button data-notch="P2">P2</button><button data-notch="P3">P3</button><button data-notch="P4">P4</button><button data-notch="P5">P5</button>
<button data-notch="N">N</button>
<button data-notch="B1">B1</button><button data-notch="B2">B2</button><button data-notch="B3">B3</button><button data-notch="B4">B4</button><button data-notch="B5">B5</button>
</div>
<p class="muted" id="controlKeyGuide">P5: +1.8 km/h/s · B5: −1.8 km/h/s · Space: 경계 페달 · T: 추월 모드</p>
</section>

<section class="panel s4">
<h2>추월 모드 · 앞앞차 기준</h2>
<button id="overtake" class="warn">추월 모드 OFF</button>
<label for="baseTrain">기준 열차</label>
<select id="baseTrain" style="width:100%"></select>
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
<h2>노선 및 열차 위치</h2>
<div class="track" id="track"><div class="rail"></div><div id="trackMarks"></div></div>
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
<p class="muted">폐색 신호기 5현시(등 5개): 2번째 R = 정지(0 km/h), 2·4번째 Y,Y = 경계(45 km/h), 3번째 Y = 주의(60 km/h), 2·4번째 Y,G = 감속(105 km/h), 4번째 G = 진행(현재 구간 제한속력). 추월 모드 시 폐색을 무시합니다.</p>
<p class="muted">폐색구간 기준은 노선 코드의 단·복선 설정(현재 전 노선 복선)과 차종 계열에 따라 결정됩니다: 광역선계열 복선 200m / 단선 300m, 일반선계열 복선 300m / 단선 500m, 준고속선계열 복선 500m / 단선 1000m, 고속선계열 복선 1500m / 단선 1000m이며 다중폐색을 허용합니다.</p>
<p class="muted">구간 제한속도(절연구간 통과제한속도 포함)를 10초 넘게 초과하면 경고음이 울리고, 14초 안에 감속하지 않으면 제한속도까지만 비상제동합니다.</p>
<p class="muted">절연구간(<strong>A-A</strong> 교-교, <strong>A-D</strong> 교-직, <strong>D-D</strong> 직-직) 통과 시 <strong>N(중립)</strong> 또는 <strong>제동단(B1~B5, EB)</strong>으로 두어야 하며, 지정된 <strong>통과제한속도</strong>를 준수해야 합니다. 두 교직(A-D) 절연구간 사이는 직류구간으로, DC로만 운행하며 이 구간 안에서 AC로 전환하면 차량 고장입니다. 광역선의 <code>AC ↔ DC</code> 교직전환은 자동이 아니라, <strong>중립단(N/제동)을 놓은 상태에서 G키(또는 버튼)</strong>로 직접 하며 절연구간 안이 아니어도 됩니다. 역행(P1~P5) 상태로 절연구간을 통과하거나, 역행 중 교직전환을 하거나, 직류(DC)구간에서(또는 선로 전원과 열차 전원이 맞지 않는 채) 역행하면 차량 고장으로 전역부터 다시 시작합니다. 광역선 외 차종은 교류 전용이라 직류구간에서 역행하면 고장입니다.</p>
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
<p class="muted">일반 KTX 최고 300km/h · 가감속 1km/h/s · 배차간격 30분 · 5현시 폐색 신호 적용(내 차 정지 시 후속 열차 줄줄이 지연)</p>
</section>

<section class="panel s12">
<div class="row between">
<h2>역 구내 선로 배선도 · 도착 열차 배정 (칸 고정)</h2>
<div class="row">
<label for="yardStationSelect" style="margin:0">표시 역</label>
<select id="yardStationSelect"></select>
</div>
</div>
<div class="station-legend">
<span class="legend-empty">초록: 빈 | 선로</span>
<span class="legend-own">노랑: 내가 점유한 | 하나</span>
<span class="legend-other">파랑: 타 열차가 점유한 | 하나</span>
<span id="platformFixedBadge" class="badge">고정 배선 · 승강장 -개 · 일반선로 | -개</span>
</div>
<div id="stationTrackDiagram" class="station-layout" aria-label="역 구내 선로 배선도"></div>
<p id="stationTrackStatus" class="muted">선택한 역 주변 1km 이내의 열차가 선로 칸에 배정되며, 1km 밖으로 빠질 때까지 칸이 고정됩니다.</p>
<div class="scroll"><table><thead><tr><th>배정 순서</th><th>선로 위치</th><th>도착 열차</th><th>상태</th></tr></thead><tbody id="stationTrackTrains"></tbody></table></div>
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

const $ = id => document.getElementById(id);
const DAY = 86400;
const PROPANE_MAX_SEC = 72000;
const SIGNAL_LAMP_COUNT = 5;
const HIGH_SPEED_TYPES = new Set(["ERR", "KTX", "KTX-산천"]);
const SEMI_HIGH_SPEED_TYPES = new Set(["새마을호 II", "무궁화호 II", "통일호 II", "ITX-새마을", "ITX-마음", "ITX-청춘"]);
const METRO_TYPES = new Set([
  "서울광역선",
  "대전광역선",
  "대구광역선",
  "부산광역선",
  "광주광역선",
  "양양속초강릉권역광역선",
  "GTX"
]);
const LONG_STOP_STATIONS = new Set(["대전", "동대구", "익산", "광주송정", "전주", "순천", "밀양", "마산"]);

const PRESET_KEY_MAP = Object.freeze({
  island_2: "| - |",
  side_2: "-||-",
  island_4: "| - || - |", 
  side_island_6: "| - || - || - |",
  pass_side_4: " - |||| - ",
  pass_island_6: "| - |||| - |",
  terminal_8: "| - || - || - ||| - ||| - || - || - |",
  hsr_daejeon: "| - || - || - || - || - |",
  hsr_daegu: "| - || - || - || - || - |", 
  hsr_dongdaegu: "| - || - || - || - || - || - || - |"
});

function resolvePattern(val) {
  const s = String(val || "").trim();
  if (Object.prototype.hasOwnProperty.call(PRESET_KEY_MAP, s)) {
    return PRESET_KEY_MAP[s];
  }
  const drawn = s.replace(/[^|\-! ]/g, "");
  return drawn.trim() ? drawn : PRESET_KEY_MAP.island_4;
}

const defaultStationTrackKeys = Object.freeze({
  "서울": "terminal_8",
  "부산": "terminal_8",
  "부산센텀": "terminal_8",
  "대전": "hsr_daejeon",
  "동대구": "hsr_dongdaegu",
  "기본": "island_4",
  "신호장": "||||"
});

function defaultPlatformKeyFor(stationName) {
  return defaultStationTrackKeys[stationName] || defaultStationTrackKeys["기본"];
}

function makeStation(name, km, limit, arr, dep, platformKey) {
  return {
    name,
    km,
    limit,
    arr,
    dep,
    platform: Object.freeze({ key: platformKey || defaultPlatformKeyFor(name) })
  };
}

const NEUTRAL_KIND_LABEL = Object.freeze({
  "A-A": "A-A (교-교)",
  "A-D": "A-D (교-직)",
  "D-D": "D-D (직-직)"
});

function nsKindLabel(kind) {
  return NEUTRAL_KIND_LABEL[kind] || "A-A (교-교)";
}

const neutralSections = {
  gyeongbu: [
    { start: 18.0, end: 18.025, limit: 220, kind: "A-A", name: "영등포-안양 절연구간" },
    { start: 50.0, end: 50.025, limit: 330, kind: "A-A", name: "수원-오산 절연구간" },
    { start: 65.0, end: 65.025, limit: 330, kind: "A-A", name: "오산-평택 절연구간" },
    { start: 85.0, end: 85.025, limit: 330, kind: "A-A", name: "평택-천안 절연구간" },
    { start: 195.0, end: 195.03, limit: 330, kind: "A-A", name: "옥천-영동 절연구간" },
    { start: 315.0, end: 315.025, limit: 330, kind: "A-A", name: "신동-대구 절연구간" },
    { start: 380.0, end: 380.02, limit: 330, kind: "A-A", name: "아화-경주 절연구간" }
  ],
  honam: [
    { start: 13.0, end: 13.025, limit: 150, kind: "A-A", name: "영등포-광명 절연구간" },
    { start: 80.0, end: 80.025, limit: 330, kind: "A-A", name: "광명-오송 절연구간" },
    { start: 105.0, end: 105.025, limit: 330, kind: "A-A", name: "광명-오송 절연구간" },
    { start: 150.0, end: 150.025, limit: 330, kind: "A-A", name: "오송-공주 절연구간" },
    { start: 230.0, end: 230.025, limit: 330, kind: "A-A", name: "익산-정읍 절연구간" }
  ],
  jeolla: [
    { start: 13.0, end: 13.025, limit: 150, kind: "A-A", name: "영등포-광명 절연구간" },
    { start: 80.0, end: 80.025, limit: 330, kind: "A-A", name: "광명-오송 절연구간" },
    { start: 105.0, end: 105.025, limit: 330, kind: "A-A", name: "광명-오송 절연구간" },
    { start: 220.0, end: 220.025, limit: 330, kind: "A-A", name: "익산-전주 절연구간" },
    { start: 320.0, end: 320.025, limit: 330, kind: "A-A", name: "곡성-순천 절연구간" }
  ],
  gyeongjeon: [
    { start: 80.0, end: 80.025, limit: 330, kind: "A-A", name: "천안아산-오송 절연구간" },
    { start: 105.0, end: 105.025, limit: 330, kind: "A-A", name: "천안아산-오송 절연구간" },
    { start: 150.0, end: 150.025, limit: 330, kind: "A-A", name: "오송-대전 절연구간" },
    { start: 350.0, end: 350.025, limit: 150, kind: "A-A", name: "동대구-밀양 절연구간" }
  ],
  donghae: [
    { start: 80.0, end: 80.025, limit: 330, kind: "A-A", name: "천안아산-오송 절연구간" },
    { start: 105.0, end: 105.025, limit: 330, kind: "A-A", name: "천안아산-오송 절연구간" },
    { start: 150.0, end: 150.025, limit: 160, kind: "A-A", name: "오송-대전 절연구간" },
    { start: 320.0, end: 320.025, limit: 140, kind: "A-A", name: "동대구-서경주 절연구간" }
  ],
  yangyang: [
    { start: 25.0, end: 25.025, limit: 130, kind: "A-A", name: "청량리-덕소 절연구간" },
    { start: 50.0, end: 50.025, limit: 200, kind: "A-A", name: "마석-가평설악 절연구간" },
    { start: 72.0, end: 72.025, limit: 200, kind: "A-A", name: "가평설악-춘천조양 절연구간" },
    { start: 125.0, end: 125.025, limit: 200, kind: "A-A", name: "동홍천-인제상남 절연구간" }
  ],
  sokcho: [
    { start: 25.0, end: 25.025, limit: 130, kind: "A-A", name: "청량리-덕소 절연구간" },
    { start: 50.0, end: 50.025, limit: 200, kind: "A-A", name: "마석-가평설악 절연구간" },
    { start: 72.0, end: 72.025, limit: 200, kind: "A-A", name: "가평설악-춘천조양 절연구간" },
    { start: 125.0, end: 125.025, limit: 200, kind: "A-A", name: "동홍천-인제상남 절연구간" }
  ],
  gangneung: [
    { start: 25.0, end: 25.025, limit: 130, kind: "A-A", name: "청량리-덕소 절연구간" },
    { start: 50.0, end: 50.025, limit: 110, kind: "A-A", name: "마석-가평설악 절연구간" },
    { start: 72.0, end: 72.025, limit: 110, kind: "A-A", name: "가평설악-춘천조양 절연구간" },
    { start: 175.0, end: 175.025, limit: 140, kind: "A-A", name: "인제상남-주문진 절연구간" }
  ],
  jungang: [
    { start: 25.0, end: 25.025, limit: 120, kind: "A-A", name: "청량리-덕소 절연구간" },
    { start: 50.0, end: 50.025, limit: 120, kind: "A-A", name: "덕소-양평 절연구간" },
    { start: 67.0, end: 67.025, limit: 120, kind: "A-A", name: "양평-용문 절연구간" },
    { start: 125.0, end: 125.025, limit: 150, kind: "A-A", name: "원주-제천 절연구간" },
    { start: 169.9, end: 170.01, limit: 140, kind: "A-A", name: "도담-단양 절연구간" },
    { start: 210.0, end: 210.025, limit: 150, kind: "A-A", name: "영주-안동 절연구간" },
    { start: 265.0, end: 265.025, limit: 150, kind: "A-A", name: "탑리-화본 절연구간" }
  ],
  nambu_naeryuk: [
    { start: 18.0, end: 18.025, limit: 120, kind: "A-A", name: "영등포-안양 절연구간" },
    { start: 50.0, end: 50.025, limit: 110, kind: "A-A", name: "수원-오산 절연구간" },
    { start: 65.0, end: 65.025, limit: 110, kind: "A-A", name: "오산-평택 절연구간" },
    { start: 195.0, end: 195.025, limit: 160, kind: "A-A", name: "옥천-영동 절연구간" },
    { start: 325.0, end: 325.025, limit: 150, kind: "A-A", name: "합천-진주 절연구간" }
  ], 
  seoul_line1: [
    { start: 4.669, end: 4.735, limit: 100, kind: "A-D", name: "청량리역 접속 교직전환 절연구간" },
    { start: 14.072, end: 14.138, limit: 100, kind: "A-D", name: "청량리역 접속 교직전환 절연구간" },
    { start: 19.049, end: 19.051, limit: 100, kind: "A-A", name: "노량진-대방 절연구간" }
  ], 
};

/* 노선 코드에서 단·복선(lineType: "double" | "single") 지정 — 현재 전 노선 복선("double") */
const routes = {
  gyeongbu: {
    name: "경부선", lineType: "double", startName: "서울", endName: "부산센텀", len: 442.2, startHour: 5, startMinute: 0,
    stations: [
      makeStation("서울",0,220,4*3600+50*60,5*3600,"terminal_8"),
      makeStation("영등포",9.1,220,5*3600+8*60,5*3600+10*60,"island_4"),
      makeStation("안양",23.9,330,5*3600+20*60,5*3600+22*60,"island_4"),
      makeStation("수원",41.5,330,5*3600+34*60,5*3600+37*60,"side_island_6"),
      makeStation("오산",55.0,330,5*3600+47*60,5*3600+49*60,"island_4"),
      makeStation("평택",75.0,330,6*3600+2*60,6*3600+4*60,"island_4"),
      makeStation("천안",96.6,330,6*3600+18*60,6*3600+21*60,"side_island_6"),
      makeStation("조치원", 129.3,330,6*3600+39*60,6*3600+42*60,"side_island_6"),
      makeStation("대전",166.3,330,7*3600+0*60,7*3600+5*60,"hsr_daejeon"),
      makeStation("옥천",181.4,330,7*3600+16*60,7*3600+18*60,"island_4"),
      makeStation("영동",211.6,330,7*3600+38*60,7*3600+40*60,"island_4"),
      makeStation("황간",226.2,330,7*3600+50*60,7*3600+52*60,"island_4"),
      makeStation("추풍령",234.7,330,7*3600+58*60,8*3600+0*60,"island_4"),
      makeStation("김천",253.8,330,8*3600+13*60,8*3600+15*60,"island_4"),
      makeStation("구미",276.7,330,8*3600+30*60,8*3600+33*60,"island_4"),
      makeStation("왜관",296.7,330,8*3600+47*60,8*3600+49*60,"island_4"),
      makeStation("신동",306.3,330,8*3600+55*60,8*3600+57*60,"island_4"),
      makeStation("대구",323.1,330,9*3600+9*60,9*3600+11*60,"island_4"),
      makeStation("동대구",326.3,330,9*3600+15*60,9*3600+20*60,"hsr_dongdaegu"),
      makeStation("하양",340.3,330,9*3600+30*60,9*3600+32*60,"island_4"),
      makeStation("영천",359.3,330,9*3600+45*60,9*3600+47*60,"island_4"),
      makeStation("아화",374.0,330,9*3600+57*60,9*3600+59*60,"island_4"),
      makeStation("경주",388.0,270,10*3600+10*60,10*3600+13*60,"side_island_6"),
      makeStation("북울산",409.0,270,10*3600+28*60,10*3600+30*60,"island_4"),
      makeStation("울산시내(태화강)",418.7,270,10*3600+38*60,10*3600+41*60,"island_4"),
      makeStation("신해운대",435.0,270,10*3600+53*60,10*3600+55*60,"island_4"),
      makeStation("부산센텀",442.2,270,11*3600+0*60,11*3600+30*60,"terminal_8")
    ],
    majorMarks: [{n:"서울",k:0},{n:"수원",k:41.5},{n:"대전",k:166.3},{n:"동대구",k:326.3},{n:"경주",k:388.0},{n:"부산센텀",k:442.2}]
  },
  honam: {
    name: "호남선", lineType: "double", startName: "서울", endName: "목포", len: 373.8, startHour: 5, startMinute: 10,
    stations: [
      makeStation("서울",0,170,"",5*3600+15*60,"terminal_8"),
      makeStation("용산",3.2,170,5*3600+20*60,5*3600+22*60,"side_island_6"),
      makeStation("영등포",9.1,170,5*3600+20*60,5*3600+22*60,"island_4"),
      makeStation("광명",17.7,330,5*3600+32*60,5*3600+35*60,"island_4"),
      makeStation("오송",132.6,330,6*3600+18*60,6*3600+21*60,"side_island_6"),
      makeStation("공주",164.8,330,6*3600+32*60,6*3600+35*60,"pass_side_4"),
      makeStation("익산",208.6,330,6*3600+51*60,6*3600+56*60,"side_island_6"),
      makeStation("정읍",254.0,330,7*3600+15*60,7*3600+18*60,"pass_island_4"),
      makeStation("광주송정",307.0,330,7*3600+38*60,7*3600+43*60,"side_island_6"),
      makeStation("나주",326.0,330,7*3600+53*60,7*3600+56*60,"island_2"),
      makeStation("목포",373.8,330,8*3600+18*60,8*3600+48*60,"island_4")
    ],
    majorMarks: [{n:"서울",k:0},{n:"광명",k:17.7},{n:"오송",k:132.6},{n:"익산",k:208.6},{n:"광주송정",k:307.0},{n:"목포",k:373.8}]
  },
  jeolla: {
    name: "전라선", lineType: "double", startName: "서울", endName: "여수엑스포", len: 389.0, startHour: 5, startMinute: 15,
    stations: [
      makeStation("서울",0,170,"",5*3600+15*60,"terminal_8"),
      makeStation("용산",3.2,170,5*3600+20*60,5*3600+22*60,"side_island_6"),
      makeStation("영등포",9.1,170,5*3600+20*60,5*3600+22*60,"island_4"),
      makeStation("광명",17.7,330,5*3600+32*60,5*3600+35*60,"island_4"),
      makeStation("오송",132.6,330,6*3600+23*60,6*3600+26*60,"side_island_6"),
      makeStation("공주",164.8,330,6*3600+32*60,6*3600+35*60,"pass_side_4"),
      makeStation("익산",208.6,330,6*3600+56*60,7*3600+1*60,"side_island_6"),
      makeStation("전주",234.1,330,7*3600+15*60,7*3600+20*60,"island_4"),
      makeStation("남원",288.1,330,7*3600+47*60,7*3600+50*60,"island_2"),
      makeStation("곡성",305.7,330,8*3600+0*60,8*3600+3*60,"island_2"),
      makeStation("순천",338.9,330,8*3600+22*60,8*3600+27*60,"island_4"),
      makeStation("여천",377.9,330,8*3600+47*60,8*3600+50*60,"island_2"),
      makeStation("여수엑스포",389.0,330,9*3600+0*60,9*3600+30*60,"island_4")
    ],
    majorMarks: [{n:"서울",k:0},{n:"용산",k:3.2},{n:"오송",k:132.6},{n:"익산",k:208.6},{n:"전주",k:234.1},{n:"순천",k:338.9},{n:"여수엑스포",k:389.0}]
  },
  gyeongjeon: {
    name: "경전선", lineType: "double", startName: "서울", endName: "진주", len: 452.0, startHour: 5, startMinute: 20,
    stations: [
      makeStation("서울",0,170,"",5*3600+20*60,"terminal_8"),
      makeStation("광명",17,330,5*3600+37*60,5*3600+40*60,"island_4"),
      makeStation("천안아산",96.5,330,6*3600+10*60,6*3600+13*60,"side_island_6"),
      makeStation("오송",131.5,330,6*3600+30*60,6*3600+33*60,"side_island_6"),
      makeStation("대전",166.3,330,6*3600+50*60,6*3600+55*60,"hsr_daejeon"),
      makeStation("동대구",293.1,330,7*3600+40*60,7*3600+45*60,"hsr_dongdaegu"),
      makeStation("밀양",381.6,330,8*3600+23*60,8*3600+28*60,"island_4"),
      makeStation("창원중앙",417.2,330,8*3600+50*60,8*3600+53*60,"island_2"),
      makeStation("창원",420.8,330,8*3600+56*60,8*3600+59*60,"island_2"),
      makeStation("마산",426.4,330,9*3600+8*60,9*3600+13*60,"island_4"),
      makeStation("진주",452.0,330,9*3600+32*60,10*3600,"island_4")
    ],
    majorMarks: [{n:"서울",k:0},{n:"대전",k:166.3},{n:"동대구",k:293.1},{n:"밀양",k:381.6},{n:"마산",k:426.4},{n:"진주",k:452.0}]
  },
  donghae: {
    name: "동해선", lineType: "double", startName: "서울", endName: "포항", len: 365.0, startHour: 5, startMinute: 25,
    stations: [
      makeStation("서울",0,330,"",5*3600+25*60,"terminal_8"),
      makeStation("광명",17,330,5*3600+42*60,5*3600+45*60,"island_4"),
      makeStation("천안아산",96.5,330,6*3600+15*60,6*3600+18*60,"side_island_6"),
      makeStation("오송",131.5,330,6*3600+35*60,6*3600+38*60,"side_island_6"),
      makeStation("대전",166.3,330,6*3600+55*60,7*3600+0*60,"hsr_daejeon"),
      makeStation("동대구",293.1,330,7*3600+45*60,7*3600+50*60,"hsr_dongdaegu"),
      makeStation("서경주",342.3,330,8*3600+20*60,8*3600+23*60,"island_4"),
      makeStation("포항",365.0,330,8*3600+40*60,9*3600,"island_4")
    ],
    majorMarks: [{n:"서울",k:0},{n:"대전",k:166.3},{n:"동대구",k:293.1},{n:"포항",k:365.0}]
  },
  yangyang: {
    name: "양양선", lineType: "double", startName: "서울", endName: "낙산사", len: 187.0, startHour: 5, startMinute: 5,
    stations: [
      makeStation("서울", 0, 220, 4*3600+55*60, 5*3600+5*60, "terminal_8"),
      makeStation("용산", 3.2, 190, 5*3600+10*60, 5*3600+15*60, "side_island_6"),
      makeStation("청량리", 15.9, 220, 5*3600+30*60, 5*3600+40*60, "side_island_6"),
      makeStation("덕소", 33.2, 220, 6*3600+0*60, 6*3600+5*60, "island_4"),
      makeStation("마석", 43.2, 270, 6*3600+10*60, 6*3600+15*60, "island_2"),
      makeStation("가평설악", 59.2, 270, 6*3600+25*60, 6*3600+30*60, "island_2"),
      makeStation("춘천조양", 86.8, 270, 6*3600+50*60, 7*3600, "island_4"),
      makeStation("동홍천", 103.4, 270, 7*3600+10*60, 7*3600+15*60, "island_2"),
      makeStation("인제상남", 145.4, 300, 7*3600+45*60, 7*3600+50*60, "island_2"),
      makeStation("양양역KTX", 181.2, 220, 8*3600+5*60, 8*3600+10*60, "island_4"),
      makeStation("낙산사", 187.0, 190, 8*3600+35*60, 8*3600+40*60, "island_4")
    ],
    majorMarks: [{n:"서울",k:0},{n:"가평설악",k:59.2},{n:"춘천조양",k:86.8},{n:"동홍천",k:103.4},{n:"낙산사",k:187.0}]
  },
  sokcho: {
    name: "속초선", lineType: "double", startName: "서울", endName: "속초", len: 199.0, startHour: 5, startMinute: 5,
    stations: [
      makeStation("서울", 0, 220, 4*3600+55*60, 5*3600+5*60, "terminal_8"),
      makeStation("용산", 3.2, 190, 5*3600+10*60, 5*3600+15*60, "side_island_6"),
      makeStation("청량리", 15.9, 220, 5*3600+30*60, 5*3600+40*60, "side_island_6"),
      makeStation("덕소", 33.2, 220, 6*3600+0*60, 6*3600+5*60, "island_4"),
      makeStation("마석", 43.2, 270, 6*3600+10*60, 6*3600+15*60, "island_2"),
      makeStation("가평설악", 59.2, 270, 6*3600+25*60, 6*3600+30*60, "island_2"),
      makeStation("춘천조양", 86.8, 270, 6*3600+50*60, 7*3600, "island_4"),
      makeStation("동홍천", 103.4, 270, 7*3600+10*60, 7*3600+15*60, "island_2"),
      makeStation("인제상남", 145.4, 300, 7*3600+45*60, 7*3600+50*60, "island_2"),
      makeStation("양양역KTX", 181.2, 220, 8*3600+5*60, 8*3600+10*60, "island_4"),
      makeStation("낙산사", 187.0, 190, 8*3600+35*60, 8*3600+40*60, "side_2"),
      makeStation("속초", 199.0, 190, 9*3600, 9*3600+20*60, "island_4")
    ],
    majorMarks: [{n:"서울",k:0},{n:"가평설악",k:59.2},{n:"춘천조양",k:86.8},{n:"동홍천",k:103.4}]
  },
  gangneung: {
    name: "강릉선", lineType: "double", startName: "서울", endName: "강릉", len: 228.0, startHour: 5, startMinute: 5,
    stations: [
      makeStation("서울", 0, 220, 4*3600+55*60, 5*3600+5*60, "terminal_8"),
      makeStation("용산", 3.2, 190, 5*3600+10*60, 5*3600+15*60, "side_island_6"),
      makeStation("청량리", 15.9, 220, 5*3600+30*60, 5*3600+40*60, "side_island_6"),
      makeStation("덕소", 33.2, 220, 6*3600+0*60, 6*3600+5*60, "island_4"),
      makeStation("마석", 43.2, 270, 6*3600+10*60, 6*3600+15*60, "island_2"),
      makeStation("가평설악", 59.2, 270, 6*3600+25*60, 6*3600+30*60, "island_2"),
      makeStation("춘천조양", 86.8, 270, 6*3600+50*60, 7*3600, "island_4"),
      makeStation("동홍천", 103.4, 270, 7*3600+10*60, 7*3600+15*60, "island_2"),
      makeStation("인제상남", 145.4, 300, 7*3600+45*60, 7*3600+50*60, "island_2"),
      makeStation("주문진", 209.2, 220, 8*3600+10*60, 8*3600+20*60, "island_2"),
      makeStation("강릉", 228.0, 190, 8*3600+50*60, 9*3600+10*60, "island_4")
    ],
    majorMarks: [{n:"서울",k:0},{n:"가평설악",k:59.2},{n:"춘천조양",k:86.8},{n:"동홍천",k:103.4}]
  },
  jungang: {
    name: "중앙선", lineType: "double", startName: "서울", endName: "영천", len: 305.9, startHour: 5, startMinute: 5,
    stations: [
      makeStation("서울", 0, 220, 4*3600+55*60, 5*3600+5*60, "terminal_8"),
      makeStation("용산", 3.2, 190, 5*3600+10*60, 5*3600+15*60, "side_island_6"),
      makeStation("청량리", 15.9, 220, 5*3600+30*60, 5*3600+40*60, "side_island_6"),
      makeStation("덕소", 33.2, 220, 6*3600+0*60, 6*3600+5*60, "island_4"),
      makeStation("양평", 63.8, 270, 6*3600+20*60, 6*3600+25*60, "island_4"),
      makeStation("용문", 70.4, 270, 6*3600+35*60, 6*3600+40*60, "island_4"),
      makeStation("서원주", 95.1, 270, 7*3600, 7*3600+5*60, "island_2"),
      makeStation("원주", 110.6, 270, 7*3600+15*60, 7*3600+20*60, "island_4"),
      makeStation("제천", 138.0, 220, 7*3600+50*60, 8*3600, "island_4"),
      makeStation("도담", 164.4, 270, 8*3600+30*60, 8*3600+35*60, "island_2"),
      makeStation("단양", 180.4, 270, 8*3600+45*60, 8*3600+50*60, "island_2"),
      makeStation("영주", 204.2, 270, 9*3600+40*60, 9*3600+50*60, "island_4"),
      makeStation("안동", 219.4, 270, 10*3600, 10*3600+20*60, "island_4"),
      makeStation("의성", 246.0, 270, 10*3600+40*60, 10*3600+43*60, "island_2"),
      makeStation("탑리", 257.1, 170, 11*3600, 11*3600+3*60, "side_2"),
      makeStation("화본", 273.7, 270, 11*3600+35*60, 11*3600+40*60, "island_2"),
      makeStation("신녕", 288.9, 270, 12*3600, 12*3600+3*60, "island_2"),
      makeStation("북영천", 303.4, 270, 12*3600+15*60, 12*3600+18*60, "island_2"),
      makeStation("영천", 305.9, 270, 12*3600+25*60, 12*3600+45*60, "island_4")
    ],
    majorMarks: [{n:"서울",k:0},{n:"원주",k:110.6},{n:"도담",k:164.4},{n:"안동",k:219.4},{n:"신녕",k:288.9},{n:"영천",k:305.9}]
  },
  nambu_naeryuk: {
    name: "남부내륙선", lineType: "double", startName: "서울", endName: "거제", len: 390.0, startHour: 5, startMinute: 0,
    stations: [
      makeStation("서울",0,220,4*3600+50*60,5*3600,"terminal_8"),
      makeStation("영등포",9.1,220,5*3600+8*60,5*3600+10*60,"island_4"),
      makeStation("안양",23.9,330,5*3600+20*60,5*3600+22*60,"island_4"),
      makeStation("수원",41.5,330,5*3600+34*60,5*3600+37*60,"side_island_6"),
      makeStation("오산",55.0,330,5*3600+47*60,5*3600+49*60,"island_4"),
      makeStation("평택",75.0,330,6*3600+2*60,6*3600+4*60,"island_4"),
      makeStation("천안",96.6,330,6*3600+18*60,6*3600+21*60,"side_island_6"),
      makeStation("대전",166.3,330,7*3600+0*60,7*3600+5*60,"hsr_daejeon"),
      makeStation("옥천",181.4,330,7*3600+16*60,7*3600+18*60,"island_4"),
      makeStation("영동",211.6,330,7*3600+38*60,7*3600+40*60,"island_4"),
      makeStation("황간",226.2,330,7*3600+50*60,7*3600+52*60,"island_4"),
      makeStation("추풍령",234.7,330,7*3600+58*60,8*3600+0*60,"island_4"),
      makeStation("김천",253.8,330,8*3600+13*60,8*3600+15*60,"island_4"),
      makeStation("성주",268.0,330,8*3600+30*60,8*3600+33*60,"island_2"),
      makeStation("합천",300.0,330,8*3600+47*60,8*3600+49*60,"island_2"),
      makeStation("진주",355.0,330,9*3600,9*3600+7*60,"island_4"),
      makeStation("고성",370.0,330,9*3600+17*60,9*3600+20*60,"island_2"),
      makeStation("통영",380.0,330,9*3600+30*60,9*3600+32*60,"island_2"),
      makeStation("거제",390.0,330,9*3600+40*60,10*3600,"island_4")
    ],
    majorMarks: [{n:"서울",k:0},{n:"수원",k:41.5},{n:"대전",k:166.3},{n:"김천",k:253.8},{n:"진주",k:355.0},{n:"거제",k:390.0}]
  }, 
  seoul_line1: {
    name: "서울1호선", lineType: "double", startName: "광운대", endName: "영등포", len: 21.6, startHour: 5, startMinute: 0,
    stations: [
      makeStation("광운대",0,110,4*3600+50*60,5*3600,"island_2"),
      makeStation("신이문",2.5,110,5*3600+6*60,5*3600+6*60+30,"side_2"),
      makeStation("외대앞",3.3,110,5*3600+9*60,5*3600+9*60+30,"side_2"),
      makeStation("회기",4.1,110,5*3600+12*60,5*3600+12*60+30,"side_2"),
      makeStation("청량리",5.5,110,5*3600+15*60,5*3600+15*60+30,"island_2"),
      makeStation("제기동",6.5,110,5*3600+18*60,5*3600+18*60+30,"side_2"),
      makeStation("신설동",7.4,110,5*3600+21*60,5*3600+21*60+30,"side_2"),
      makeStation("동묘앞",8.1,110,5*3600+24*60,5*3600+24*60+30,"side_2"),
      makeStation("동대문",8.7,110,5*3600+27*60,5*3600+27*60+30,"side_2"),
      makeStation("종로5가",9.5,110,5*3600+30*60,5*3600+30*60+30,"side_2"),
      makeStation("종로3가",10.4,100,5*3600+33*60,5*3600+33*60+30,"side_2"),
      makeStation("종각",11.2,45,5*3600+36*60,5*3600+36*60+30,"side_2"),
      makeStation("시청",12.2,100,5*3600+39*60,5*3600+39*60+30,"side_2"),
      makeStation("서울",13.4,110,5*3600+42*60,5*3600+42*60+30,"island_2"),
      makeStation("남영",15,110,5*3600+48*60,5*3600+48*60+30,"island_2"),
      makeStation("노량진",18.3,110,5*3600+51*60,5*3600+51*60+30,"side_2"),
      makeStation("대방",19.8,110,5*3600+54*60,5*3600+54*60+30,"side_2"),
      makeStation("신길",20.6,110,5*3600+57*60,5*3600+57*60+30,"side_2"),
      makeStation("영등포",21.6,110,6*3600,6*3600+30,"island_4")
    ],
    majorMarks: [{n:"광운대",k:0},{n:"청량리",k:5.5},{n:"종로3가",k:10.4},{n:"서울역",k:13.4}]
  }
};

for (const r of Object.values(routes)) {
  Object.freeze(r.stations);
  Object.freeze(r);
}

let userTrainType = "ERR";
let userTrainNo = "001";
let userTrainId = "ERR 001";
let maxLimitSpeed = 330;

let speed = 0, distance = 0, direction = 0, power = 0;
let vcb = false, pantograph = false, dieselEngine = false;
let acdcMode = "AC";
let lastAdSwitchKey = "";
let propaneSecLeft = PROPANE_MAX_SEC;

let signalMode = "ATC";
let atsAckPending = false;

let emergency = false, leftDoor = false, rightDoor = false, allowL = false, allowR = false;
let turnout = "직진", stationIndex = 0, arrived = false;
let lastFrame = performance.now(), vigilanceLast = performance.now(), warningStart = null;
let overtakeMode = false, targetGap = 2, targetSpeed = 330, notchLabel = "N";
let ebToLimit = false, overStart = null, overWarnStart = null, overBeepCount = 0, warningBeepCount = 0;
let lastNeutralFault = 0;

let currentRouteKey = "gyeongbu";
let activeRoute = routes[currentRouteKey];
let LEN = activeRoute.len;
let stations = activeRoute.stations;
const signalStationPlatform = Object.freeze({ key: defaultStationTrackKeys["신호장"] });
let lastAutoYardIndex = null;
const yardSlotOwnerMap = new Map();

const trains = [];
const heldKeys = new Set();
let audioCtx = null;
const activeOscillators = new Set();

function initAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
}

function stopWarningSound() {
  for (const osc of activeOscillators) {
    try { osc.stop(); } catch (_) {}
  }
  activeOscillators.clear();
}

function playWarningSound() {
  initAudio();
  if (!audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    activeOscillators.add(osc);
    osc.onended = () => activeOscillators.delete(osc);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.4);
  } catch (_) {}
}

function deviceSeconds() {
  const d = new Date();
  return d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000;
}

function deviceTimeText() {
  const d = new Date();
  return [d.getHours(), d.getMinutes(), d.getSeconds()].map(v => String(v).padStart(2, "0")).join(":");
}

function formatSec(sec) {
  if (isNaN(sec) || sec === "") return "-";
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  return s > 0
    ? `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    : `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function formatDistance() {
  const s = stations.find(st => st.km - distance > -0.001);
  if (s) {
    const remain = s.km - distance;
    const totalMm = Math.round(distance * 1e6);
    const km = Math.floor(totalMm / 1e6);
    const m = Math.floor((totalMm % 1e6) / 1000);
    const mm = totalMm % 1000;
    if (Math.abs(remain) <= 0.001) return `${km}km ${m}m ${mm}mm`;
    if (remain > 0 && remain <= 1) return `${km}km ${m}m`;
  }
  return `${distance.toFixed(1)} km`;
}

function syncClock() {
  $("clock").textContent = deviceTimeText();
}

function log(msg) {
  const el = document.createElement("div");
  el.textContent = `[${deviceTimeText()}] ${msg}`;
  $("log").prepend(el);
  while ($("log").children.length > 100) $("log").lastChild.remove();
}

function isHighSpeedTrain(type) {
  return HIGH_SPEED_TYPES.has(type);
}

function isSemiHighSpeedTrain(type) {
  return SEMI_HIGH_SPEED_TYPES.has(type);
}

function isDieselTrain(type) {
  return type === "무궁화호 II";
}

function isMetroTrain(type) {
  return METRO_TYPES.has(type);
}

function getRouteLineType() {
  return activeRoute && activeRoute.lineType === "single" ? "single" : "double";
}

function getBlockSectionSpec() {
  const isSingle = getRouteLineType() === "single";
  const lineText = isSingle ? "단선" : "복선";

  if (isMetroTrain(userTrainType)) {
    return {
      series: "광역선계열",
      lineType: lineText,
      meters: isSingle ? 300 : 200
    };
  }
  if (isHighSpeedTrain(userTrainType)) {
    return {
      series: "고속선계열",
      lineType: lineText,
      meters: isSingle ? 1000 : 1500
    };
  }
  if (isSemiHighSpeedTrain(userTrainType)) {
    return {
      series: "준고속선계열",
      lineType: lineText,
      meters: isSingle ? 1000 : 500
    };
  }
  return {
    series: "일반선계열",
    lineType: lineText,
    meters: isSingle ? 500 : 300
  };
}

/* 5현시 · 등 5개 기준:
   1. 정지: 2번째 R (0 km/h)
   2. 경계: 2·4번째 Y, Y (45 km/h)
   3. 주의: 3번째 Y (60 km/h)
   4. 감속: 2·4번째 Y, G (105 km/h)
   5. 진행: 4번째 G (현재 구간 제한속력) */
function makeAspectObj(code, baseLimit) {
  if (code === "STOP") {
    return {
      code: "STOP",
      name: "정지",
      lamps: [null, "R", null, null, null],
      speedLimit: 0,
      cls: "bad"
    };
  }
  if (code === "CALL_ON") {
    return {
      code: "CALL_ON",
      name: "경계",
      lamps: [null, "Y", null, "Y", null],
      speedLimit: Math.min(baseLimit, 45),
      cls: "warntext"
    };
  }
  if (code === "CAUTION") {
    return {
      code: "CAUTION",
      name: "주의",
      lamps: [null, null, "Y", null, null],
      speedLimit: Math.min(baseLimit, 60),
      cls: "warntext"
    };
  }
  if (code === "REDUCED") {
    return {
      code: "REDUCED",
      name: "감속",
      lamps: [null, "Y", null, "G", null],
      speedLimit: Math.min(baseLimit, 105),
      cls: "warntext"
    };
  }
  return {
    code: "CLEAR",
    name: "진행",
    lamps: [null, null, null, "G", null],
    speedLimit: baseLimit,
    cls: "good"
  };
}

function getBaseTrackSpeedLimitAt(km) {
  let limit = maxLimitSpeed;
  for (let i = 0; i < stations.length; i++) {
    if (km + 0.02 >= stations[i].km && typeof stations[i].limit === "number") {
      limit = stations[i].limit;
    }
  }
  const nList = neutralSections[currentRouteKey] || [];
  for (const n of nList) {
    if (km >= n.start && km <= n.end && typeof n.limit === "number") {
      limit = Math.min(limit, n.limit);
    } else if (n.start > km && n.start - km <= 1.0 && typeof n.limit === "number") {
      limit = Math.min(limit, n.limit);
    }
  }
  return limit;
}

function codeForDistance(dist, blockKm, hasObstacle) {
  if (!hasObstacle) return "CLEAR";
  if (dist <= blockKm * 0.45) return "STOP";
  if (dist <= blockKm * 1.0) return "CALL_ON";
  if (dist <= blockKm * 2.0) return "CAUTION";
  if (dist <= blockKm * 3.5) return "REDUCED";
  return "CLEAR";
}

function evaluateBlockSignalsAt(km, obstaclesKm, baseLimit) {
  const spec = getBlockSectionSpec();
  const blockKm = spec.meters / 1000;
  const aheadDists = obstaclesKm
    .filter(okm => okm > km)
    .map(okm => okm - km)
    .sort((a, b) => a - b);

  const nearestDist = aheadDists.length > 0 ? aheadDists[0] : Infinity;
  const hasObstacle = Number.isFinite(nearestDist);

  const occSet = new Set();
  for (const d of aheadDists) {
    if (d <= blockKm * 4) {
      occSet.add(Math.max(1, Math.ceil(d / blockKm)));
    }
  }
  const occupiedCount = occSet.size;

  const currentCode = codeForDistance(nearestDist, blockKm, hasObstacle);
  const nextDist = Math.max(0, nearestDist - blockKm);
  const nextCode = codeForDistance(nextDist, blockKm, hasObstacle);

  return {
    spec,
    blockKm,
    occupiedCount,
    nearestDist,
    current: makeAspectObj(currentCode, baseLimit),
    next: makeAspectObj(nextCode, baseLimit)
  };
}

function getMultiBlockStatus() {
  const baseLimit = getBaseTrackSpeedLimitAt(distance);
  const otherKm = trains.filter(t => t.active).map(t => t.km);
  const sig = evaluateBlockSignalsAt(distance, otherKm, baseLimit);
  return {
    spec: sig.spec,
    blockKm: sig.blockKm,
    occupiedBlocks: sig.occupiedCount,
    blockSpeedCap: overtakeMode ? Infinity : sig.current.speedLimit,
    currentAspect: sig.current,
    nextAspect: sig.next,
    nearestGapKm: Number.isFinite(sig.nearestDist) ? sig.nearestDist : null
  };
}

function renderSignalMast(mastEl, lamps) {
  if (!mastEl) return;
  mastEl.innerHTML = "";
  for (let i = 0; i < SIGNAL_LAMP_COUNT; i++) {
    const c = lamps[i];
    const div = document.createElement("div");
    div.className = "aspect-lamp";
    div.title = `${i + 1}번째 등`;
    if (c === "R") {
      div.classList.add("lit-r");
      div.textContent = "R";
    } else if (c === "Y") {
      div.classList.add("lit-y");
      div.textContent = "Y";
    } else if (c === "G") {
      div.classList.add("lit-g");
      div.textContent = "G";
    } else {
      div.textContent = "·";
    }
    mastEl.appendChild(div);
  }
}

function trackPowerAt(km) {
  const list = (neutralSections[currentRouteKey] || []).filter(n => n.kind === "A-D");
  let mode = "AC";
  for (const n of list) {
    if (km > n.end) mode = mode === "AC" ? "DC" : "AC";
  }
  return mode;
}

function trainPowerMode() {
  return isMetroTrain(userTrainType) ? acdcMode : "AC";
}

function syncAcdcToTrack() {
  if (isMetroTrain(userTrainType)) acdcMode = trackPowerAt(distance);
}

function toggleAcdcMode() {
  initAudio();
  if (!isMetroTrain(userTrainType)) {
    log("교직전환(AC/DC)은 광역선 차종에서만 사용할 수 있습니다.");
    return;
  }
  if (power > 0) {
    handleNeutralFault(getNeutralInfo().active, `역행(${notchLabel}) 상태에서 교직전환을 시도했습니다.`);
    return;
  }
  if (!getNeutralInfo().active && trackPowerAt(distance) === "DC" && acdcMode === "DC") {
    handleNeutralFault(null, "직류(DC)구간에서 AC로 교직전환을 했습니다.");
    return;
  }
  acdcMode = acdcMode === "AC" ? "DC" : "AC";
  log(`교직전환 완료 · 현재 전원 방식: ${acdcMode} (${acdcMode === "AC" ? "교류" : "직류"})`);
  render();
}

function checkPowerReady() {
  if (isDieselTrain(userTrainType)) {
    return vcb && pantograph && dieselEngine && propaneSecLeft > 0;
  }
  return vcb && pantograph;
}

function getNeutralInfo() {
  const list = neutralSections[currentRouteKey] || [];
  let active = null;
  let next = null;
  for (const n of list) {
    if (distance >= n.start && distance <= n.end) {
      active = n;
      break;
    }
    if (n.start > distance && (!next || n.start < next.start)) {
      next = n;
    }
  }
  return { active, next, remain: next ? next.start - distance : null };
}

function getSectionSpeedLimit() {
  let sectionLimit = getBaseTrackSpeedLimitAt(distance);
  if (!overtakeMode) {
    const blockInfo = getMultiBlockStatus();
    sectionLimit = Math.min(sectionLimit, blockInfo.currentAspect.speedLimit);
  }
  return sectionLimit;
}

function currentStationName() {
  let result = stations[0].name;
  for (const s of stations) {
    if (s.km <= distance + 0.02) result = s.name;
  }
  return result;
}

function prevStationObj() {
  let prev = stations[0];
  for (const s of stations) {
    if (s.km < distance - 0.02) prev = s;
    else break;
  }
  return prev;
}

function nextStationIndex() {
  return stations.findIndex(s => s.km > distance + 0.02);
}

function getCurrentOrNextStopStationIndex() {
  if (!stations.length) return 0;
  if (speed <= 1.5) {
    const stoppedIdx = stations.findIndex(st => Math.abs(distance - st.km) <= 0.04);
    if (stoppedIdx >= 0) return stoppedIdx;
  }
  const ni = stations.findIndex(st => st.km > distance + 0.02);
  if (ni >= 0) return ni;
  return stations.length - 1;
}

function syncYardStationToCurrentOrNext() {
  const select = $("yardStationSelect");
  if (!select || !stations.length) return;
  const targetIdx = getCurrentOrNextStopStationIndex();
  if (targetIdx !== lastAutoYardIndex) {
    lastAutoYardIndex = targetIdx;
    select.value = String(targetIdx);
  }
}

function updateTrainTypeAndNo() {
  const sel = $("trainTypeSelect");
  if (sel.value === "CUSTOM") {
    $("customTrainType").style.display = "inline-block";
    userTrainType = $("customTrainType").value.trim() || "열차";
    maxLimitSpeed = 150;
  } else {
    $("customTrainType").style.display = "none";
    userTrainType = sel.value;
    maxLimitSpeed = Number(sel.options[sel.selectedIndex].dataset.speed) || 330;
  }

  userTrainNo = $("trainNoInput").value.trim();
  if (isHighSpeedTrain(userTrainType)) {
    if (userTrainNo.length === 4 && userTrainNo.startsWith("0")) {
      userTrainNo = userTrainNo.slice(1);
      $("trainNoInput").value = userTrainNo;
    }
  } else if (userTrainNo.length === 3) {
    userTrainNo = "1" + userTrainNo;
    $("trainNoInput").value = userTrainNo;
  }

  userTrainId = `${userTrainType} ${userTrainNo}`;
  $("cabinTitle").textContent = `운전실 · ${userTrainId}`;
  $("timetableTitle").textContent = `시간표 · ${userTrainId}`;

  const dieselMode = isDieselTrain(userTrainType);
  const metroMode = isMetroTrain(userTrainType);
  $("powerSysLabel1").textContent = dieselMode ? "프로판엔진" : "VCB";
  $("powerSysLabel2").textContent = dieselMode ? "환원기" : "팬터그래프";
  $("thirdSysBox").style.display = dieselMode ? "block" : "none";
  $("dieselButton").style.display = dieselMode ? "inline-block" : "none";
  $("propaneInfoBox").style.display = dieselMode ? "block" : "none";
  $("acdcSysBox").style.display = metroMode ? "block" : "none";
  $("acdcButton").style.display = metroMode ? "inline-block" : "none";
  $("vcbButton").textContent = dieselMode ? "O · 프로판엔진" : "O · VCB";
  $("pantButton").textContent = dieselMode ? "P · 환원기" : "P · 팬터그래프";
  $("dieselButton").textContent = "I · 디젤엔진";
  $("controlKeyGuide").textContent = dieselMode
    ? "P5: +1.8 km/h/s · B5: −1.8 km/h/s · O: 프로판 · P: 환원기 · I: 디젤 · Space: 경계"
    : metroMode
      ? "P5: +1.8 km/h/s · B5: −1.8 km/h/s · G: 교직전환(AC/DC) · Space: 경계 · T: 추월 모드"
      : "P5: +1.8 km/h/s · B5: −1.8 km/h/s · Space: 경계 페달 · T: 추월 모드";
}

function setSignalMode(mode) {
  initAudio();
  signalMode = mode;
  atsAckPending = mode === "ATS";
  log(mode === "ATS" ? "신호모드 ATS 전환 · ACK 확인 대기" : `신호모드 ${mode} 전환`);
  render();
}

function pressACK() {
  initAudio();
  if (atsAckPending) {
    atsAckPending = false;
    log("ATS 신호 경보 확인(ACK) 완료");
  } else {
    log("ACK 입력 확인 (대기 중인 ATS 경보 없음)");
  }
  render();
}

function saveGameData() {
  updateTrainTypeAndNo();
  const data = {
    userTrainTypeSelect: $("trainTypeSelect").value,
    customTrainTypeVal: $("customTrainType").value,
    userTrainNo,
    userTrainId,
    currentRouteKey,
    speed, distance, direction, power,
    vcb, pantograph, dieselEngine, acdcMode, propaneSecLeft,
    signalMode, atsAckPending,
    emergency, leftDoor, rightDoor, allowL, allowR,
    turnout, stationIndex, arrived,
    overtakeMode, targetGap, notchLabel
  };
  localStorage.setItem("err_save_data", JSON.stringify(data));
  log("게임 데이터가 저장되었습니다. (노선 단·복선 설정·폐색구간·5현시 5등 신호기·교직전환·절연구간 정보 포함)");
}

function loadGameData() {
  const saved = localStorage.getItem("err_save_data");
  if (!saved) {
    log("저장된 게임 데이터가 없습니다.");
    return;
  }
  try {
    const data = JSON.parse(saved);
    $("trainTypeSelect").value = data.userTrainTypeSelect || "ERR";
    $("customTrainType").value = data.customTrainTypeVal || "";
    $("trainNoInput").value = data.userTrainNo || "001";
    updateTrainTypeAndNo();

    if (data.currentRouteKey && routes[data.currentRouteKey]) {
      currentRouteKey = data.currentRouteKey;
      activeRoute = routes[currentRouteKey];
      LEN = activeRoute.len;
      stations = activeRoute.stations;
      $("routeSelect").value = currentRouteKey;
    }

    speed = Number(data.speed) || 0;
    distance = Number(data.distance) || 0;
    direction = Number(data.direction) || 0;
    power = Number(data.power) || 0;
    vcb = Boolean(data.vcb);
    pantograph = Boolean(data.pantograph);
    dieselEngine = Boolean(data.dieselEngine);
    acdcMode = data.acdcMode === "DC" ? "DC" : "AC";
    lastAdSwitchKey = "";
    propaneSecLeft = data.propaneSecLeft !== undefined ? Number(data.propaneSecLeft) : PROPANE_MAX_SEC;
    signalMode = data.signalMode || "ATC";
    atsAckPending = Boolean(data.atsAckPending);
    emergency = Boolean(data.emergency);
    leftDoor = Boolean(data.leftDoor);
    rightDoor = Boolean(data.rightDoor);
    allowL = Boolean(data.allowL);
    allowR = Boolean(data.allowR);
    turnout = data.turnout || "직진";
    stationIndex = Number(data.stationIndex) || 0;
    arrived = Boolean(data.arrived);
    overtakeMode = Boolean(data.overtakeMode);
    targetGap = Number(data.targetGap) || 2;
    notchLabel = data.notchLabel || "N";

    $("headerSub").textContent = `${activeRoute.name} (${activeRoute.startName} ~ ${activeRoute.endName}) · 기기 시각 연동 시뮬레이터`;
    $("trackTerminals").innerHTML = `<span class="muted">${activeRoute.startName} 0 km</span><span class="muted">${activeRoute.endName} ${LEN} km</span>`;
    $("gapInput").value = targetGap;

    lastAutoYardIndex = null;
    populateStartSelect();
    populateYardStationSelect();
    $("startKmInput").value = distance;
    initTrains();
    updateTimetable();
    updateOtherTable();
    updateTrack();
    updateStationTrackDiagram();
    render();
    log("저장된 게임을 불러왔습니다.");
  } catch (_) {
    log("저장된 데이터를 불러오는 중 오류가 발생했습니다.");
  }
}

function populateStartSelect() {
  const sel = $("startStationSelect");
  sel.innerHTML = "";
  stations.forEach((st, i) => {
    const o = document.createElement("option");
    o.value = String(i);
    o.textContent = `${st.name} (${st.km} km · 제한 ${st.limit} km/h)`;
    sel.appendChild(o);
  });
  sel.value = "0";
  $("startKmInput").max = LEN;
  $("startKmInput").value = 0;
}

function applyStartPoint(km) {
  initAudio();
  if (!Number.isFinite(km) || km < 0 || km > LEN) {
    alert(`시작 위치는 0~${LEN} km 사이로 입력하세요.`);
    return;
  }
  distance = km;
  lastAdSwitchKey = "";
  syncAcdcToTrack();
  arrived = distance >= LEN;
  stationIndex = 0;
  for (let i = 0; i < stations.length; i++) {
    if (stations[i].km <= distance) stationIndex = i;
  }
  lastAutoYardIndex = null;
  $("startKmInput").value = km;
  log(`시작 지점 설정 · ${km.toFixed(1)} km (제한속도 ${getSectionSpeedLimit()} km/h)`);
  render();
  updateTrack();
  updateTimetable();
  updateStationTrackDiagram();
}

function changeRoute(key) {
  if (!routes[key]) return;
  currentRouteKey = key;
  activeRoute = routes[key];
  LEN = activeRoute.len;
  stations = activeRoute.stations;
  lastAdSwitchKey = "";

  if (distance > LEN) distance = LEN;
  arrived = distance >= LEN;
  syncAcdcToTrack();

  stationIndex = 0;
  for (let i = 0; i < stations.length; i++) {
    if (stations[i].km <= distance) stationIndex = i;
  }
  lastAutoYardIndex = null;

  $("headerSub").textContent = `${activeRoute.name} (${activeRoute.startName} ~ ${activeRoute.endName}) · 기기 시각 연동 시뮬레이터`;
  $("trackTerminals").innerHTML = `<span class="muted">${activeRoute.startName} 0 km</span><span class="muted">${activeRoute.endName} ${LEN} km</span>`;

  populateStartSelect();
  populateYardStationSelect();
  initTrains();
  updateTimetable();
  updateOtherTable();
  updateTrack();
  updateStationTrackDiagram();
  render();
  const spec = getBlockSectionSpec();
  log(`${activeRoute.name} (${spec.lineType}) 노선으로 변경되었습니다. · 폐색구간 ${spec.meters}m · 현재 제한속도: ${getSectionSpeedLimit()} km/h`);
}

function setNotch(v) {
  initAudio();
  if (emergency && !v.startsWith("B") && v !== "N") return;
  if (/^P[1-5]$/.test(v)) {
    if (!checkPowerReady() || direction === 0) {
      power = 0;
      notchLabel = "N";
      log(isDieselTrain(userTrainType)
        ? "역행 불가: 방향·프로판엔진(O)·환원기(P)·디젤엔진(I) 및 가스 잔량 확인"
        : "역행 불가: 방향·VCB·팬터그래프 확인");
      render();
      return;
    }
    power = Number(v.slice(1));
    notchLabel = v;
    emergency = false;
  } else if (/^B[1-5]$/.test(v)) {
    power = -Number(v.slice(1));
    notchLabel = v;
  } else {
    power = 0;
    notchLabel = "N";
  }
  render();
}

function setDirection(d) {
  initAudio();
  if (speed > 0.1) {
    log("정차 후 방향 변경 필요");
    return;
  }
  direction = d;
  log(d === 1 ? "전진 설정" : "후진 설정");
  render();
}

function applyEmergency() {
  initAudio();
  emergency = true;
  ebToLimit = false;
  power = -5;
  notchLabel = "EB";
  stopWarningSound();
  log("비상제동 작동");
  render();
}

function releaseBrake() {
  initAudio();
  emergency = false;
  ebToLimit = false;
  overStart = null;
  overWarnStart = null;
  power = 0;
  notchLabel = "N";
  warningStart = null;
  warningBeepCount = 0;
  overBeepCount = 0;
  vigilanceLast = performance.now();
  stopWarningSound();
  log("비상제동 해제");
  render();
}

function toggleVCB() {
  initAudio();
  vcb = !vcb;
  if (!vcb) { power = 0; notchLabel = "N"; }
  log(isDieselTrain(userTrainType) ? `프로판엔진 ${vcb ? "ON" : "OFF"}` : `VCB ${vcb ? "ON" : "OFF"}`);
  render();
}

function togglePantograph() {
  initAudio();
  pantograph = !pantograph;
  if (!pantograph) { power = 0; notchLabel = "N"; }
  log(isDieselTrain(userTrainType) ? `환원기 ${pantograph ? "ON" : "OFF"}` : `팬터그래프 ${pantograph ? "상승" : "내림"}`);
  render();
}

function toggleDiesel() {
  initAudio();
  dieselEngine = !dieselEngine;
  if (!dieselEngine) { power = 0; notchLabel = "N"; }
  log(`디젤엔진 ${dieselEngine ? "ON" : "OFF"}`);
  render();
}

function setTurnout(v) {
  initAudio();
  turnout = v;
  render();
  log(`진로 설정: ${v}`);
}

function togglePermission(side) {
  initAudio();
  if (side === "L") {
    allowL = !allowL;
    if (!allowL) leftDoor = false;
  } else {
    allowR = !allowR;
    if (!allowR) rightDoor = false;
  }
  render();
}

function toggleDoor(side) {
  initAudio();
  if (speed > 0.1) {
    log("주행 중 출입문 조작 불가");
    return;
  }
  if (side === "L") {
    if (!allowL) { log("좌측 출입문 허가가 필요합니다"); return; }
    leftDoor = !leftDoor;
  } else {
    if (!allowR) { log("우측 출입문 허가가 필요합니다"); return; }
    rightDoor = !rightDoor;
  }
  log(`${side === "L" ? "좌측" : "우측"} 출입문 ${(side === "L" ? leftDoor : rightDoor) ? "열림" : "닫힘"}`);
  render();
}

function initTrains() {
  trains.length = 0;
  $("baseTrain").innerHTML = "";
  const baseStartSec = activeRoute.startHour * 3600 + activeRoute.startMinute * 60;
  for (let n = 1; n <= 109; n += 2) {
    const id = `KTX${String(n).padStart(3, "0")}`;
    trains.push({
      id,
      km: -1,
      speed: 0,
      active: false,
      departure: baseStartSec + ((n - 1) / 2) * 1800,
      simKm: null,
      simSpeed: 0,
      signalAspect: "CLEAR"
    });
    const opt = document.createElement("option");
    opt.value = id;
    opt.textContent = id;
    $("baseTrain").appendChild(opt);
  }
  $("baseTrain").value = "KTX001";
}

function getScheduleTrainState(t, nowSec) {
  const elapsed = (nowSec - t.departure + DAY) % DAY;
  if (elapsed < 0 || elapsed > 60000) return { active: false, km: -1, speed: 0 };

  let currentT = 0;
  for (let i = 0; i < stations.length - 1; i++) {
    const startKm = stations[i].km;
    const endKm = stations[i + 1].km;
    const dist = endKm - startKm;
    const sName = stations[i].name;
    const stopTime = i === 0 ? 0 : (currentRouteKey === "seoul_line1" ? 30 : (LONG_STOP_STATIONS.has(sName) ? 300 : 180));

    const a = 1.0;
    const maxSpd = Math.min(300, typeof stations[i].limit === "number" ? stations[i].limit : 300);
    const vPeak = Math.min(maxSpd, Math.sqrt(dist * a * 3600));

    const accelTime = vPeak / a;
    const accelDist = 0.5 * a * accelTime * accelTime / 3600;
    const decelTime = vPeak / a;
    const decelDist = 0.5 * a * decelTime * decelTime / 3600;
    const cruiseDist = Math.max(0, dist - accelDist - decelDist);
    const cruiseTime = cruiseDist / (vPeak / 3600);
    const sectionTime = accelTime + cruiseTime + decelTime + stopTime;

    if (elapsed >= currentT && elapsed < currentT + sectionTime) {
      const relT = elapsed - currentT;
      if (relT < accelTime) {
        return { active: true, km: startKm + 0.5 * a * relT * relT / 3600, speed: relT * a };
      }
      if (relT < accelTime + cruiseTime) {
        return { active: true, km: startKm + accelDist + (relT - accelTime) * (vPeak / 3600), speed: vPeak };
      }
      if (relT < accelTime + cruiseTime + decelTime) {
        const dt = relT - (accelTime + cruiseTime);
        const curSpd = Math.max(0, vPeak - dt * a);
        return { active: true, km: endKm - decelDist + curSpd * (dt / 3600) + 0.5 * a * dt * dt / 3600, speed: curSpd };
      }
      return { active: true, km: endKm, speed: 0 };
    }
    currentT += sectionTime;
  }
  return elapsed >= currentT ? { active: true, km: LEN, speed: 0 } : { active: false, km: -1, speed: 0 };
}

function getTrainState(t, nowSec) {
  if (t.simKm !== null && t.simKm >= 0) {
    return { active: t.simKm < LEN, km: t.simKm, speed: t.simSpeed, aspect: t.signalAspect || "CLEAR" };
  }
  const st = getScheduleTrainState(t, nowSec);
  return { ...st, aspect: t.signalAspect || "CLEAR" };
}

function updateOtherTrains(dt = 0) {
  const now = deviceSeconds();
  for (const t of trains) {
    const sched = getScheduleTrainState(t, now);
    if (!sched.active) {
      t.active = false;
      t.km = -1;
      t.speed = 0;
      t.simKm = null;
      t.simSpeed = 0;
      t.signalAspect = "CLEAR";
      continue;
    }
    if (t.simKm === null) {
      t.simKm = sched.km;
      t.simSpeed = sched.speed;
    } else if (sched.km > t.simKm && t.simSpeed < 1 && dt > 0) {
      t.simKm = Math.min(sched.km, t.simKm + (sched.speed / 3600) * dt);
    }
    t.active = true;
  }

  const activeList = trains.filter(t => t.active && t.simKm !== null).sort((a, b) => b.simKm - a.simKm);
  for (let i = 0; i < activeList.length; i++) {
    const t = activeList[i];
    const obstacles = [];
    for (let j = 0; j < i; j++) obstacles.push(activeList[j].simKm);
    if (distance > t.simKm && speed >= 0) {
      obstacles.push(distance);
    }

    const baseLim = Math.min(300, getBaseTrackSpeedLimitAt(t.simKm));
    const sig = evaluateBlockSignalsAt(t.simKm, obstacles, baseLim);
    t.signalAspect = sig.current.code;

    const sched = getScheduleTrainState(t, now);
    const desiredSpd = Math.min(sched.speed > 0 ? Math.max(sched.speed, 60) : 120, sig.current.speedLimit);

    if (dt > 0) {
      if (sig.current.code === "STOP" || desiredSpd <= 0) {
        t.simSpeed = Math.max(0, t.simSpeed - 4.0 * dt);
      } else if (t.simSpeed > desiredSpd + 1) {
        t.simSpeed = Math.max(desiredSpd, t.simSpeed - 2.0 * dt);
      } else if (t.simSpeed < desiredSpd - 1 && t.simKm < LEN - 0.05) {
        t.simSpeed = Math.min(desiredSpd, t.simSpeed + 1.0 * dt);
      }

      if (t.simSpeed > 0.05 && t.simKm < LEN) {
        const nextKm = Math.min(LEN, t.simKm + (t.simSpeed / 3600) * dt);
        let maxAllowedKm = nextKm;
        for (const obs of obstacles) {
          if (obs > t.simKm) {
            maxAllowedKm = Math.min(maxAllowedKm, obs - 0.12);
          }
        }
        if (maxAllowedKm <= t.simKm) {
          t.simSpeed = 0;
        } else {
          t.simKm = maxAllowedKm;
        }
      } else if (t.simSpeed <= 0.05) {
        t.simSpeed = 0;
      }
    }

    t.km = t.simKm;
    t.speed = t.simSpeed;
  }
}

function getTrain(id) {
  return trains.find(t => t.id === id);
}

function getAheadAhead() {
  const base = getTrain($("baseTrain").value);
  if (!base || !base.active) return { base, front: null, gap: null };
  const ahead = trains.filter(t => t.active && t.id !== base.id && t.km > base.km).sort((a, b) => a.km - b.km);
  const front = ahead[1] || ahead[0] || null;
  return { base, front, gap: front ? front.km - distance : null };
}

function calculateTargetSpeed() {
  const limit = getSectionSpeedLimit();
  const blockInfo = getMultiBlockStatus();

  if (!overtakeMode) {
    if (blockInfo.currentAspect.code !== "CLEAR") {
      $("autoExplanation").textContent = `5현시 폐색 [${blockInfo.currentAspect.name}] · 상한 ${limit} km/h (${blockInfo.spec.meters}m)`;
    } else {
      $("autoExplanation").textContent = "추월 모드 OFF · 폐색 진행";
    }
    $("autoLimit").textContent = `${limit} km/h`;
    return limit;
  }

  const info = getAheadAhead();
  if (!info.front) {
    $("autoExplanation").textContent = `추월 모드 ON (폐색 무시) · 앞앞차 미검출 · 제한 ${limit} km/h`;
    $("autoLimit").textContent = `${limit} km/h`;
    return limit;
  }

  const g = info.gap;
  let allowed = limit;
  if (g <= 0.2) allowed = 0;
  else if (g < targetGap * 0.5) allowed = Math.min(limit, 60);
  else if (g < targetGap * 0.75) allowed = Math.min(limit, 120);
  else if (g < targetGap) allowed = Math.min(limit, 180);
  else if (g < targetGap + 1) allowed = Math.min(limit, 260);

  $("autoExplanation").textContent = `추월 모드 ON (폐색 무시) · ${info.front.id} 간격 ${g.toFixed(2)} km`;
  $("autoLimit").textContent = `${Math.round(allowed)} km/h`;
  return allowed;
}

function updateTimetable() {
  const body = $("timetable");
  body.innerHTML = "";
  stations.forEach((s, i) => {
    let state, cls;
    if (arrived || distance > s.km + 0.15) {
      state = "운행 완료"; cls = "completed";
    } else if (Math.abs(distance - s.km) <= 0.15) {
      if (i === 0 && distance === 0 && speed === 0) {
        state = "운행 전"; cls = "pending";
      } else {
        state = "운행 중"; cls = "running";
      }
    } else if (distance > s.km) {
      state = "운행 완료"; cls = "completed";
    } else {
      state = "운행 전"; cls = "pending";
    }
    const tr = document.createElement("tr");
    tr.className = cls;
    [s.name, formatSec(s.arr), formatSec(s.dep), `${s.km.toFixed(1)} km`, state].forEach(v => {
      const td = document.createElement("td");
      td.textContent = v;
      tr.appendChild(td);
    });
    body.appendChild(tr);
  });
}

function updateOtherTable() {
  const body = $("otherTrains");
  body.innerHTML = "";
  const now = deviceSeconds();
  for (const t of trains) {
    const st = getTrainState(t, now);
    let actualStatus, cls;
    if (st.km >= LEN - 0.1) { actualStatus = "운행 완료"; cls = "completed"; }
    else if (st.active) {
      const aspLabel = st.aspect === "STOP" ? " · 정지신호" : (st.aspect === "CALL_ON" ? " · 경계신호" : (st.aspect === "CAUTION" ? " · 주의신호" : (st.aspect === "REDUCED" ? " · 감속신호" : "")));
      actualStatus = `운행 중${aspLabel}`;
      cls = "running";
    }
    else if (now < t.departure) { actualStatus = "운행 전"; cls = "pending"; }
    else { actualStatus = "운행 완료"; cls = "completed"; }

    const row = document.createElement("tr");
    row.className = cls;
    const diff = st.km - distance;
    [
      t.id,
      actualStatus,
      st.active ? `${st.km.toFixed(1)} km` : "-",
      st.active ? `${Math.round(st.speed)} km/h` : "-",
      st.active ? `${diff >= 0 ? "+" : ""}${diff.toFixed(1)} km` : "-"
    ].forEach(v => {
      const td = document.createElement("td");
      td.textContent = v;
      row.appendChild(td);
    });
    body.appendChild(row);
  }
}

function getSelectedYardStation() {
  const select = $("yardStationSelect");
  const isSignal = select && select.value === "signal";
  if (isSignal) {
    return { isSignal: true, idx: -1, name: "신호장", km: -1, platformKey: signalStationPlatform.key };
  }
  const idx = Math.max(0, Math.min(stations.length - 1, Number(select ? select.value : 0) || 0));
  const st = stations[idx];
  return { isSignal: false, idx, name: st.name, km: st.km, platformKey: st.platform.key };
}

function populateYardStationSelect() {
  const sel = $("yardStationSelect");
  if (!sel) return;
  const old = sel.value;
  sel.innerHTML = "";
  stations.forEach((st, i) => {
    const o = document.createElement("option");
    o.value = String(i);
    o.textContent = st.name;
    sel.appendChild(o);
  });
  const signalOption = document.createElement("option");
  signalOption.value = "signal";
  signalOption.textContent = "신호장";
  sel.appendChild(signalOption);
  const currentOrNextIdx = getCurrentOrNextStopStationIndex();
  lastAutoYardIndex = currentOrNextIdx;
  sel.value = old === "signal"
    ? "signal"
    : String(currentOrNextIdx);
}

function updateStationTrackDiagram() {
  const diagram = $("stationTrackDiagram");
  const body = $("stationTrackTrains");
  const select = $("yardStationSelect");
  if (!diagram || !body || !select || !stations.length) return;
  if (select.options.length !== stations.length + 1) populateYardStationSelect();
  if (select.value !== "signal") syncYardStationToCurrentOrNext();

  const st = getSelectedYardStation();
  const isSignal = st.isSignal;
  const pattern = resolvePattern(st.platformKey);
  const now = deviceSeconds();
  const nearbyMap = new Map();

  if (!isSignal) {
    for (const t of trains) {
      const state = getTrainState(t, now);
      if (state.active && Math.abs(state.km - st.km) <= 1.0) {
        nearbyMap.set(t.id, {
          id: t.id, kind: "other", km: state.km, delta: state.km - st.km,
          detail: Math.abs(state.km - st.km) <= 0.04 ? "정차 중" : (state.km < st.km ? "역 접근 중" : "역 통과/출발"),
          departure: t.departure
        });
      }
    }
    if (Math.abs(distance - st.km) <= 1.0) {
      nearbyMap.set(userTrainId, {
        id: userTrainId, kind: "own", km: distance, delta: distance - st.km,
        detail: Math.abs(distance - st.km) <= 0.04 && speed < 1.5 ? "정차 중" : (distance < st.km ? "역 접근 중" : "역 통과/출발"),
        departure: now
      });
    }
  }

  const platformCount = (pattern.match(/-/g) || []).length;
  const railCount = (pattern.match(/\|/g) || []).length;
  const capacity = railCount;

  const yardKey = `${currentRouteKey}:${isSignal ? "signal" : st.idx}`;
  let slotIds = yardSlotOwnerMap.get(yardKey);
  if (!slotIds || slotIds.length !== capacity) {
    slotIds = Array.from({ length: capacity }, () => null);
    yardSlotOwnerMap.set(yardKey, slotIds);
  }

  const assigned = Array.from({ length: capacity }, (_, i) => {
    const lockedId = slotIds[i];
    if (lockedId && nearbyMap.has(lockedId)) {
      return nearbyMap.get(lockedId);
    }
    slotIds[i] = null;
    return null;
  });

  const alreadyLockedIds = new Set(slotIds.filter(Boolean));
  const candidates = [...nearbyMap.values()]
    .filter(item => !alreadyLockedIds.has(item.id))
    .sort((a, b) => Math.abs(a.delta) - Math.abs(b.delta) || a.departure - b.departure);

  for (const item of candidates) {
    const emptyIdx = slotIds.findIndex(v => v === null);
    if (emptyIdx < 0) break;
    slotIds[emptyIdx] = item.id;
    assigned[emptyIdx] = item;
  }

  const occupiedCount = assigned.filter(Boolean).length;

  $("platformFixedBadge").textContent = `고정 배선 (${st.platformKey}) · 승강장 ${platformCount}개 · 일반선로 | ${railCount}개`;

  diagram.innerHTML = "";
  const patternRow = document.createElement("div");
  patternRow.className = "track-pattern";
  patternRow.setAttribute("aria-label", `${st.name} 선로 배선도`);

  let platformIndex = 0;
  for (const ch of pattern) {
    const span = document.createElement("span");
    span.className = "track-symbol";
    span.textContent = ch === " " ? "\u00a0" : ch;
    if (ch === "-") {
      span.classList.add("platform");
      span.title = `홈 ${++platformIndex} (고정)`;
    } else if (ch === "|") {
      span.classList.add("empty");
      span.title = "일반선로 · 비어 있음 (고정)";
    } else if (ch === "!") {
      span.classList.add("empty");
      span.title = "고속선 선로 · 비어 있음 (고정)";
    } else {
      span.style.visibility = "hidden";
    }
    patternRow.appendChild(span);
  }

  const symbols = [...patternRow.children];
  const railPositions = symbols.map((el, i) => pattern[i] === "|" ? i : -1).filter(i => i >= 0);
  railPositions.forEach((pos, railIndex) => {
    const train = assigned[railIndex];
    if (!train) return;
    const el = symbols[pos];
    el.classList.remove("empty");
    el.classList.add(train.kind === "own" ? "own" : "other");
    el.title = `일반선로 ${railIndex + 1}번 (칸 고정) · ${train.id} 점유 · ${train.detail}`;
  });
  diagram.appendChild(patternRow);

  body.innerHTML = "";
  for (let i = 0; i < capacity; i++) {
    const train = assigned[i] || null;
    const row = document.createElement("tr");
    row.className = train ? (train.kind === "own" ? "own" : "other") : "empty";
    [
      `일반선로 | ${i + 1}`,
      train ? `${train.delta.toFixed(2)} km · ${train.delta < 0 ? "역 전방" : "역 후방"}` : "-",
      train ? train.id : "-",
      train ? `${train.detail} · 칸 고정` : "비어 있음"
    ].forEach(v => {
      const td = document.createElement("td");
      td.textContent = v;
      row.appendChild(td);
    });
    body.appendChild(row);
  }

  $("stationTrackStatus").textContent =
    `${activeRoute.name} · ${st.name} (${st.platformKey}) · 승강장 ${platformCount}개 · 일반선로 | ${railCount}개 · 최대 진입 가능 열차 ${capacity}대 · 반경 1km 내 열차 ${nearbyMap.size}편 · 점유 고정 ${occupiedCount}대${isSignal ? " · 신호장 선택 상태" : ""}`;
}

function updateTrack() {
  const box = $("trackMarks");
  box.innerHTML = "";

  const nsList = neutralSections[currentRouteKey] || [];
  nsList.forEach(ns => {
    const nm = document.createElement("div");
    nm.className = "neutral-mark";
    if (ns.kind === "A-D") nm.classList.add("ad");
    else if (ns.kind === "D-D") nm.classList.add("dd");
    const leftPct = (ns.start / LEN) * 100;
    const widthPct = Math.max(0.6, ((ns.end - ns.start) / LEN) * 100);
    nm.style.left = `${leftPct}%`;
    nm.style.width = `${widthPct}%`;
    nm.title = `절연구간 [${nsKindLabel(ns.kind)}]: ${ns.name} (${ns.start}~${ns.end} km · 통과제한 ${ns.limit} km/h)`;
    box.appendChild(nm);
  });

  activeRoute.majorMarks.forEach(p => {
    const l = document.createElement("div");
    l.className = "tracklabel";
    l.style.left = `${(p.k / LEN) * 100}%`;
    l.textContent = p.n;
    box.appendChild(l);
  });

  const u = document.createElement("div");
  u.className = "mark user";
  u.style.left = `${Math.max(0, Math.min(100, (distance / LEN) * 100))}%`;
  u.title = userTrainId;
  box.appendChild(u);

  trains.filter(t => t.km >= 0 && t.km <= LEN).forEach(t => {
    const m = document.createElement("div");
    m.className = "mark";
    m.style.left = `${(t.km / LEN) * 100}%`;
    m.title = t.id;
    box.appendChild(m);
  });

  const info = getAheadAhead();
  if (overtakeMode && info.front) {
    const m = document.createElement("div");
    m.className = "mark target";
    m.style.left = `${(info.front.km / LEN) * 100}%`;
    m.title = "앞앞차";
    box.appendChild(m);
  }
}

function render() {
  updateTrainTypeAndNo();
  const baseLimit = getBaseTrackSpeedLimitAt(distance);
  const secLimit = getSectionSpeedLimit();
  const ni = nextStationIndex();
  const nextLimit = ni >= 0 && typeof stations[ni].limit === "number" ? stations[ni].limit : secLimit;
  const distToNext = ni >= 0 ? stations[ni].km - distance : Infinity;
  const warnSpeed = nextLimit < secLimit && distToNext <= 3;

  const blinkLimit = nextLimit < secLimit && distToNext > 0 && distToNext <= 1.0;
  $("limitBox").classList.toggle("limit-blink", blinkLimit);

  const blockInfo = getMultiBlockStatus();
  const curSig = overtakeMode ? makeAspectObj("CLEAR", baseLimit) : blockInfo.currentAspect;
  const nxtSig = overtakeMode ? makeAspectObj("CLEAR", baseLimit) : blockInfo.nextAspect;

  renderSignalMast($("currentSignalMast"), curSig.lamps);
  renderSignalMast($("nextSignalMast"), nxtSig.lamps);

  $("currentSignalName").textContent = curSig.name;
  $("currentSignalName").className = curSig.cls;
  $("currentSignalDetail").textContent = overtakeMode
    ? "추월 모드 ON · 폐색 무시"
    : (curSig.code === "CLEAR"
      ? `진행 · 제한 ${curSig.speedLimit} km/h (설정된 현재 구간 제한속력)`
      : `${curSig.name} · 제한 ${curSig.speedLimit} km/h`);

  $("nextSignalName").textContent = nxtSig.name;
  $("nextSignalName").className = nxtSig.cls;
  $("nextSignalDetail").textContent = overtakeMode
    ? "추월 모드 ON · 폐색 무시"
    : (nxtSig.code === "CLEAR"
      ? `진행 · 제한 ${nxtSig.speedLimit} km/h (설정된 현재 구간 제한속력)`
      : `${nxtSig.name} · 제한 ${nxtSig.speedLimit} km/h`);

  $("blockSectionInfo").textContent = `${blockInfo.spec.series} ${blockInfo.spec.lineType} · ${blockInfo.spec.meters}m (${blockInfo.blockKm.toFixed(2)} km)`;
  $("blockSectionInfo").className = blockInfo.occupiedBlocks > 0 ? "warntext" : "good";
  if (overtakeMode) {
    $("blockOccupancyBadge").textContent = `추월 모드 · 폐색 무시 (${blockInfo.occupiedBlocks}구간 점유)`;
    $("blockOccupancyBadge").style.background = "#8a5d25";
  } else if (blockInfo.occupiedBlocks > 0) {
    $("blockOccupancyBadge").textContent = `다중폐색 허용 · 전방 ${blockInfo.occupiedBlocks}구간 점유 (${curSig.name} ${curSig.speedLimit}km/h)`;
    $("blockOccupancyBadge").style.background = "#8a5d25";
  } else {
    $("blockOccupancyBadge").textContent = "다중폐색 허용 · 전방 0구간 점유";
    $("blockOccupancyBadge").style.background = "#174b3a";
  }

  const nInfo = getNeutralInfo();
  const nDistEl = $("neutralDist");
  const nStateEl = $("neutralState");
  if (nInfo.active) {
    const passLimit = nInfo.active.limit ?? secLimit;
    const kindText = nsKindLabel(nInfo.active.kind);
    const safeNeutral = power <= 0;
    const overPassSpeed = speed > passLimit + 1;
    nDistEl.textContent = `절연구간 [${kindText}] 통과 중! (${nInfo.active.name} · 통과제한 ${passLimit} km/h)`;
    nDistEl.className = (!safeNeutral || overPassSpeed) ? "bad" : "good";
    if (!safeNeutral) {
      nStateEl.textContent = `${kindText} · 고장 위험! N/제동 · 제한 ${passLimit} km/h`;
      nStateEl.style.background = "#943947";
    } else if (overPassSpeed) {
      nStateEl.textContent = `${kindText} · 통과속도 초과! (${passLimit} km/h 이하)`;
      nStateEl.style.background = "#943947";
    } else {
      const canSwitch = isMetroTrain(userTrainType) && nInfo.active.kind === "A-D";
      nStateEl.textContent = `${kindText} · 정상 통과 · 제한 ${passLimit} km/h${canSwitch ? " · G로 교직전환" : ""}`;
      nStateEl.style.background = "#174b3a";
    }
  } else if (nInfo.next) {
    const rem = nInfo.remain;
    const passLimit = nInfo.next.limit ?? secLimit;
    const kindText = nsKindLabel(nInfo.next.kind);
    const remText = rem <= 1.0 ? `${Math.round(rem * 1000)} m` : `${rem.toFixed(2)} km`;
    nDistEl.textContent = `${remText} 남음 · [${kindText}] ${nInfo.next.name} (통과제한 ${passLimit} km/h)`;
    if (rem <= 1.0) {
      nDistEl.className = "bad";
      nStateEl.textContent = `${kindText} · 중립/제동 · 제한 ${passLimit} km/h`;
      nStateEl.style.background = "#943947";
    } else if (rem <= 3.0) {
      nDistEl.className = "warntext";
      nStateEl.textContent = `${kindText} · 전방 접근 · 제한 ${passLimit} km/h`;
      nStateEl.style.background = "#8a5d25";
    } else {
      nDistEl.className = "good";
      nStateEl.textContent = `${kindText} · 제한 ${passLimit} km/h`;
      nStateEl.style.background = "#27364a";
    }
  } else {
    nDistEl.textContent = "남은 절연구간 없음";
    nDistEl.className = "muted";
    nStateEl.textContent = "정상";
    nStateEl.style.background = "#27364a";
  }

  if (!nInfo.active && !isDieselTrain(userTrainType) && trackPowerAt(distance) !== trainPowerMode()) {
    nStateEl.textContent = trackPowerAt(distance) === "DC" ? "직류(DC)구간 · 역행 시 고장" : "AC/DC 불일치 · 역행 시 고장";
    nStateEl.style.background = "#943947";
  }

  $("modeATC").classList.toggle("active", signalMode === "ATC");
  $("modeATS").classList.toggle("active", signalMode === "ATS");
  $("modeATP").classList.toggle("active", signalMode === "ATP");
  $("ackButton").classList.toggle("active", !atsAckPending && signalMode === "ATS");
  $("signalStatusText").textContent =
    `현재 신호모드: ${signalMode} · ${signalMode === "ATS" ? (atsAckPending ? "ATS 경보 확인(ACK) 필요" : "ATS 경보 확인 완료") : "ATS 경보 확인(ACK) 대기 상태 없음"}`;

  $("speed").textContent = Math.round(speed);
  $("speedbar").style.width = `${Math.min(100, (speed / maxLimitSpeed) * 100)}%`;
  $("distance").textContent = formatDistance();
  $("station").textContent = currentStationName();
  $("next").textContent = ni < 0 ? "종착역" : stations[ni].name;
  $("notch").textContent = notchLabel;
  $("limit").textContent = `${secLimit} km/h`;
  $("vehLimit").textContent = `${maxLimitSpeed} km/h`;

  if (isMetroTrain(userTrainType)) {
    const tp = trackPowerAt(distance);
    const mismatch = !nInfo.active && tp !== acdcMode;
    $("acdcMode").textContent = `${acdcMode === "DC" ? "DC (직류)" : "AC (교류)"} · 선로 ${tp}${mismatch ? " · 불일치! 역행 금지" : ""}`;
    $("acdcMode").className = mismatch ? "bad" : (acdcMode === "DC" ? "warntext" : "good");
    $("acdcButton").classList.toggle("active", acdcMode === "DC");
  }

  if (isDieselTrain(userTrainType)) {
    $("vcb").textContent = vcb ? "ON" : "OFF";
    $("pant").textContent = pantograph ? "ON" : "OFF";
    $("diesel").textContent = dieselEngine ? "ON" : "OFF";
    const h = Math.floor(propaneSecLeft / 3600);
    const m = Math.floor((propaneSecLeft % 3600) / 60);
    const s = Math.floor(propaneSecLeft % 60);
    const pct = ((propaneSecLeft / PROPANE_MAX_SEC) * 100).toFixed(1);
    $("propaneTime").textContent = `${h}시간 ${String(m).padStart(2, "0")}분 ${String(s).padStart(2, "0")}초 (${pct}%)`;
  } else {
    $("vcb").textContent = vcb ? "ON" : "OFF";
    $("pant").textContent = pantograph ? "상승" : "하강";
  }

  $("status").textContent = arrived ? "운행 완료" : emergency ? "비상제동" : speed > 0.1 ? "주행" : "정차";
  $("turnout").textContent = turnout;
  $("leftStatus").textContent = `${leftDoor ? "열림" : "닫힘"} · ${allowL ? "허가" : "허가 없음"}`;
  $("rightStatus").textContent = `${rightDoor ? "열림" : "닫힘"} · ${allowR ? "허가" : "허가 없음"}`;
  $("permitL").classList.toggle("active", allowL);
  $("permitR").classList.toggle("active", allowR);
  $("turnL").classList.toggle("active", turnout === "좌측");
  $("turnS").classList.toggle("active", turnout === "직진");
  $("turnR").classList.toggle("active", turnout === "우측");
  $("overtake").textContent = `추월 모드 ${overtakeMode ? "ON" : "OFF"}`;
  $("overtake").classList.toggle("active", overtakeMode);
  $("gapSetting").textContent = `${targetGap.toFixed(1)} km`;
  $("emergencyStatus").textContent = emergency ? "작동" : "해제";

  const over = speed > secLimit + 1;
  $("overspeed").textContent = over ? (overStart !== null ? `초과 ${Math.floor((performance.now() - overStart) / 1000)}초` : "초과") : "정상";
  $("overspeed").className = over ? "bad" : "good";
  $("speedWarning").textContent = blinkLimit ? `감속 즉시 필요! (${nextLimit} km/h)` : (warnSpeed ? `감속 필요 (${nextLimit} km/h)` : "정상");
  $("speedWarning").className = blinkLimit ? "bad" : (warnSpeed ? "warntext" : "good");
  $("vigilance").textContent = warningStart !== null ? "경고" : "정상";
  $("vigilance").className = warningStart !== null ? "bad" : "good";

  const info = getAheadAhead();
  $("frontFront").textContent = info.front ? info.front.id : "미검출";
  $("gap").textContent = info.gap === null ? "- km" : `${info.gap.toFixed(2)} km`;
  $("gapStatus").textContent = !overtakeMode ? "대기" : !info.front ? "기준 열차 대기" : info.gap <= targetGap ? "간격 조절" : "간격 확보";
  syncClock();
}

function passStations() {
  while (stationIndex < stations.length && distance >= stations[stationIndex].km) {
    if (stationIndex === 0) { stationIndex++; continue; }
    const s = stations[stationIndex];
    if (stationIndex === stations.length - 1) {
      if (distance >= LEN) {
        distance = LEN; speed = 0; power = 0; notchLabel = "N"; arrived = true;
        log(`${activeRoute.endName} 도착`);
      }
      break;
    }
    if (overtakeMode || distance > s.km + 0.2) { stationIndex++; continue; }
    break;
  }
}

function handleNeutralFault(ns, reason) {
  const nowMs = performance.now();
  if (nowMs - lastNeutralFault < 2000) return;
  lastNeutralFault = nowMs;

  const prev = prevStationObj();
  playWarningSound();
  stopWarningSound();
  const why = reason || (ns ? `${ns.name} [${nsKindLabel(ns.kind)} · 통과제한 ${ns.limit} km/h]을(를) 중립(N) 또는 제동단이 아닌 역행(${notchLabel}) 상태로 통과했습니다.` : "차량 고장");
  alert(`⚠️ 차량 고장!\n${why}\n전역인 '${prev.name}'(${prev.km} km)부터 다시 시작합니다.`);

  distance = prev.km;
  speed = 0;
  power = 0;
  notchLabel = "N";
  emergency = false;
  ebToLimit = false;
  stationIndex = stations.findIndex(s => s.name === prev.name);
  if (stationIndex < 0) stationIndex = 0;
  lastAutoYardIndex = null;
  syncAcdcToTrack();
  log(`[차량 고장] ${why} → ${prev.name}역 복귀`);
}

function tick(now) {
  const dt = Math.min((now - lastFrame) / 1000, 0.1);
  lastFrame = now;
  syncClock();
  updateOtherTrains(dt);

  const limit = getSectionSpeedLimit();
  const blockInfo = getMultiBlockStatus();
  targetSpeed = calculateTargetSpeed();

  if (isDieselTrain(userTrainType) && (vcb || dieselEngine)) {
    propaneSecLeft = Math.max(0, propaneSecLeft - dt);
    if (propaneSecLeft === 0) {
      power = 0; notchLabel = "N"; vcb = false; dieselEngine = false;
      log("프로판 가스 소진 · 엔진 정지");
    }
  }

  let acceleration = 0;
  if (emergency) {
    acceleration = -5;
  } else if (power > 0) {
    if (checkPowerReady() && direction !== 0) acceleration = power * 0.36;
    else { power = 0; notchLabel = "N"; }
  } else if (power < 0) {
    acceleration = power * 0.36;
  }

  if (!overtakeMode && !emergency && direction === 1) {
    if (blockInfo.currentAspect.code === "STOP") {
      power = 0;
      notchLabel = "N";
      acceleration = Math.min(acceleration, -2.5);
    } else if (speed > blockInfo.currentAspect.speedLimit + 0.5) {
      acceleration = Math.min(acceleration, -1.6);
    }
  }

  if (overtakeMode && !emergency) {
    const info = getAheadAhead();
    if (info.front && info.gap !== null) {
      const g = info.gap;
      if (g <= 0.2) acceleration = Math.min(acceleration, -1.8);
      else if (g < targetGap * 0.5) acceleration = Math.min(acceleration, -1.4);
      else if (g < targetGap * 0.75) acceleration = Math.min(acceleration, -0.9);
      else if (g < targetGap) acceleration = Math.min(acceleration, -0.36);
    }
    if (speed > targetSpeed + 1) acceleration = Math.min(acceleration, -1.8);
  }

  if (speed >= maxLimitSpeed && acceleration > 0) acceleration = 0;
  speed = Math.max(0, Math.min(maxLimitSpeed, speed + acceleration * dt));

  if (!overtakeMode && direction === 1 && blockInfo.currentAspect.code === "STOP" && speed <= 0.15) {
    speed = 0;
  }

  if (emergency && ebToLimit && speed <= limit) {
    speed = limit;
    emergency = false; ebToLimit = false;
    power = 0; notchLabel = "N";
    overStart = null; overWarnStart = null;
    log(`제한속도(${limit} km/h) 도달 · 비상제동 해제`);
  }

  if (emergency || speed <= limit + 1) {
    overStart = null;
    overWarnStart = null;
  } else {
    const nowMs = performance.now();
    if (overStart === null) overStart = nowMs;
    if (nowMs - overStart >= 10000) {
      if (overWarnStart === null) {
        overWarnStart = nowMs;
        overBeepCount = 0;
        log(`제한속도(${limit} km/h) 10초 초과 · 경고`);
      }
      const ow = nowMs - overWarnStart;
      while (overBeepCount < 10 && ow >= overBeepCount * 1400) {
        playWarningSound();
        overBeepCount++;
      }
      if (ow >= 14000) {
        overStart = null; overWarnStart = null;
        applyEmergency();
        ebToLimit = true;
        log(`제한속도 초과 · ${limit} km/h까지 비상제동`);
      }
    }
  }

  if (speed > 0.05 && direction !== 0 && !arrived) {
    distance = Math.max(0, Math.min(LEN, distance + direction * speed / 3600 * dt));
  }

  const nInfo = getNeutralInfo();
  if (!isDieselTrain(userTrainType) && speed > 0.1 && power > 0) {
    if (nInfo.active) {
      handleNeutralFault(nInfo.active);
    } else {
      const tp = trackPowerAt(distance);
      const mp = trainPowerMode();
      if (tp !== mp) {
        handleNeutralFault(null, tp === "DC"
          ? (isMetroTrain(userTrainType) ? "직류(DC)구간인데 교직전환을 하지 않고 역행(" + notchLabel + ")했습니다." : "직류(DC)구간에서 역행(" + notchLabel + ")했습니다. 이 차종은 교류 전용입니다.")
          : "교류(AC)구간인데 DC 상태로 역행(" + notchLabel + ")했습니다.");
      }
    }
  }

  if (distance >= LEN && direction === 1 && !arrived) {
    distance = LEN; speed = 0; power = 0; notchLabel = "N"; arrived = true;
    log(`${activeRoute.endName} 도착`);
  }
  if (distance <= 0 && direction === -1) {
    distance = 0; speed = 0;
  }

  const since = performance.now() - vigilanceLast;
  if (since > 55000 && warningStart === null && !emergency) {
    warningStart = performance.now();
    warningBeepCount = 0;
    log("경계장치 경고");
  }
  if (warningStart !== null && !emergency) {
    const w = performance.now() - warningStart;
    while (warningBeepCount < 10 && w >= warningBeepCount * 1400) {
      playWarningSound();
      warningBeepCount++;
    }
    if (w >= 14000) {
      warningStart = null;
      applyEmergency();
      log("경계장치 응답 없음 · 비상제동");
    }
  }

  passStations();
  render();
  updateTimetable();
  updateOtherTable();
  updateTrack();
  updateStationTrackDiagram();
  requestAnimationFrame(tick);
}

function pedalPress() {
  initAudio();
  if (emergency) {
    releaseBrake();
    $("pedalTime").textContent = `최근 입력: ${deviceTimeText()}`;
    return;
  }
  vigilanceLast = performance.now();
  warningStart = null;
  warningBeepCount = 0;
  stopWarningSound();
  $("pedalTime").textContent = `최근 입력: ${deviceTimeText()}`;
}

function toggleOvertake() {
  initAudio();
  overtakeMode = !overtakeMode;
  log(`추월 모드 ${overtakeMode ? "ON · 폐색 무시" : "OFF · 폐색 적용"}`);
  render();
  updateTrack();
}

function notchUp() {
  initAudio();
  if (power < 0) setNotch(power === -1 ? "N" : `B${Math.abs(power) - 1}`);
  else if (power === 0) setNotch("P1");
  else setNotch(`P${Math.min(5, power + 1)}`);
}

function notchDown() {
  initAudio();
  if (power > 0) setNotch(power === 1 ? "N" : `P${power - 1}`);
  else if (power === 0) setNotch("B1");
  else setNotch(`B${Math.min(5, Math.abs(power) + 1)}`);
}

$("routeSelect").addEventListener("change", e => { initAudio(); changeRoute(e.target.value); });
$("trainTypeSelect").addEventListener("change", () => { updateTrainTypeAndNo(); syncAcdcToTrack(); updateTrack(); render(); });
$("customTrainType").addEventListener("input", () => { updateTrainTypeAndNo(); updateTrack(); render(); });
$("trainNoInput").addEventListener("input", () => { updateTrainTypeAndNo(); updateTrack(); render(); });

$("startStationSelect").addEventListener("change", () => {
  const st = stations[Number($("startStationSelect").value)];
  if (st) $("startKmInput").value = st.km;
});
$("applyStart").addEventListener("click", () => applyStartPoint(Number($("startKmInput").value)));
$("saveGame").addEventListener("click", saveGameData);
$("loadGame").addEventListener("click", loadGameData);

$("forward").addEventListener("click", () => setDirection(1));
$("reverse").addEventListener("click", () => setDirection(-1));
$("vcbButton").addEventListener("click", toggleVCB);
$("pantButton").addEventListener("click", togglePantograph);
$("dieselButton").addEventListener("click", toggleDiesel);
$("acdcButton").addEventListener("click", toggleAcdcMode);
$("coast").addEventListener("click", () => setNotch("N"));
$("eb").addEventListener("click", applyEmergency);
$("release").addEventListener("click", releaseBrake);

$("modeATC").addEventListener("click", () => setSignalMode("ATC"));
$("modeATS").addEventListener("click", () => setSignalMode("ATS"));
$("modeATP").addEventListener("click", () => setSignalMode("ATP"));
$("ackButton").addEventListener("click", pressACK);

$("turnL").addEventListener("click", () => setTurnout("좌측"));
$("turnS").addEventListener("click", () => setTurnout("직진"));
$("turnR").addEventListener("click", () => setTurnout("우측"));
$("permitL").addEventListener("click", () => togglePermission("L"));
$("permitR").addEventListener("click", () => togglePermission("R"));
$("leftDoor").addEventListener("click", () => toggleDoor("L"));
$("rightDoor").addEventListener("click", () => toggleDoor("R"));

$("pedal").addEventListener("click", pedalPress);
$("overtake").addEventListener("click", toggleOvertake);
$("setGap").addEventListener("click", () => {
  initAudio();
  const v = Number($("gapInput").value);
  if (Number.isFinite(v) && v >= 0.5 && v <= 20) {
    targetGap = v;
    log(`목표 간격 ${v.toFixed(1)} km`);
    render();
  } else {
    alert("목표 간격은 0.5~20km로 입력하세요.");
  }
});
$("baseTrain").addEventListener("change", () => { render(); updateTrack(); });
$("yardStationSelect").addEventListener("change", updateStationTrackDiagram);

document.querySelectorAll("[data-notch]").forEach(b => {
  b.addEventListener("click", () => setNotch(b.dataset.notch));
});

document.addEventListener("keydown", e => {
  initAudio();
  if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
  if (e.code === "Space") {
    e.preventDefault();
    if (!heldKeys.has("Space")) pedalPress();
    heldKeys.add("Space");
    return;
  }
  if (e.code === "ArrowUp" || e.code === "ArrowDown") {
    e.preventDefault();
    e.stopPropagation();
  }
  if (heldKeys.has(e.code)) return;
  heldKeys.add(e.code);

  const k = e.key.toLowerCase();
  if (k === "f") setDirection(1);
  else if (k === "r") setDirection(-1);
  else if (k === "o") toggleVCB();
  else if (k === "p") togglePantograph();
  else if (k === "i" && isDieselTrain(userTrainType)) toggleDiesel();
  else if (k === "g" && isMetroTrain(userTrainType)) toggleAcdcMode();
  else if (k === "c") setNotch("N");
  else if (k === "t") toggleOvertake();
  else if (k === "w") toggleDoor("L");
  else if (k === "e") toggleDoor("R");
  else if (k === "a") togglePermission("L");
  else if (k === "d") togglePermission("R");
  else if (k === "4") setTurnout("좌측");
  else if (k === "5") setTurnout("직진");
  else if (k === "6") setTurnout("우측");
  else if (e.key === "ArrowUp") notchUp();
  else if (e.key === "ArrowDown") notchDown();
});

document.addEventListener("keyup", e => heldKeys.delete(e.code));
window.addEventListener("blur", () => heldKeys.clear());

changeRoute("gyeongbu");
populateYardStationSelect();
updateStationTrackDiagram();
log("시뮬레이터 시작 · KTX 배차간격 30분 · 5현시(등 5개) 폐색 적용");
requestAnimationFrame(tick);
</script>
</body>
</html>
