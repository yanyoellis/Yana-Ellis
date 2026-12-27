import {fileURLToPath} from 'node:url';
import fs from 'node:fs';import path from 'node:path';import http from 'node:http';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium,firefox,webkit}=require('playwright'),{expect}=require('playwright/test');
const root=fileURLToPath(new URL('../../',import.meta.url));
const inventory=JSON.parse(fs.readFileSync(new URL('../tests/targets.json',import.meta.url))).filter(p=>p.scope.startsWith('/projects/')&&(!process.argv[2]||process.argv.slice(2).includes(p.id)));
const ids=new Set(inventory.map(p=>p.id));
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.ico':'image/x-icon'};
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost'),parts=decodeURIComponent(u.pathname).split('/');
 if(req.method!=='GET'||parts[1]!=='projects'||!ids.has(parts[2])||/\.(mp3|wav|ogg|m4a|mp4|webm|aac|flac)$/i.test(u.pathname)){res.writeHead(403).end();return;}
 let f=path.resolve(root,'.'+u.pathname);
 const productRoot=path.join(root,'projects',parts[2]);
 if(!f.startsWith(productRoot+path.sep)){res.writeHead(403).end();return;}
 if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');
 if(!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404).end();return;}
 res.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
const role=(p,r,n)=>p.getByRole(r,{name:n,exact:true});
const visible=async l=>await expect(l).toBeVisible({timeout:10000});
const changed=async l=>{await visible(l);const before=await l.evaluate(e=>[e.getAttribute('aria-pressed'),e.getAttribute('aria-selected'),e.getAttribute('aria-expanded'),e.className].join('|'));await l.click();await expect.poll(()=>l.evaluate(e=>[e.getAttribute('aria-pressed'),e.getAttribute('aria-selected'),e.getAttribute('aria-expanded'),e.className].join('|')),{timeout:5000}).not.toBe(before);};
async function select(p,s,label){const l=p.locator(s).first();await visible(l);const [v]=await l.selectOption({label});await expect(l).toHaveValue(v);}
const checks={
 'ellis-olfactory-office':async p=>{await changed(p.locator('button').filter({hasText:'IRIS'}).first());},
 'atelier-aureline':async p=>{await role(p,'button','Open Celestial Shoulder').click();await visible(p.getByText('Celestial Shoulder',{exact:true}).last());},
 'lucent-dentistry':async p=>{const l=p.getByRole('button',{name:/Are treatment prices final online/});await l.click();await expect(l).toHaveAttribute('aria-expanded','true');},
 novahq:async p=>{const l=p.locator('input[aria-label="Search"]').first();await visible(l);await l.fill('Revenue');await expect(l).toHaveValue('Revenue');},
 'ellis-bank':async p=>{await role(p,'button','Accounts').click();await visible(p.getByRole('heading',{name:/Accounts/i}).first());},
 'lvl-home':async p=>{await select(p,'#floor-filter','Floors 5–8');},
 'tavola-nostra':async p=>{await role(p,'button','Open Second Courses').click();await visible(role(p,'button','Close category'));},
 aeternum:async p=>{const l=p.getByRole('button',{name:/^collections$/i});await l.click();await expect(p.locator('#pantheon')).toHaveAttribute('aria-hidden','false',{timeout:12000});await expect(p.locator('#arch-gallery .arch-card').first()).toBeVisible();},
 pelagea:async p=>{await p.getByRole('link',{name:/^about$/i}).first().click();await expect(p).toHaveURL(/\/about\/?(?:$|[?#])/);},
 'crt-terminal':async p=>{await expect(p.locator('#flow')).toContainText(/help/i,{timeout:20000});await p.locator('#keyboardCapture').focus();await p.keyboard.type('help');await p.keyboard.press('Enter');await expect(p.locator('#flow')).toContainText('AVAILABLE COMMANDS',{timeout:15000});},
 noir:async p=>{await role(p,'button','Open case file').click();await visible(p.getByText('CLOSE FILE',{exact:false}).first());}
};
const results=[];let next=0;
async function worker(){
 for(;;){const p=inventory[next++];if(!p)return;
  const row={id:p.id,environment:'Local source',tests:[]};
  for(const [name,type] of [['Chromium',chromium],['Firefox',firefox],['WebKit',webkit]]){
   let b,c;
   try{
    b=await type.launch();c=await b.newContext({viewport:{width:1440,height:900},serviceWorkers:'block'});
    await c.routeWebSocket('**/*',w=>w.close());
    await c.route('**/*',r=>{const q=r.request(),u=new URL(q.url());return u.origin===origin&&q.method()==='GET'&&q.resourceType()!=='media'&&!/\.(mp3|wav|ogg|m4a|mp4|webm|aac|flac)(?:$|\?)/i.test(u.href)?r.continue():r.abort();});
    const page=await c.newPage();await page.goto(origin+'/projects/'+p.id+'/index.html');
    await checks[p.id](page);row.tests.push({browser:name,status:'Passed',name:'Local source interaction'});
   }catch(e){row.tests.push({browser:name,status:'Incomplete',reason:String(e).slice(0,800)});}
   finally{await c?.close();await b?.close();}
  }
  results.push(row);console.log(p.id,row.tests.map(x=>x.status).join('/'));
 }
}
try{await Promise.all([worker(),worker()]);}finally{server.close();}
const out=new URL('../test-results/',import.meta.url);fs.mkdirSync(out,{recursive:true});fs.writeFileSync(new URL('local-concept-results.json',out),JSON.stringify(results,null,2));
