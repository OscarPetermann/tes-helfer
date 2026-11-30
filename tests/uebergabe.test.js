const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const er=[];
const mkp=async(w,h)=>{const c=await b.newContext({viewport:{width:w,height:h}});const p=await c.newPage();p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+process.env.APP+'');return p};
const ph=await mkp(390,800), pc=await mkp(1200,900);
console.log('phone body.phone',await ph.evaluate(()=>document.body.classList.contains('phone')),'pc',await pc.evaluate(()=>document.body.classList.contains('phone')));
console.log('phone visible tabs',await ph.$$eval('.tabb',e=>e.filter(x=>x.offsetParent).map(x=>x.textContent)));
console.log('phone cbar btns',await ph.$$eval('#cbar button',e=>e.filter(x=>x.offsetParent).map(x=>x.textContent)));
await ph.evaluate(()=>{DAY.d=5;DAY.ep=12;DAY.ph=3;DAY.st={r1:true};dsave();rday()});
await ph.click('[data-c="send"]');const code=await ph.$eval('textarea.hcode',e=>e.value);console.log(code.length,code.slice(0,30));
await ph.screenshot({path:'tr1.png'});await ph.click('.ubtn .p');
// PC import (unknown campaign)
await pc.click('[data-c="recv"]');await pc.fill('textarea.hcode',code);await pc.click('.ubtn .p');
await pc.waitForSelector('.hdiff, .ubody p');await pc.screenshot({path:'tr2.png'});
await Promise.all([pc.waitForNavigation(),pc.click('.ubtn .p')]);
console.log('pc after',await pc.evaluate(()=>[CAMP.list.map(c=>c.name+':'+c.uid),DAY.d,DAY.ep,DAY.ph]));
// phone progresses, send again -> pc updates same campaign
await ph.evaluate(()=>{DAY.d=6;DAY.ep=15;DAY.ph=1;dsave();rday()});
await ph.click('[data-c="send"]');const code2=await ph.$eval('textarea.hcode',e=>e.value);await ph.click('.ubtn .p');
await pc.click('[data-c="recv"]');await pc.fill('textarea.hcode',code2);await pc.click('.ubtn .p');await pc.waitForSelector('.hdiff');await pc.screenshot({path:'tr3.png'});
await Promise.all([pc.waitForNavigation(),pc.click('.ubtn .p')]);
console.log('pc after2',await pc.evaluate(()=>[CAMP.list.length,DAY.d,DAY.ep,DAY.ph]));
// link
await pc.goto('about:blank');await pc.goto('file://'+process.env.APP+'#u='+code2);await pc.waitForSelector('.umod');console.log('link dialog',await pc.$eval('.umod h3',e=>e.textContent));
// invalid
await pc.goto('file://'+process.env.APP+'');await pc.click('[data-c="recv"]');await pc.fill('textarea.hcode','bla');await pc.click('.ubtn .p');console.log('invalid',await pc.$eval('.umod h3',e=>e.textContent));
console.log(er.length?er:'ok');await b.close()})();
