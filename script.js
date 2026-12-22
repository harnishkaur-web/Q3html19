(function(){
 function $(i){return document.getElementById(i)}
 function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
 var CLASS=[["Personal identifiers", "Names, phone numbers, home addresses, ID numbers, roll numbers and photos of faces. One detail alone may be enough to find a person."], ["Financial details", "Bank, card and UPI details, salary slips, fee receipts, loan papers and price quotes for a named person."], ["Health information", "Medical reports, prescriptions, sick-leave notes and anything about a person's body or health."], ["Customer records", "Job cards, orders, complaints and contact lists. They belong to the customer and to the business, not to you."], ["Confidential employer or institution material", "Internal notes, unpublished results, question papers, staff lists, price lists and plans not meant to be shared."]];
 var STEPS=[["Decide what to remove", "Use the five kinds of data on the earlier page. If the task does not need a detail, take it out."], ["Replace with plain labels", "Write [CUSTOMER 1] or [STUDENT 2]. Use the same label for the same person each time, so the text still makes sense."], ["Do not leave hints", "Do not keep initials, the last digits of a number, or a line like \"the lady from Block C\". Hints can point to a person."], ["Keep the key apart", "If you keep a list that matches labels to real names, store it somewhere separate. Never put it in the same file or in the prompt."], ["Work on a copy, then export a new file", "Never edit the original. Save a new masked copy and inspect that copy."]];
 var RULE=[["Find the rule", "Look in the assignment brief, the student handbook, the workshop rules or the employer policy."], ["Ask if it is not clear", "Ask your instructor, supervisor or the office that looks after it. Ask before you use the tool, not after."], ["Use only an approved tool", "If your institution or employer names a tool, use that one for this task."], ["If AI is not allowed, do not use it", "Masked or not, a banned use stays banned."]];
 var CLUES=[["A black box drawn over text", "The box is a shape on top. The words can still sit underneath, and copy and paste may bring them out."], ["White text on a white page", "You cannot see it. A search or a select-all will find it."], ["A picture that is cropped or made small", "The full picture can still be inside the file."], ["Comments and tracked changes", "Old versions of a sentence, and notes from other people, can stay in the file."], ["File properties", "Some files store an author name, a device name and dates."], ["Hidden rows, sheets or layers", "Hidden is not deleted. The data is still there."]];
 var SAFE=[["Open the exported copy fresh", "Do not trust the screen you were editing. Open the saved file again."], ["Select all and copy", "Paste into a plain notepad. See if any real name or number comes out."], ["Search for real details", "Search for the real name, phone number and place that you removed. You should find nothing."], ["Check the extras", "Look at comments, tracked changes, hidden sheets and file properties."], ["If anything real appears, start again", "Go back to a clean copy of the original and mask again. Do not patch the same file."]];
 var PARTS=[["Where and how AI helped", "Say what the tool did, for example \"suggested headings\" or \"drafted a reply\"."], ["What you gave it", "Say what you supplied, for example \"only my own rough notes\". Say that no personal or confidential details were entered."], ["What you changed", "Say what you rewrote, checked or corrected yourself."], ["Who is responsible", "You are. The tool is not."]];
 var SETTINGS=[["Academic work", "Pattern: \"I used [tool name] to [task]. I gave it [what]. I changed [what]. I am responsible for the final work.\" Check the assignment brief first. Some tasks do not allow AI at all."], ["Workplace", "Pattern: \"Used [approved tool] to draft a reply. No customer details were entered. Checked by [name] before sending.\" Check the employer rule. Some employers ask you to tell your supervisor before you use any tool."], ["Public posts, notices or presentations", "Pattern: \"Draft help from an AI tool. Facts checked and edited by [name].\" Check the rule of the page, group or organisation. Where a label is asked for, add it."]];
 var TRY=["The task (made up details only)", "Which details does the task need?", "Which details will I remove or replace, and with which labels?", "What is the rule here, and who can I ask?", "My disclosure sentence"];
 var CBU=["I know the rule for this task, or I have asked the right person.", "AI is allowed here, and I am using an approved tool.", "I removed or replaced every detail the task does not need.", "I opened the exported copy and searched it for real details.", "I will disclose, in the form the rule asks for.", "If I am unsure, I will ask before I paste."];
 var QZ=[{"q": "You want AI to help write a polite reply to a customer. The job card has a name, a phone number and an address. What do you do first?", "o": ["Paste the whole card, because more detail gives a better reply", "Check the rule first, then share only what the task needs", "Remove the phone number and paste the rest of the card", "Paste it and ask the AI to ignore the personal details"], "a": 1, "e": "The rule comes first. Then share only what the task needs, with labels in place of names. A reply does not need the address."}, {"q": "You draw a black box over a name in a PDF and share the file. Is the name safe?", "o": ["Yes, because nobody can see the name now", "Yes, if the box is big enough to cover it", "Not always. The text can still be in the file, so inspect the copy", "Only if you also change the name of the file"], "a": 2, "e": "A box is a shape on top. The text may still be underneath. Mask properly, export a new copy and inspect it."}, {"q": "Your college rule says AI is not allowed for an assignment. You mask your notes and paste them anyway. What is true?", "o": ["Masking made the use allowed", "It is fine if the tool is free to use", "It is fine if you disclose it a week later", "Masking does not make a banned use allowed"], "a": 3, "e": "Masking protects data. It does not give permission. The host rule decides whether AI may be used at all."}, {"q": "Which is the best disclosure sentence?", "o": ["I used an approved tool to suggest headings, gave it only my notes, rewrote the text and am responsible.", "I used some tools while working on this, and I think the result is good enough to submit.", "An AI tool wrote most of it, so any mistakes belong to the tool and its makers.", "I do not need to mention it, because I changed some words after the tool gave me the text."], "a": 0, "e": "A good disclosure says how AI helped, what you gave it, what you changed and that you are responsible."}, {"q": "You have exported your masked copy. What should you do before using it?", "o": ["Send it at once, because you already masked it", "Delete the original so nobody can compare the two", "Open it fresh, copy all text, search for real details and check comments and properties", "Ask the AI tool whether the file looks safe"], "a": 2, "e": "Inspect the exported file itself. Do not trust the screen you edited, and do not ask the tool to judge it."}];
 var S={q:0,score:0,done:{},tr:{},cb:{}};

 function sv(tag,attrs){var e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(var k in attrs)e.setAttribute(k,attrs[k]);return e}
 function btn(cls,txt){var b=el('button',cls,txt);b.type='button';return b}
 function count(o){var n=0;for(var k in o)if(o[k])n++;return n}

 /* ---------- sound (Web Audio, no files) ---------- */
 var KEY='saa-mask-sound',ctx=null,started=false,muted=false;
 try{muted=localStorage.getItem(KEY)==='off'}catch(e){}
 /* each note: [frequency, start, length, wave, end frequency] */
 var SND={
  tap:[[520,0,.05,'triangle']],
  next:[[440,0,.07,'sine'],[660,.06,.09,'sine']],
  back:[[520,0,.07,'sine'],[350,.06,.09,'sine']],
  correct:[[660,0,.09,'triangle'],[990,.08,.14,'triangle']],
  wrong:[[220,0,.14,'sawtooth',180],[165,.13,.2,'sawtooth',130]],
  flip:[[300,0,.14,'sine',900]],
  reveal:[[500,0,.1,'sine'],[750,.08,.1,'sine'],[1000,.16,.18,'sine']],
  lock:[[180,0,.06,'square'],[120,.07,.09,'square']],
  copy:[[900,0,.04,'square'],[1200,.06,.05,'square']],
  stamp:[[140,0,.12,'square',60]],
  win:[[523,0,.14,'triangle'],[659,.12,.14,'triangle'],[784,.24,.14,'triangle'],[1047,.36,.4,'triangle']]
 };
 function play(name,delay){
  if(muted||!started)return;
  var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  if(!ctx)ctx=new AC();
  if(ctx.state==='suspended')ctx.resume();
  var t0=ctx.currentTime+(delay||0);
  SND[name].forEach(function(n){
   var o=ctx.createOscillator(),g=ctx.createGain(),s=t0+n[1];
   o.type=n[3];o.frequency.setValueAtTime(n[0],s);
   if(n[4])o.frequency.exponentialRampToValueAtTime(n[4],s+n[2]);
   g.gain.setValueAtTime(n[3]==='square'||n[3]==='sawtooth'?.04:.1,s);
   g.gain.exponentialRampToValueAtTime(.001,s+n[2]);
   o.connect(g);g.connect(ctx.destination);o.start(s);o.stop(s+n[2]+.02);
  });
 }
 document.addEventListener('click',function(){started=true},true);
 function paintSound(){
  var b=$('soundBtn');
  b.setAttribute('aria-pressed',muted?'false':'true');
  b.setAttribute('aria-label',muted?'Sound effects off. Tap to turn on':'Sound effects on. Tap to mute');
  b.querySelector('use').setAttribute('href',muted?'#i-mute':'#i-sound');
 }
 $('soundBtn').addEventListener('click',function(){muted=!muted;try{localStorage.setItem(KEY,muted?'off':'on')}catch(e){}paintSound();play('tap')});
 paintSound();

 /* ---------- navigation and locking ---------- */
 var lines=[].slice.call(document.querySelectorAll('.line'));
 var toMask=lines.filter(function(l){return !l.getAttribute('data-keep')});
 var flipped={},xrayed={},picked={},opened={};
 var PICKS=4;
 var gates={
  redact:function(){var n=toMask.filter(function(l){return l.classList.contains('masked')}).length;return n>=toMask.length?'':'Mask every unneeded line in both lanes ('+n+' of '+toMask.length+').'},
  vault:function(){var n=count(flipped);return n>=CLASS.length?'':'Flip all the cards ('+n+' of '+CLASS.length+').'},
  xray:function(){var n=count(xrayed);return n>=CLUES.length?'':'X-ray every spot ('+n+' of '+CLUES.length+').'},
  build:function(){var n=count(picked);return n>=PICKS?'':'Pick the honest line for each part ('+n+' of '+PICKS+').'},
  sets:function(){var n=count(opened);return n>=SETTINGS.length?'':'Open all the settings ('+n+' of '+SETTINGS.length+').'},
  checks:function(){var n=count(S.cb);return n>=CBU.length?'':'Tick all the checks ('+n+' of '+CBU.length+').'},
  quiz:function(){return S.q>=QZ.length?'':'Answer all the questions correctly ('+S.q+' of '+QZ.length+').'}
 };
 var slides=[].slice.call(document.querySelectorAll('.slide')),i=0,total=slides.length,ready=false,wasDone={},toastTimer=null;
 var back=$('back'),next=$('next'),pos=$('pos'),fill=$('fill');
 var gated=slides.filter(function(s){return s.getAttribute('data-gate')}).map(function(s){return s.getAttribute('data-gate')});
 gated.forEach(function(){$('tally').appendChild(el('i'))});
 function updateLock(){
  var g=slides[i].getAttribute('data-gate'),msg=g?gates[g]():'';
  if(g)$('g-'+g).textContent=msg;
  next.disabled=!!msg&&i!==total-1;
  pos.textContent=(i+1)+' / '+total+(next.disabled?' · Finish the task to continue':'');
  var done=0;
  gated.forEach(function(name,k){
   var ok=!gates[name]();if(ok)done++;
   $('tally').children[k].className=ok?'d':'';
   if(ok&&!wasDone[name]&&ready){wasDone[name]=true;toast('Task done ✓');play('reveal',.25)}
  });
  $('tally').setAttribute('aria-label',done+' of '+gated.length+' tasks done');
 }
 function toast(t){var x=$('toast');x.textContent=t;x.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(function(){x.classList.remove('on')},1800)}
 function show(n,p){
  i=Math.max(0,Math.min(total-1,n));
  slides.forEach(function(s,k){s.classList.toggle('on',k===i)});
  document.body.classList.toggle('intro',i===0);
  back.disabled=i===0;
  next.textContent=i===total-1?'Start over':'Next';
  fill.style.width=((i+1)/total*100)+'%';
  updateLock();window.scrollTo(0,0);
  if(p!==false){try{history.replaceState(null,'','#'+(i+1))}catch(e){}}
 }
 $('startBtn').addEventListener('click',function(){play('next');show(1)});
 back.addEventListener('click',function(){play('back');show(i-1)});
 next.addEventListener('click',function(){
  if(i===total-1){try{history.replaceState(null,'','#1')}catch(e){}location.reload();return}
  var g=slides[i].getAttribute('data-gate');
  if(g&&gates[g]()){play('lock');updateLock();return}
  play('next');show(i+1);
 });
 document.addEventListener('keydown',function(e){
  var t=(e.target.tagName||'').toLowerCase();
  if(['input','select','textarea','button','a','summary'].indexOf(t)>-1)return;
  if(e.key==='ArrowRight'){started=true;if(next.disabled)play('lock');else if(i===0)$('startBtn').click();else next.click()}
  if(e.key==='ArrowLeft'&&i>0){started=true;play('back');show(i-1)}
 });

 /* ---------- lanes and redaction ---------- */
 var tb2=[].slice.call(document.querySelectorAll('#lane button')),pn=[].slice.call(document.querySelectorAll('.lp'));
 tb2.forEach(function(b,k){b.addEventListener('click',function(){
  tb2.forEach(function(x,m){x.setAttribute('aria-selected',m===k?'true':'false');pn[m].classList.toggle('on',m===k)});
  $('redactHint').textContent='';play('tap');
 })});
 function checkLane(panel){
  var left=[].filter.call(panel.querySelectorAll('.line'),function(l){return !l.getAttribute('data-keep')&&!l.classList.contains('masked')}).length;
  if(!left&&!panel.classList.contains('solved')){
   panel.classList.add('solved');tb2[pn.indexOf(panel)].classList.add('done');play('correct',.2);
   $('redactHint').textContent=pn.every(function(p){return p.classList.contains('solved')})?'Both lanes are masked.':'This lane is masked. Now open the other lane.';
  }
 }
 lines.forEach(function(l){l.addEventListener('click',function(){
  if(l.classList.contains('masked')||l.classList.contains('kept'))return;
  if(l.getAttribute('data-keep')){l.classList.add('kept');$('redactHint').textContent='Keep this one. The task needs the comment. Read it for names.';play('wrong');return}
  var field=l.textContent.split(':')[0];
  l.textContent=field+': '+(l.getAttribute('data-tag')||'removed');
  l.classList.add('masked');$('redactHint').textContent='';play('stamp');
  checkLane(l.closest('.lp'));updateLock();
 })});

 /* ---------- five kinds of data ---------- */
 CLASS.forEach(function(c,k){
  var b=btn('flip');b.setAttribute('aria-pressed','false');
  var f=el('span','face front');f.appendChild(el('b','',c[0]));f.appendChild(el('small','','Tap to flip'));
  b.appendChild(f);b.appendChild(el('span','face backf',c[1]));
  b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');flipped[k]=true;play('flip');updateLock()});
  $('cls').appendChild(b);
 });

 /* ---------- step paths ---------- */
 function steps(id,d){var o=$(id);d.forEach(function(x){var li=el('li');li.appendChild(el('b','',x[0]));li.appendChild(document.createTextNode(x[1]));o.appendChild(li)})}
 steps('rule',RULE);steps('mask',STEPS);steps('safe',SAFE);

 /* ---------- x-ray the file ---------- */
 var INSIDE=['Name still under the box','Phone number in white text','Full photo behind the crop','“Old draft: call Test Person”','Author: Test User · date stored','Hidden sheet: 12 names'];
 CLUES.forEach(function(c,k){
  var b=btn('xs');b.setAttribute('aria-expanded','false');
  var look=el('span','look');look.setAttribute('aria-hidden','true');
  b.appendChild(look);b.appendChild(el('span','inside',INSIDE[k]));b.appendChild(el('span','name',c[0]));
  b.addEventListener('click',function(){
   xrayed[k]=true;b.classList.add('done');
   [].forEach.call($('clues').children,function(x){x.setAttribute('aria-expanded',String(x===b))});
   var o=$('xrayOut');o.textContent='';o.appendChild(el('b','',c[0]));o.appendChild(document.createTextNode(c[1]));
   play('reveal');updateLock();
  });
  $('clues').appendChild(b);
 });

 /* ---------- disclosure builder ---------- */
 var CHOICE=[
  ['It suggested headings for my report.','I used some tools along the way.'],
  ['I gave it only my own rough notes. No personal or confidential details.','I gave it whatever was in the folder.'],
  ['I rewrote every section and checked the facts.','I changed a few words so it sounds like me.'],
  ['I am responsible for the final work.','Any mistakes belong to the tool.']
 ];
 var chosen=[];
 function renderBuilt(){
  var o=$('built');o.textContent='';o.appendChild(el('span','label','Your sentence'));
  var t=chosen.filter(Boolean).join(' ');
  o.appendChild(document.createTextNode(t||'Pick a line above to start.'));
 }
 PARTS.forEach(function(p,k){
  var d=el('div','part');d.appendChild(el('h3','',p[0]));d.appendChild(el('p','',p[1]));
  var ch=el('div','chips');
  var order=k%2?[1,0]:[0,1];
  order.forEach(function(j){
   var b=btn('chip',CHOICE[k][j]);
   b.addEventListener('click',function(){
    if(j===0){
     picked[k]=true;chosen[k]=CHOICE[k][0];d.classList.add('ok');
     [].forEach.call(ch.children,function(x){x.disabled=true;x.classList.remove('wrong')});
     b.classList.add('right');play('correct');renderBuilt();updateLock();
    }else{b.classList.add('wrong');b.disabled=true;play('wrong')}
   });
   ch.appendChild(b);
  });
  d.appendChild(ch);$('parts').appendChild(d);
 });
 renderBuilt();

 /* ---------- three settings ---------- */
 var pills=el('div','pills');pills.setAttribute('role','tablist');var setbox=el('div');
 function pickSet(k){
  opened[k]=true;
  [].forEach.call(pills.children,function(x,m){x.setAttribute('aria-selected',String(m===k));x.classList.toggle('seen',!!opened[m])});
  setbox.textContent='';setbox.className='setbox c'+k;setbox.appendChild(el('span','label',SETTINGS[k][0]));setbox.appendChild(document.createTextNode(SETTINGS[k][1]));
 }
 SETTINGS.forEach(function(s,k){
  var b=btn('c'+k,s[0]);b.setAttribute('role','tab');
  b.addEventListener('click',function(){pickSet(k);play('reveal');updateLock()});
  pills.appendChild(b);
 });
 $('sets').appendChild(pills);$('sets').appendChild(setbox);pickSet(0);

 /* ---------- try this: tap chips, typing optional ---------- */
 var IDEAS=[
  ['Write a polite “vehicle is ready” message','Group survey comments into themes','Suggest headings for my report'],
  ['Only the work status and pickup time','Only the comment text','Only my own rough notes'],
  ['Name → [CUSTOMER 1]; drop phone and address','Name → [R1]; drop roll number and phone','Nothing personal is in it'],
  ['Assignment brief. I can ask my instructor','Employer policy. I can ask my supervisor','Workshop rules. I can ask the office'],
  ['I used an approved tool to draft a reply. No customer details were entered. I checked it and I am responsible.','I used an approved tool to group comments. Names were replaced with labels. I checked the themes and I am responsible.','I used an approved tool to suggest headings. I gave it only my notes. I rewrote the text and I am responsible.']
 ];
 TRY.forEach(function(t,k){
  var d=el('div','ask'),l=el('label','',t);l.setAttribute('for','tr'+k);d.appendChild(l);
  var ch=el('div','chips'),a=el('textarea');a.id='tr'+k;a.hidden=true;
  IDEAS[k].forEach(function(v){
   var b=btn('chip',v);b.setAttribute('aria-pressed','false');
   b.addEventListener('click',function(){a.value=v;S.tr[k]=v;mark(b);play('tap')});
   ch.appendChild(b);
  });
  function mark(on){[].forEach.call(ch.children,function(x){if(!x.classList.contains('own'))x.setAttribute('aria-pressed',String(x===on))})}
  var own=btn('chip own','Type my own');own.setAttribute('aria-expanded','false');
  own.addEventListener('click',function(){a.hidden=!a.hidden;own.setAttribute('aria-expanded',String(!a.hidden));play('tap');if(!a.hidden)a.focus()});
  a.addEventListener('input',function(){S.tr[k]=a.value;mark(null)});
  ch.appendChild(own);d.appendChild(ch);d.appendChild(a);$('try').appendChild(d);
 });
 $('copyTry').addEventListener('click',function(){var t=['My try-this notes: AAI-E-MC3-S03-READ01',''];TRY.forEach(function(x,k){t.push(x+': '+(S.tr[k]||''))});var txt=t.join('\n'),m=$('tryMsg');function ok(){play('copy');m.textContent='Copied.'}function fb(){var a=document.createElement('textarea');a.value=txt;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){play('wrong');m.textContent='Copy did not work.'}document.body.removeChild(a)}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok,fb);else fb()});

 /* ---------- check before use ---------- */
 function stat(){
  var n=count(S.cb),s=$('cbuStat');s.textContent='';
  var m=el('span','meter'),f=el('i');f.style.width=(n/CBU.length*100)+'%';m.appendChild(f);
  s.appendChild(m);s.appendChild(el('b','',n+' of '+CBU.length+' checks done'));
 }
 CBU.forEach(function(t,k){
  var l=el('label','chk'),c=el('input');c.type='checkbox';
  c.addEventListener('change',function(){S.cb[k]=c.checked;stat();play(c.checked?'stamp':'back');updateLock()});
  l.appendChild(c);l.appendChild(el('span','',t));$('cbu').appendChild(l);
 });
 stat();

 /* ---------- quick check ---------- */
 function dots(){var d=$('qdots');d.textContent='';QZ.forEach(function(_,k){d.appendChild(el('i',k<S.q?'d':(k===S.q?'c':'')))})}
 function confetti(){
  var cols=['#5B76FF','#FFC168','#4FE0A8','#FF8A80','#F6F4EF'];
  for(var k=0;k<50;k++){var p=el('i','confetti');p.style.left=Math.random()*100+'vw';p.style.background=cols[k%5];p.style.animationDelay=Math.random()*.8+'s';document.body.appendChild(p);setTimeout(function(x){x.remove()},3600,p)}
 }
 function renderQ(){
  var box=$('quiz');box.textContent='';dots();
  if(S.q>=QZ.length){
   $('qprog').textContent='Finished';
   var d=el('div','trophy');d.appendChild(el('b','',S.score+' of '+QZ.length));d.appendChild(el('span','','correct on the first try'));box.appendChild(d);
   box.appendChild(el('p','','This check is for practice. If you missed one, read that page again.'));return;
  }
  var q=QZ[S.q];$('qprog').textContent='Question '+(S.q+1)+' of '+QZ.length;box.appendChild(el('p','qtext',q.q));
  var fb=el('div','fb');fb.setAttribute('role','status');fb.hidden=true;var tried=false;
  q.o.forEach(function(t,k){
   var b=btn('opt'),key=el('span','key','ABCD'.charAt(k));key.setAttribute('aria-hidden','true');
   b.appendChild(key);b.appendChild(el('span','',t));
   b.addEventListener('click',function(){
    if(b.disabled)return;
    if(k===q.a){
     if(!tried)S.score++;
     [].forEach.call(box.querySelectorAll('.opt'),function(o){o.disabled=true});b.classList.add('right');
     fb.textContent='Correct. '+q.e;fb.classList.add('ok');fb.hidden=false;play('correct');
     var last=S.q===QZ.length-1;
     var nb=btn('btn primary',last?'See result':'Next question');
     nb.addEventListener('click',function(){S.q++;renderQ();updateLock();if(S.q>=QZ.length){play('win');confetti()}else play('next')});
     box.appendChild(nb);nb.scrollIntoView({block:'nearest'});
    }else{tried=true;b.disabled=true;b.classList.add('wrong');fb.textContent='Not quite. Try another answer.';fb.hidden=false;play('wrong')}
   });
   box.appendChild(b);
  });
  box.appendChild(fb);
 }
 renderQ();
 var h=parseInt((location.hash||'').replace('#',''),10);show(isNaN(h)||h<1||h>total?0:h-1,false);
 ready=true;
})();
