(function(){
'use strict';
const $=id=>document.getElementById(id);
const rand=arr=>arr[Math.floor(Math.random()*arr.length)];
const clamp=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));

let state={product:0,market:0,morale:70,pitch:0,phase:0,step:0,idea:null,team:[],history:[]};
const PHASES=[
    {name:'金曜夜',icon:'🌙',steps:['idea','pitch','team']},
    {name:'土曜 朝',icon:'☀️',steps:['action','event']},
    {name:'土曜 昼',icon:'🌤️',steps:['action','event']},
    {name:'土曜 夜',icon:'🌙',steps:['action']},
    {name:'日曜 午前',icon:'🌅',steps:['action']},
    {name:'日曜 午後',icon:'🎤',steps:['pitch_prep']},
    {name:'最終ピッチ',icon:'🏆',steps:['pitch_q','pitch_q','pitch_q','result']}
];

function show(id){document.querySelectorAll('.screen').forEach(s=>s.style.display='none');$(id).style.display='flex'}
function updateStats(){
    ['product','market','morale','pitch'].forEach(k=>{
        $(`bar-${k}`).style.width=state[k]+'%';
        $(`val-${k}`).textContent=state[k];
    });
    if(state.phase<PHASES.length){
        $('phase-icon').textContent=PHASES[state.phase].icon;
        $('phase-name').textContent=PHASES[state.phase].name;
    }
}
function applyEffects(fx){
    if(fx.product)state.product=clamp(state.product+fx.product);
    if(fx.market)state.market=clamp(state.market+fx.market);
    if(fx.morale)state.morale=clamp(state.morale+fx.morale);
    if(fx.pitch)state.pitch=clamp(state.pitch+fx.pitch);
    updateStats();
}
function setEvent(icon,text){$('event-icon').textContent=icon;$('event-text').innerHTML=text}
function setChoices(choices){
    const el=$('choices');el.innerHTML='';
    choices.forEach(c=>{
        const btn=document.createElement('button');
        btn.className='choice-btn';
        btn.innerHTML=c.text+(c.hint?`<span class="effect">${c.hint}</span>`:'');
        btn.onclick=()=>{if(c.effects)applyEffects(c.effects);c.action&&c.action();};
        el.appendChild(btn);
    });
}

function startGame(){
    state={product:0,market:0,morale:70,pitch:0,phase:0,step:0,idea:null,team:[],history:[]};
    show('screen-game');updateStats();
    runStep();
}

function nextStep(){
    state.step++;
    const phase=PHASES[state.phase];
    if(state.step>=phase.steps.length){state.phase++;state.step=0;}
    if(state.phase>=PHASES.length){showResult();return}
    updateStats();runStep();
}

function runStep(){
    const phase=PHASES[state.phase];
    const stepType=phase.steps[state.step];
    $('team-display').style.display='none';
    updateStats();

    switch(stepType){
        case 'idea': phaseIdea();break;
        case 'pitch': phasePitch();break;
        case 'team': phaseTeam();break;
        case 'action': phaseAction();break;
        case 'event': phaseEvent();break;
        case 'pitch_prep': phasePitchPrep();break;
        case 'pitch_q': phasePitchQuestion();break;
        case 'result': showResult();break;
    }
}

function phaseIdea(){
    setEvent('💡','テーマが発表された！\n3つのアイデア候補から1つ選ぼう。');
    const pool=[...Scenarios.ideas].sort(()=>Math.random()-.5).slice(0,3);
    setChoices(pool.map(idea=>({
        text:`${idea.icon} ${idea.name}`,
        hint:`市場規模:${'⭐'.repeat(idea.market)} 難易度:${'🔥'.repeat(idea.difficulty)}`,
        effects:{market:idea.empathy*2,morale:5},
        action:()=>{state.idea=idea;nextStep()}
    })));
}

function phasePitch(){
    setEvent('🎤',`「${state.idea.name}」でピッチ！\n60秒で自分のアイデアを伝えよう。`);
    setChoices([
        {text:'情熱的に語る',hint:'士気UP / ピッチ力UP',effects:{morale:10,pitch:15},action:nextStep},
        {text:'データで説得する',hint:'市場理解UP / ピッチ力UP',effects:{market:10,pitch:10},action:nextStep},
        {text:'ビジョンを描く',hint:'ピッチ力大UP',effects:{pitch:20,morale:5},action:nextStep}
    ]);
}

function phaseTeam(){
    const members=[];
    for(let i=0;i<5;i++){
        members.push({
            name:rand(Scenarios.names)+rand(Scenarios.firstNames),
            role:Scenarios.roles[i%4],
            personality:rand(Scenarios.personalities)
        });
    }
    setEvent('👥','チームメンバーを勧誘しよう！\n最大3人まで選べます。');
    const selected=[];
    const el=$('choices');el.innerHTML='';
    members.forEach((m,i)=>{
        const btn=document.createElement('button');
        btn.className='choice-btn';
        btn.innerHTML=`${Scenarios.roleIcons[m.role]} ${m.name} (${m.role})<span class="effect">性格: ${m.personality}</span>`;
        btn.onclick=()=>{
            if(selected.includes(i)){selected.splice(selected.indexOf(i),1);btn.style.borderColor=''}
            else if(selected.length<3){selected.push(i);btn.style.borderColor='var(--accent)'}
        };
        el.appendChild(btn);
    });
    const confirmBtn=document.createElement('button');
    confirmBtn.className='btn primary';
    confirmBtn.textContent='チーム確定';
    confirmBtn.style.marginTop='12px';
    confirmBtn.onclick=()=>{
        state.team=selected.map(i=>members[i]);
        const hasEng=state.team.some(m=>m.role==='エンジニア');
        const hasDes=state.team.some(m=>m.role==='デザイナー');
        if(hasEng)applyEffects({product:10});
        if(hasDes)applyEffects({product:5,pitch:5});
        showTeam();nextStep();
    };
    el.appendChild(confirmBtn);
}

function showTeam(){
    if(state.team.length===0){$('team-display').style.display='none';return}
    $('team-display').style.display='flex';
    $('team-display').innerHTML=state.team.map(m=>`
        <div class="member-card">
            <div class="m-icon">${Scenarios.roleIcons[m.role]}</div>
            <div class="m-name">${m.name}</div>
            <div class="m-role">${m.role}</div>
        </div>
    `).join('');
}

function phaseAction(){
    showTeam();
    setEvent('⏰',`${PHASES[state.phase].name}のアクションを選択しよう。`);
    const actions=Scenarios.actions.sat;
    setChoices(actions.map(a=>{
        const fx={...a.effects};
        const hasRole=r=>state.team.some(m=>m.role===r);
        if(a.name==='プロトタイプ開発'&&hasRole('エンジニア'))fx.product+=10;
        if(a.name==='顧客インタビュー'&&hasRole('マーケター'))fx.market+=5;
        const fxText=Object.entries(fx).filter(([,v])=>v!==0).map(([k,v])=>{
            const names={product:'製品',market:'市場',morale:'士気',pitch:'ピッチ'};
            return`${names[k]}${v>0?'+':''}${v}`;
        }).join(' / ');
        return{text:`${a.icon} ${a.name}`,hint:fxText,effects:fx,action:nextStep};
    }));
}

function phaseEvent(){
    const event=rand(Scenarios.events);
    setEvent(event.positive?'✨':'⚡',event.text);
    if(event.choices){
        setChoices(event.choices.map(c=>({text:c.text,effects:c.effects,action:nextStep})));
    }else{
        applyEffects(event.effects);
        setChoices([{text:'続ける →',action:nextStep}]);
    }
}

function phasePitchPrep(){
    setEvent('📝','最終ピッチの構成を選ぼう！');
    setChoices([
        {text:'🔥 課題→解決策→デモ（ストーリー重視）',hint:'ピッチ力+15',effects:{pitch:15},action:nextStep},
        {text:'📊 市場→ビジネスモデル→数字（ロジック重視）',hint:'ピッチ力+10 / 市場+5',effects:{pitch:10,market:5},action:nextStep},
        {text:'💡 ビジョン→チーム→情熱（エモーション重視）',hint:'ピッチ力+10 / 士気+10',effects:{pitch:10,morale:10},action:nextStep}
    ]);
}

let pitchQIdx=0;
function phasePitchQuestion(){
    const pool=[...Scenarios.pitchQuestions].sort(()=>Math.random()-.5);
    const q=pool[pitchQIdx%pool.length];
    pitchQIdx++;
    setEvent('🎙️',`審査員の質問:\n「${q.q}」`);
    const shuffled=[...q.answers].sort(()=>Math.random()-.5);
    setChoices(shuffled.map(a=>({
        text:a.text,
        effects:{pitch:a.score*5},
        action:nextStep
    })));
}

function showResult(){
    show('screen-result');
    const total=state.product+state.market+state.morale+state.pitch;
    const ranks=[
        {min:280,rank:'🏆',title:'優勝おめでとう！',msg:'審査員全員が絶賛！あなたのチームが最優秀賞を獲得しました。'},
        {min:220,rank:'🥈',title:'準優勝！',msg:'僅差で優勝を逃しましたが、素晴らしいピッチでした。'},
        {min:160,rank:'🏅',title:'入賞！',msg:'審査員から高評価。続けていけば大きな成果が出るはず。'},
        {min:100,rank:'💫',title:'惜しい！',msg:'いくつかの改善点が見られました。次回に活かしましょう。'},
        {min:0,rank:'🔄',title:'再挑戦！',msg:'今回は思うようにいきませんでした。諦めずにもう一度！'}
    ];
    const r=ranks.find(r=>total>=r.min);
    $('result-rank').textContent=r.rank;
    $('result-title').textContent=r.title;
    $('result-scores').innerHTML=`
        <div class="rs-item"><div class="rs-label">🔧 製品完成度</div><div class="rs-val">${state.product}/100</div></div>
        <div class="rs-item"><div class="rs-label">📊 市場理解度</div><div class="rs-val">${state.market}/100</div></div>
        <div class="rs-item"><div class="rs-label">💪 チーム士気</div><div class="rs-val">${state.morale}/100</div></div>
        <div class="rs-item"><div class="rs-label">🎤 ピッチ力</div><div class="rs-val">${state.pitch}/100</div></div>
    `;
    $('result-feedback').textContent=r.msg;

    // Radar chart
    const canvas=$('radar-chart');
    const ctx=canvas.getContext('2d');
    const cx=150,cy=150,maxR=110;
    ctx.clearRect(0,0,300,300);
    const labels=['製品','市場','士気','ピッチ'];
    const values=[state.product,state.market,state.morale,state.pitch];
    const colors=['#3b82f6','#f59e0b','#10b981','#a855f7'];
    // Grid
    for(let i=1;i<=5;i++){
        ctx.beginPath();
        for(let j=0;j<4;j++){
            const angle=Math.PI*2*j/4-Math.PI/2;
            const r=maxR*i/5;
            const x=cx+Math.cos(angle)*r;
            const y=cy+Math.sin(angle)*r;
            j===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
        }
        ctx.closePath();ctx.strokeStyle='rgba(255,255,255,.1)';ctx.stroke();
    }
    // Data
    ctx.beginPath();
    values.forEach((v,i)=>{
        const angle=Math.PI*2*i/4-Math.PI/2;
        const r=maxR*v/100;
        const x=cx+Math.cos(angle)*r;
        const y=cy+Math.sin(angle)*r;
        i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
    });
    ctx.closePath();ctx.fillStyle='rgba(16,185,129,.2)';ctx.fill();ctx.strokeStyle='#10b981';ctx.lineWidth=2;ctx.stroke();
    // Labels
    labels.forEach((l,i)=>{
        const angle=Math.PI*2*i/4-Math.PI/2;
        const x=cx+Math.cos(angle)*(maxR+20);
        const y=cy+Math.sin(angle)*(maxR+20);
        ctx.fillStyle='#8899b5';ctx.font='12px Inter';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillText(l,x,y);
    });
}

// Bindings
$('btn-start').onclick=()=>{pitchQIdx=0;startGame()};
$('btn-howto').onclick=()=>show('screen-howto');
$('btn-back-title').onclick=()=>show('screen-title');
$('btn-retry').onclick=()=>{pitchQIdx=0;startGame()};
$('btn-to-title').onclick=()=>show('screen-title');
show('screen-title');
})();
