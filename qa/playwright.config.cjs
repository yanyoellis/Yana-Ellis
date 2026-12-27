const {defineConfig}=require('playwright/test');
module.exports=defineConfig({testDir:'./tests',timeout:60000,fullyParallel:false,workers:2,
  use:{viewport:{width:1440,height:900},serviceWorkers:'block',acceptDownloads:false},
  projects:['chromium','firefox','webkit'].map(browserName=>({name:browserName,use:{browserName}})),
  reporter:[['list'],['html',{open:'never',outputFolder:'test-results/html'}]],
  outputDir:'test-results/artifacts'
});
