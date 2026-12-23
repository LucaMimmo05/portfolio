/* node render.mjs <pagina.html> <uscita.png> <larghezza> <altezza> [densita=4]
   Fotografa una schermata mock con Chrome headless. */
import {spawn} from 'node:child_process';import {mkdtempSync,writeFileSync} from 'node:fs';import {tmpdir} from 'node:os';import {join,resolve} from 'node:path';import {pathToFileURL} from 'node:url';
const [html,out,w,h,d=4]=process.argv.slice(2),prof=mkdtempSync(join(tmpdir(),'mock-'));
const ch=spawn('google-chrome',['--headless=new','--remote-debugging-port=0','--hide-scrollbars','--allow-file-access-from-files','--user-data-dir='+prof,'about:blank'],{stdio:['ignore','ignore','pipe']});
const port=await new Promise((ok,no)=>{let b='';ch.stderr.on('data',x=>{b+=x;const m=b.match(/127\.0\.0\.1:(\d+)/);if(m)ok(m[1])});setTimeout(()=>no(Error('Chrome non parte')),20000)});
const t=await(await fetch(`http://127.0.0.1:${port}/json/new?about:blank`,{method:'PUT'})).json(),ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const P={};ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id)P[m.id](m.result||m.error)};const c=(method,params={})=>new Promise(r=>{P[++id]=r;ws.send(JSON.stringify({id,method,params}))});
await c('Page.enable');await c('Emulation.setDeviceMetricsOverride',{width:+w,height:+h,deviceScaleFactor:+d,mobile:false});await c('Page.navigate',{url:pathToFileURL(resolve(html)).href});await new Promise(r=>setTimeout(r,1500));
const o=await c('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:`(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>console.log(i.src))));return {fuori:[document.documentElement.scrollWidth-innerWidth,document.documentElement.scrollHeight-innerHeight],immaginiRotte:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src),font:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight)}})()`});
console.log(JSON.stringify(o.result?.value));writeFileSync(out,Buffer.from((await c('Page.captureScreenshot',{format:'png'})).data,'base64'));ws.close();ch.kill();process.exit();
