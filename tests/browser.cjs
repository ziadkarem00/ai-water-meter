const {chromium}=require('playwright-core'),path=require('path'),assert=require('node:assert/strict');
(async()=>{
 const dir=path.resolve(process.argv[2]);
 const ctx=await chromium.launchPersistentContext('',{executablePath:process.env.TEST_BROWSER,channel:'chromium',headless:true,args:['--disable-extensions-except='+dir,'--load-extension='+dir,'--disable-background-networking']});
 try{
 const popup=await ctx.newPage();popup.setDefaultTimeout(5000);
 await popup.goto('chrome://extensions/');const id=await popup.locator('extensions-item').first().getAttribute('id');
 const url='chrome-extension://'+id+'/';
 await popup.goto(url+require(path.join(dir,'manifest.json')).action.default_popup);
 const p=await ctx.newPage();p.setDefaultTimeout(4500);
 await p.route('http://localhost:4567/',r=>r.fulfill({contentType:'text/html',body:'<input id="a"><textarea id="t"></textarea><div id="ed" contenteditable="true"></div><input type=password id="pass">'}));
 await p.goto('http://localhost:4567/');
 await p.waitForTimeout(400);
 await popup.setViewportSize({width:356,height:550});
 assert(await popup.isVisible('.model-note'));
 await popup.click('#info-toggle-btn');
 assert.equal(await popup.getAttribute('#info-toggle-btn','aria-expanded'),'true');
 const rows=popup.locator('#scenario-example > div');
 await rows.first().waitFor();
 const first=await rows.allTextContents();
 assert.equal(first.length,4);
 assert(first.every(line=>/\d+\.\d{2} mL$/.test(line)));
 assert.equal(await popup.locator('#info-panel a[rel=noreferrer][href^="https://"]').count(),2);
 await popup.click('#toggle-settings-btn');
 await popup.selectOption('#setting-scenario','official');
 await popup.selectOption('#setting-cooling-type','closed_loop');
 const next=await rows.allTextContents();
 assert.notDeepEqual(first,next);
 assert(await popup.evaluate(()=>document.documentElement.scrollWidth<=356));
 await popup.click('#info-toggle-btn');
 assert(await popup.isHidden('#info-panel'));
 console.log({evaporative:first,closedLoop:next});
 }finally{await ctx.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
