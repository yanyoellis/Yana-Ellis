const {test,expect}=require('playwright/test');

test('ONOFF-RESP-001 · document fits at 360 px',async({page,context,browserName})=>{
  test.skip(browserName!=='chromium','The issue was reproduced in Chromium.');
  await page.setViewportSize({width:360,height:800});
  await context.routeWebSocket('**/*',ws=>ws.close());
  await context.route('**/*',async route=>{
    const request=route.request(),url=new URL(request.url());
    if(!['GET','HEAD'].includes(request.method())||url.origin!=='https://on-off.best'||
       ['media','xhr','fetch'].includes(request.resourceType())) return route.abort();
    return route.continue();
  });
  await page.goto('https://on-off.best/',{waitUntil:'domcontentloaded'});
  await page.evaluate(async()=>{await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2500))]);});
  const width=await page.evaluate(()=>({document:document.documentElement.scrollWidth,viewport:window.innerWidth}));
  test.fail(true,'ONOFF-RESP-001 is currently reproduced at 360 × 800.');
  expect(width.document).toBeLessThanOrEqual(width.viewport+1);
});
