import fs from 'node:fs';

const data=JSON.parse(fs.readFileSync('timeline.json','utf8'));
const duration=data.seconds+1.6;
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
const sprite=(kind,cls='')=>`<canvas class="sprite ${cls}" data-sprite="${kind}" width="${kind==='shade'?54:34}" height="${kind.endsWith('-face')?30:52}" data-layout-ignore></canvas>`;
const map=(id,contents)=>`<section class="scene" id="${id}"><canvas class="map" data-map="${id}" width="480" height="270" data-layout-ignore></canvas><div class="scene-content">${contents}</div></section>`;
const plate=(id,label,main)=>`<div id="${id}" class="item-card"><span>${label}</span><b>${main}</b></div>`;
const sparkles=(name,n)=>`<div class="particles ${name}" data-layout-ignore>${Array.from({length:n},(_,i)=>`<i style="--x:${(i*97+41)%750+95}px;--y:${(i*61+20)%235+76}px;--color:${['#d3b3ff','#ffd46b','#93f9cb','#8cbdff'][i%4]}"></i>`).join('')}</div>`;
const maps=[
  map('intro',`<div class="title-game"><small>一 分 钟 学 会</small><h1>AI 上下文</h1><p>把「改到晚上八点」写进正确的通知</p></div>
    ${sprite('player','hero-intro')}${sprite('bot','bot-intro')}
    <div class="alert intro-alert"><i>!</i><b>无法确认活动</b></div>${sparkles('stars',19)}`),
  map('missing',`${sprite('player','hero-archive')}${sprite('bot','bot-archive')}
    <div class="hint-panel definition"><b>上下文</b><span>模型这次回答时能参考的信息</span></div>
    <div class="cards inventory">${plate('inv-0','输入 01','当前问题')}${plate('inv-1','输入 02','前面的聊天')}${plate('inv-2','输入 03','本次提供的资料')}</div>`),
  map('send',`${sprite('player','hero-archive')}${sprite('bot','bot-archive')}
    <div class="send-lane"><div class="document-stack">${plate('send-prev','前面的聊天','周六读书会<br>原定晚上七点')}${plate('send-now','当前问题','改到晚上八点')}</div><div class="send-arrow">➜</div><div class="result-ticket"><span>生成通知</span><b>周六读书会</b><strong>晚上八点</strong><small>已明确活动和时间</small></div></div>
    <div class="result-badge"><b>✓ 找到活动</b></div>${sparkles('reward',15)}`),
  map('window',`${sprite('shade','monster')}${sprite('player','hero-cave')}${sprite('bot','bot-cave')}
    <div class="capacity-hud"><div><b>上下文窗口</b><span>容量示意</span></div><div class="meter"><div class="meter-fill"></div><div class="meter-guides" data-layout-ignore></div></div><small class="meter-state">本次能放入的信息有限</small></div>
    <div class="monster-tag">过长的对话</div><div class="tokens" data-layout-ignore>${Array.from({length:14},(_,i)=>`<i style="left:${204+(i*93)%460}px;top:${168+(i*41)%155}px"><span></span><span></span><span></span></i>`).join('')}</div>
    <div class="limit-stamp">容量告急</div><div class="compressed">早期消息 → 摘要或节选</div><div class="hit-light" data-layout-ignore></div>`),
  map('conflict',`${sprite('player','hero-hall')}${sprite('bot','bot-hall')}
    <div class="conflict-title">哪份通知有效？</div><div class="compare"><div class="file old"><span>周六读书会 · 初稿</span><b>晚上七点</b><small>活动室二楼</small><i class="file-status rejected">旧版作废</i></div><div class="versus">?</div><div class="file new"><span>周六读书会 · 更新稿</span><b>晚上八点</b><small>活动室二楼</small><i class="file-status accepted">以这份为准</i></div></div>
    <div class="conflict-callout">先标明版本，再生成通知。</div>`),
  map('clear',`${sprite('player','hero-outro')}${sprite('bot','bot-outro')}
    <div class="clear-banner"><small>QUEST CLEAR</small><h1>任务完成</h1></div><div class="clear-checklist"><div class="check-row"><i>✓</i><span>给出当前任务和最新版</span></div><div class="check-row"><i>✓</i><span>打开原文，核对日期、时间和地点</span></div></div>${sparkles('victory',27)}`)
].join('\n');

const name=(scene,index)=>((scene===0&&index===0)||(scene===4&&index===0))?'见习员':'档案助手';
const emphasis=['晚上八点','哪场活动','上下文窗口','上下文','前面的聊天','原定晚上七点','容量','摘要或节选','旧版作废','最新版','日期、时间和地点'];
function cueText(text){
  const pattern=new RegExp('('+emphasis.join('|')+')','g');
  return text.split(pattern).map(chunk=>{
    const target=emphasis.includes(chunk);
    return `${target?'<strong>':''}${[...chunk].map(char=>`<span class="glyph">${char===' '?'&nbsp;':esc(char)}</span>`).join('')}${target?'</strong>':''}`;
  }).join('');
}
const lines=data.scenes.map((scene,i)=>scene.lines.map((line,j)=>{
  const speaker=name(i,j);
  return `<div id="line-${i}-${j}" class="line" aria-label="${esc(line.text)}"><div class="speaker ${speaker==='见习员'?'speaker-player':''}">${speaker}</div><div class="dialogue-text">${cueText(line.text)}</div></div>`;
}).join('')).join('');
const level=data.scenes.map((scene,i)=>`<span class="level-name" id="level-${i}">${scene.section}</span>`).join('');
const html=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>AI 上下文科普</title><style>${fs.readFileSync('style.css','utf8')}</style><script src="assets/gsap.min.js"></script></head><body>
<main id="root" data-composition-id="main" data-start="0" data-duration="${duration}" data-width="1920" data-height="1080"><div class="game">
${maps}<div class="screen-crt" data-layout-ignore></div><div class="hud"><div class="badge"><i data-layout-ignore></i>AI 上下文科普</div><div class="level"><span class="level-dot" data-layout-ignore></span>${level}</div><div class="demo">虚构任务演示</div></div>
<div class="dialogue" aria-label="角色对白"><div class="portrait">${sprite('player-face','portrait-player')}${sprite('bot-face','portrait-bot')}</div>${lines}<span class="dialogue-next" data-layout-ignore>▼</span></div><div class="end-progress" data-layout-ignore><div></div></div>
<div class="wipe" data-layout-ignore>${Array.from({length:12},(_,i)=>`<i style="left:${i%6*160}px;top:${Math.floor(i/6)*270}px"></i>`).join('')}</div></div>
<audio id="audio" src="output/mix.wav" data-start="0" data-duration="${duration}" data-track-index="1" data-volume="1"></audio>
</main><script>window.TIMELINE=${JSON.stringify(data).replaceAll('<','\\u003c')};window.FILM_DURATION=${duration};</script><script>${fs.readFileSync('pixel.js','utf8')}</script><script>${fs.readFileSync('motion.js','utf8')}</script></body></html>`;
fs.writeFileSync('index.html',html);
fs.writeFileSync('video-info.json',JSON.stringify({duration,width:1920,height:1080,fps:data.fps},null,2));
