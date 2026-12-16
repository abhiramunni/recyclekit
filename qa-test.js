const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/recyclekit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const txt=s=>$(s).textContent;
setTimeout(()=>{
 try{
  ok(txt('#intro h1')==='RecycleKit','intro title');
  click($('#intro'));ok($('#intro').classList.contains('hide'),'intro tap-to-skip');
  ok($('.heroImg').getAttribute('src')==='recyclekit-hero.webp','hero image');
  ok($('.flatImg').getAttribute('src')==='recyclekit-flatlay.webp','flatlay image');
  ok(txt('#statItems')==='36','36 items stat');
  ok($$('#itemGrid .item').length===36,'36 lookup cards');
  ok($$('#filterChips .chip').length===6,'6 filter chips');
  ok($$('#binRow .binBtn').length===5,'5 bin buttons');
  ok($$('#guideList details').length===8,'8 guides');
  ok($$('#auditList .check').length===10,'10 audit items');
  ok($$('#challengeList .check').length===7,'7 challenge days');
  ok(!$('#coach').classList.contains('hide'),'coach visible first visit');
  click($('#coachBtn'));ok(txt('#coachTitle').includes('Sort Line'),'coach step2');
  click($('#coachBtn'));click($('#coachBtn'));ok($('#coach').classList.contains('hide'),'coach ends');
  ok(JSON.parse(w.localStorage.getItem('recyclekit-v1')).seen===true,'seen persisted');
  // game: answer all 12 correctly using data-bin
  let expected=0,streak=0;
  for(let r=0;r<12;r++){
    const bin=$('#itemName').getAttribute('data-bin');
    ok(['wet','dry','haz','ew','rej'].includes(bin),'round '+(r+1)+' valid bin');
    click($('[data-bin-btn="'+bin+'"]'));
    expected+=10+Math.min(streak*2,10);streak++;
    ok(txt('#feedback').startsWith('Correct.'),'round '+(r+1)+' correct feedback');
    ok(txt('#scoreLabel')===String(expected),'round '+(r+1)+' score '+expected);
    // double answer must not change score
    click($('[data-bin-btn="wet"]'));
    ok(txt('#scoreLabel')===String(expected),'round '+(r+1)+' no double score');
    click($('#nextBtn'));
  }
  ok(txt('#itemName')==='Sort Line complete','game completes');
  ok(expected===210,'perfect score 210 got '+expected);
  ok(txt('#statBest')==='210','best persisted in stat');
  ok(JSON.parse(w.localStorage.getItem('recyclekit-v1')).best===210,'best in localStorage');
  // restart + wrong answer
  click($('#restartBtn'));
  ok(txt('#roundLabel')==='Round 1 of 12','restart round');
  const bin=$('#itemName').getAttribute('data-bin');
  const wrong=bin==='wet'?'dry':'wet';
  click($('[data-bin-btn="'+wrong+'"]'));
  ok(txt('#feedback').startsWith('Not quite'),'wrong feedback');
  ok(txt('#scoreLabel')==='0','wrong score 0');
  ok(txt('#streakLabel')==='0','wrong streak 0');
  // lookup search
  $('#search').value='batter';$('#search').dispatchEvent(new w.Event('input',{bubbles:true}));
  ok($$('#itemGrid .item').length===2,'search battery 2 (AA + laptop)');
  $('#search').value='pizza';$('#search').dispatchEvent(new w.Event('input',{bubbles:true}));
  ok($$('#itemGrid .item').length===1&&txt('#itemGrid').includes('Reject'),'pizza box reject');
  $('#search').value='zzzz';$('#search').dispatchEvent(new w.Event('input',{bubbles:true}));
  ok($$('#itemGrid .item').length===0,'search no results');
  ok(txt('#lookupCount').includes('0 of 36'),'lookup count 0');
  $('#search').value='';$('#search').dispatchEvent(new w.Event('input',{bubbles:true}));
  click($('[data-filter="haz"]'));
  ok($$('#itemGrid .item').length===5,'hazardous filter 5');
  click($('[data-filter="ew"]'));
  ok($$('#itemGrid .item').length===5,'e-waste filter 5');
  click($('[data-filter="wet"]'));
  ok($$('#itemGrid .item').length===7,'wet filter 7');
  click($('[data-filter="dry"]'));
  ok($$('#itemGrid .item').length===9,'dry filter 9');
  click($('[data-filter="rej"]'));
  ok($$('#itemGrid .item').length===10,'reject filter 10');
  click($('[data-filter="all"]'));
  ok($$('#itemGrid .item').length===36,'all filter 36');
  // audit
  const boxes=$$('#auditList input');
  boxes[0].checked=true;boxes[0].dispatchEvent(new w.Event('change',{bubbles:true}));
  boxes[1].checked=true;boxes[1].dispatchEvent(new w.Event('change',{bubbles:true}));
  ok(txt('#auditScore')==='20%','audit 20%');
  ok(txt('#statAudit')==='20%','stat audit 20%');
  ok(txt('#auditNext').includes('hazardous box'),'audit next win');
  boxes[0].checked=false;boxes[0].dispatchEvent(new w.Event('change',{bubbles:true}));
  ok(txt('#auditScore')==='10%','audit uncheck 10%');
  // challenge
  const ch=$$('#challengeList input');
  ch[0].checked=true;ch[0].dispatchEvent(new w.Event('change',{bubbles:true}));
  ok(JSON.parse(w.localStorage.getItem('recyclekit-v1')).challenge.length===1,'challenge persisted');
  // compost: 4 people regular = 1.4kg, bin 65L? 1.4*45=63 -> 65
  ok(txt('#cWet')==='1.4 kg','compost wet 1.4');
  ok(txt('#cBin')==='65 L','compost bin 65L got '+txt('#cBin'));
  ok(txt('#cBrown')==='5.9 kg','compost browns 5.9 got '+txt('#cBrown'));
  ok(txt('#cReady')==='8–10 weeks','compost ready balcony');
  $('#people').value='2';$('#people').dispatchEvent(new w.Event('input',{bubbles:true}));
  ok(txt('#cWet')==='0.7 kg','compost 2 people 0.7');
  ok(txt('#peopleVal')==='2','people label');
  $('#space').value='garden';$('#space').dispatchEvent(new w.Event('change',{bubbles:true}));
  ok(txt('#cReady')==='6–8 weeks','compost garden ready');
  // copy (no clipboard in jsdom -> toast fallback)
  click($('#copyBtn'));ok(txt('#toast').includes('RecycleKit summary'),'copy fallback toast');
  // erase two-tap
  click($('#eraseBtn'));ok(txt('#eraseBtn').includes('Tap again'),'erase armed');
  click($('#eraseBtn'));
  ok(txt('#auditScore')==='0%','erase audit 0');
  ok(txt('#statBest')==='—','erase best cleared');
  ok(JSON.parse(w.localStorage.getItem('recyclekit-v1')).challenge.length===0,'erase challenge');
  ok(!/[\u{1F300}-\u{1FAFF}]/u.test(html),'no pictographic emoji');
  ok(!/lorem/i.test(html),'no lorem ipsum');
  ok(errors.length===0,'zero uncaught errors: '+errors.join('; '));
 }catch(e){fail++;fails.push('EXCEPTION '+e.stack)}
 console.log('PASS '+pass+' FAIL '+fail);
 if(fails.length)console.log(fails.join('\n'));
 process.exit(fail?1:0);
},400);
