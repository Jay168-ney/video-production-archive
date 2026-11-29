import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { chromium } from 'playwright';

const root = process.cwd();
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.png':'image/png','.wav':'audio/wav'};
const server = http.createServer((req,res)=>{
  const parsed = new URL(req.url,'http://localhost');
  const file = path.resolve(root, '.'+(parsed.pathname==='/'?'/index.html':decodeURIComponent(parsed.pathname)));
  if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
  fs.readFile(file,(err,data)=>{
    if(err){res.writeHead(404).end();return;}
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'}).end(data);
  });
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try {
  const executablePath=process.env.HYPERFRAMES_BROWSER_PATH;
  browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{})});
  const page=await browser.newPage({viewport:{width:1920,height:1080}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>window.sceneReady);
  await page.evaluate(()=>document.fonts.ready);
  const timeline=JSON.parse(fs.readFileSync('timeline.json','utf8'));
  const samples=[];
  for (const s of timeline.scenes){
    samples.push({name:s.id,time:(s.from+s.lines[1].from+Math.round(s.lines[1].durationInFrames*.82))/timeline.fps});
    samples.push({name:s.id+'-early',time:(s.from+s.lines[0].from+Math.round(s.lines[0].durationInFrames*.65))/timeline.fps});
  }
  const folder='output/stills';
  fs.mkdirSync(folder,{recursive:true});
  const issues=[];
  for(const {name,time} of samples){
    await page.evaluate(t=>{window.setFrame(t)},time);
    const layout=await page.evaluate(()=>{
      const captions=[...document.querySelectorAll('.line')].filter(e=>+getComputedStyle(e).opacity>.8);
      const boxes=[...document.querySelectorAll('.scene')].filter(e=>+getComputedStyle(e).opacity>.85);
      return {captions:captions.map(v=>v.getAttribute('aria-label')),active:boxes.map(x=>x.id),bad:captions.filter(v=>{const a=v.querySelector('.dialogue-text').getBoundingClientRect();return a.left<220||a.right>1880||a.bottom>1028;}).length};
    });
    if(layout.captions.length!==1||layout.active.length!==1||layout.bad)issues.push({time,name,layout});
    await page.screenshot({path:path.join(folder,name+'.png')});
  }
  const report={ok:!errors.length&&!issues.length,scenes:timeline.scenes.length,samples,errors,issues};
  fs.writeFileSync('output/frames-report.json',JSON.stringify(report,null,2));
  console.log(JSON.stringify(report));
  if(!report.ok)process.exitCode=1;
} finally {
  if(browser)await browser.close();
  server.closeAllConnections();
  await new Promise(resolve=>server.close(resolve));
}
