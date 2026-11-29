const tl = gsap.timeline({paused:true});
window.__timelines = {main:tl};
const data = window.TIMELINE;
const fps = data.fps;
const scenes = Object.fromEntries(data.scenes.map(scene=>[scene.id,scene]));
const start = id=>scenes[id].from/fps;
const cue = (id,index)=>start(id)+scenes[id].lines[index].from/fps;
const enter = (target,at,vars={})=>tl.from(target,{opacity:0,y:16,duration:.4,ease:'power3.out',...vars},at);
const hop = (target,at,vars={})=>tl.to(target,{y:-11,duration:.2,ease:'power1.out',yoyo:true,repeat:1,...vars},at);
const sceneSwitch = at=>{
  tl.to('.wipe i',{opacity:1,duration:.055,stagger:.018,ease:'none'},at-.245);
  tl.to('.wipe i',{opacity:0,duration:.064,stagger:{each:.018,from:'end'},ease:'none'},at+.04);
};

data.scenes.forEach((scene,i)=>{
  const at=scene.from/fps;
  if(i){
    sceneSwitch(at);
    tl.set('#'+data.scenes[i-1].id+',#level-'+(i-1),{opacity:0},at);
  }
  tl.set('#'+scene.id+',#level-'+i,{opacity:1},at);
  tl.from('#'+scene.id+' .map',{scale:1.035,duration:.98,ease:'power2.out'},at);
  const actors=gsap.utils.toArray('#'+scene.id+' .sprite');
  actors.forEach((actor,index)=>{
    enter(actor,at+.1+index*.085,{x:index%2?28:-35,y:0,duration:.52,ease:'steps(7)'});
    const hold=scene.durationInFrames/fps;
    if(hold>3){
      tl.to(actor,{y:-2,duration:.31+index*.05,ease:'steps(1)',repeat:Math.floor((hold-1.3)/.45),yoyo:true},at+.75);
    }
  });
  scene.lines.forEach((line,j)=>{
    const t=(scene.from+line.from)/fps;
    const lineEnd=(scene.from+line.from+line.durationInFrames)/fps;
    const id='#line-'+i+'-'+j;
    const actor=((i===0&&j===0)||(i===4&&j===0))?'.portrait-player':'.portrait-bot';
    tl.set(`${id},${actor}`,{opacity:1},t);
    tl.set(id+' .glyph',{opacity:1,stagger:Math.min(.054,(line.durationInFrames/fps*.66)/[...line.text].length)},t+.025);
    if(i!==data.scenes.length-1||j!==scene.lines.length-1){
      const hideAt=j+1<scene.lines.length?(scene.from+scene.lines[j+1].from)/fps-.013:at+scene.durationInFrames/fps-.04;
      tl.set(`${id},${actor}`,{opacity:0},Math.max(lineEnd,hideAt));
    }
  });
});

enter('.title-game',.08,{scale:.87,y:-8,duration:.66,ease:'back.out(1.3)'});
enter('.title-game p',.67,{y:8,duration:.34});
enter('.intro-alert',cue('intro',1)+.32,{scale:.63,y:-14,ease:'back.out(1.7)',duration:.43});
hop('.bot-intro',cue('intro',1)+.25,{rotation:5});
tl.to('.stars i',{opacity:.8,scale:1.3,duration:.23,stagger:.105,ease:'steps(2)',repeat:1,yoyo:true},.25);

enter('.definition',cue('missing',0)+.11,{y:-28,scale:.92,ease:'back.out(1.22)'});
for(let i=0;i<3;i++){
  const at=cue('missing',1)+[.19,1.27,2.38][i];
  enter('#inv-'+i,at,{y:-37,scale:.79,duration:.53,ease:'back.out(1.45)'});
  tl.from('#inv-'+i,{borderColor:'#ffd489',duration:.6,ease:'sine.out'},at+.23);
}
hop('#missing .bot-archive',cue('missing',1)+2.54);

enter('#send-prev',cue('send',0)+.47,{x:-58,y:-34,rotation:-11,duration:.55,ease:'back.out(1.28)'});
enter('#send-now',cue('send',1)+.08,{x:-58,y:24,rotation:8,duration:.5,ease:'back.out(1.28)'});
enter('.send-arrow',cue('send',1)+.78,{x:-14,y:0,duration:.31,ease:'steps(5)'});
tl.to('.send-arrow',{x:9,duration:.35,repeat:5,yoyo:true,ease:'steps(5)'},cue('send',1)+1.13);
enter('.result-ticket',cue('send',1)+1.56,{scale:.72,y:39,x:-31,rotation:-13,duration:.6,ease:'back.out(1.37)'});
enter('.result-badge',cue('send',1)+2.08,{scale:.8,y:-9,duration:.34,ease:'back.out(1.6)'});
tl.to('.reward i',{opacity:.8,y:-19,duration:.35,stagger:.027,yoyo:true,repeat:1,ease:'steps(4)'},cue('send',1)+1.83);
hop('#send .bot-archive',cue('send',1)+1.62);

const wa=cue('window',0),wb=cue('window',1);
enter('.capacity-hud',wa+.1,{y:-28,scale:.94,duration:.5,ease:'back.out(1.1)'});
enter('.monster-tag',wa+.57,{y:0,x:-16});
tl.from('.meter-fill',{scaleX:.13,duration:3.1,ease:'steps(13)'},wa+.36);
tl.from('.tokens i',{x:i=>i%2?-77:60,y:i=>-151-i%3*17,rotation:'+=150',opacity:0,duration:.62,stagger:.175,ease:'power2.in'},wa+.6);
tl.to('.meter-fill',{backgroundColor:'#e9767b',duration:.24,ease:'none'},wa+3.2);
enter('.limit-stamp',wa+3.36,{scale:1.7,rotation:-23,y:-15,duration:.42,ease:'back.out(1.6)'});
tl.to('.hit-light',{opacity:.23,duration:.11,yoyo:true,repeat:1,ease:'sine.inOut'},wa+3.42);
tl.to('.monster',{scale:1.13,duration:.24,repeat:1,yoyo:true,ease:'steps(4)'},wa+3.37);
tl.to('.tokens i',{y:i=>31+i%3*10,x:i=>-75+i%8*11,opacity:.14,scale:.6,duration:.58,stagger:.04,ease:'power2.in'},wb+.87);
tl.to('.meter-fill',{scaleX:.72,backgroundColor:'#79d99e',duration:.9,ease:'steps(5)'},wb+1.24);
tl.to('.limit-stamp',{opacity:0,scale:.89,duration:.33},wb+1.13);
enter('.compressed',wb+1.65,{x:-30,y:10,scale:.92,duration:.44,ease:'back.out(1.4)'});

const ca=cue('conflict',0),cb=cue('conflict',1);
enter('.conflict-title',ca+.13,{y:-20});
enter('.file.old',ca+.78,{x:-44,y:-36,rotation:-17,scale:.8,duration:.48,ease:'back.out(1.2)'});
enter('.file.new',ca+1.77,{x:44,y:-36,rotation:16,scale:.81,duration:.5,ease:'back.out(1.2)'});
enter('.versus',ca+2.15,{scale:.3,y:4,ease:'back.out(1.9)'});
enter('.rejected',cb+.69,{scale:1.55,rotation:-15,y:-10,duration:.34,ease:'back.out(1.55)'});
enter('.accepted',cb+1.91,{scale:1.55,rotation:15,y:-10,duration:.34,ease:'back.out(1.55)'});
tl.to('.file.old',{backgroundColor:'#d2bca9',borderColor:'#a15b76',duration:.38},cb+.79);
tl.to('.file.new',{borderColor:'#a4e3a3',duration:.28,yoyo:true,repeat:3},cb+1.98);
enter('.conflict-callout',cb+2.45,{y:10,duration:.42});

const za=cue('clear',0),zb=cue('clear',1);
enter('.clear-banner',za+.05,{scale:.71,y:-13,duration:.55,ease:'back.out(1.27)'});
enter('.clear-checklist',za+.48,{y:24,duration:.43,ease:'power3.out'});
enter('.check-row:first-child',za+.73,{x:-17,y:0,duration:.34});
enter('.check-row:last-child',zb+.32,{x:-17,y:0,duration:.34});
tl.to('.victory i',{opacity:.8,y:-26,scale:1.25,duration:.46,stagger:.051,repeat:1,yoyo:true,ease:'steps(5)'},za+.2);
tl.to('.victory i',{opacity:.73,y:-43,scale:1.45,duration:.49,stagger:.046,repeat:1,yoyo:true,ease:'steps(5)'},zb+.43);
hop('.hero-outro',za+.63);
hop('.bot-outro',zb+.57);

for(let t=.55;t<window.FILM_DURATION-.45;t+=.9)tl.to('.dialogue-next',{opacity:.31,duration:.23,repeat:1,yoyo:true,ease:'steps(1)'},t);
tl.from('.end-progress>div',{scaleX:0,duration:window.FILM_DURATION,ease:'none'},0);
window.setFrame=t=>{tl.seek(t,false);};
tl.seek(0);
window.sceneReady=true;
