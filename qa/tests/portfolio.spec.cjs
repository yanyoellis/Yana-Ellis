// Read-only interactions. Run only against the explicit product allowlist.
const {test,expect}=require('playwright/test');
const targets=require('./targets.json');
const role=(p,r,n)=>p.getByRole(r,{name:n,exact:true});
const visible=async l=>await expect(l).toBeVisible({timeout:7000});
const changed=async l=>{
 await visible(l);const before=await l.evaluate(e=>[e.getAttribute('aria-pressed'),e.getAttribute('aria-selected'),e.getAttribute('aria-expanded'),e.className].join('|'));
 await l.click({timeout:7000});
 await expect.poll(()=>l.evaluate(e=>[e.getAttribute('aria-pressed'),e.getAttribute('aria-selected'),e.getAttribute('aria-expanded'),e.className].join('|')),{timeout:5000}).not.toBe(before);
};
async function select(p,selector,label){const l=p.locator(selector).first();await visible(l);const [v]=await l.selectOption({label});await expect(l).toHaveValue(v);}
const checks={
 'on-off':async p=>{await changed(role(p,'button','Czerwień'));return 'Configurator colour selection changes state';},
 '3345':async p=>{const l=p.locator('a[href*="/en/"]').first();await visible(l);await l.click();await expect(p).toHaveURL(/\/en\//,{timeout:12000});return 'English language route opens';},
 'seve-deve':async p=>{await changed(p.getByRole('button',{name:/^BOISÉ$/i}));return 'Fragrance filter changes selection';},
 'arced':async p=>{await select(p,'select','Concrete driveway');return 'Concrete project selector retains chosen value';},
 'arced-1':async p=>{await select(p,'select','Bathroom tile installation');return 'Tile project selector retains chosen value';},
 'maria':async p=>{const l=p.getByRole('button',{name:'EN',exact:true});await visible(l);await l.click();await expect(p.getByRole('button',{name:/Find an apartment/i}).first()).toBeVisible({timeout:8000});return 'Language switch displays the English apartment selector';},
 'atelier-aureline':async p=>{await role(p,'button','Open Celestial Shoulder').click();await visible(p.getByText('Celestial Shoulder',{exact:true}).last());return 'Gallery item opens its detail';},
 'lucent-dentistry':async p=>{const l=p.getByRole('button',{name:/Are treatment prices final online/});await l.click();await expect(l).toHaveAttribute('aria-expanded','true',{timeout:6000});return 'FAQ expands its answer';},
 'novahq':async p=>{const l=p.locator('input[aria-label="Search"]').first();await visible(l);await l.fill('Revenue');await expect(l).toHaveValue('Revenue');await l.press('Escape');return 'Dashboard search accepts a query';},
 'ellis-bank':async p=>{await role(p,'button','Accounts').click();await visible(p.getByRole('heading',{name:/Accounts/i}).first());return 'Accounts navigation opens account view';},
 'lvl-home':async p=>{await select(p,'#floor-filter','Floors 5–8');return 'Floor filter retains selected range';},
 'tavola-nostra':async p=>{await role(p,'button','Open Second Courses').click();await visible(role(p,'button','Close category'));return 'Menu category opens and can be closed';},
 'aeternum':async p=>{const l=p.getByRole('button',{name:/^collections$/i});await visible(l);await l.click();await expect(p.locator('#pantheon')).toHaveAttribute('aria-hidden','false',{timeout:12000});await visible(p.locator('#arch-gallery .arch-card').first());return 'Collections navigation opens the passage gallery';},
 'ellis-olfactory-office':async p=>{await changed(p.getByRole('button',{name:/^iris$/i}));return 'Scent selection changes state';},
 'pelagea':async p=>{const l=p.getByRole('link',{name:/^about$/i}).first();await l.click();await expect(p).toHaveURL(/\/about\//,{timeout:12000});return 'About route opens within the concept';},
 'noir':async p=>{await role(p,'button','Open case file').click();await visible(p.getByText('CLOSE FILE',{exact:false}).first());return 'Case-file overlay opens';},
 'crt-terminal':async p=>{await expect(p.locator('#flow')).toContainText(/help/i,{timeout:15000});await p.locator('#keyboardCapture').focus();await p.keyboard.type('help');await p.keyboard.press('Enter');await expect(p.locator('#flow')).toContainText('AVAILABLE COMMANDS',{timeout:12000});return 'Help command lists available commands';}
};

for(const target of targets){
  test(target.id+' · interaction',async({page,context})=>{
    const origin=new URL(target.url).origin;
    await context.routeWebSocket('**/*',ws=>ws.close());
    await context.route('**/*',async route=>{
      const req=route.request(),url=new URL(req.url()),kind=req.resourceType();
      const staticAsset=!req.isNavigationRequest()&&['script','stylesheet','image','font'].includes(kind);
      const allowed=u=>u.origin===origin&&(u.pathname.startsWith(target.scope)||(staticAsset&&/\.(js|mjs|css|png|jpe?g|webp|avif|svg|ico|woff2?|ttf)$/i.test(u.pathname)));
      const inScope=allowed(url);
      if(!['GET','HEAD'].includes(req.method())||kind==='media'||/\.(mp3|wav|ogg|m4a|mp4|webm|aac|flac)(?:$|\?)/i.test(url.href)||!inScope){
        await route.abort();return;
      }
      try{
        let response=await route.fetch({maxRedirects:0,timeout:20000});
        for(let count=0;response.status()>=300&&response.status()<400&&response.headers().location;count++){
          if(count>=5)throw Error('Redirect limit');
          const next=new URL(response.headers().location,response.url());
          if(!allowed(next)||/\.(mp3|wav|ogg|m4a|mp4|webm|aac|flac|m3u8)(?:$|\?)/i.test(next.href))throw Error('Redirect outside scope');
          response=await route.fetch({url:next.href,maxRedirects:0,timeout:20000});
        }
        await route.fulfill({response});
      }
      catch{await route.abort().catch(()=>{});}
    });
    await page.goto(target.url,{waitUntil:'domcontentloaded'});
    const assertion=await checks[target.id](page);
    expect(assertion).toBeTruthy();
  });
}
