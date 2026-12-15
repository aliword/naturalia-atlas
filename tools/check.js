async page=>{
await page.route('https://api.inaturalist.org/**',route=>route.abort());const base='http://127.0.0.1:5173'
const open=async url=>{await page.goto(base+url);await page.locator('main > :not([aria-busy=true])').first().waitFor()}
const verify=(v,k)=>{if(!v)throw Error(k)}
const button=name=>page.getByRole('button',{name,exact:true})
const checkWidth=async()=>verify(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Overflow '+page.url())
const errors=[]
page.on('pageerror',e=>errors.push(e.message))
await page.setViewportSize({width:1366,height:850})
await open('/')
const chans=await page.locator('#channels a[href*="channel="]').evaluateAll(links=>links.map(a=>a.getAttribute('href')))
verify(chans.length===14,'channels')
for(const href of chans){await open(href);verify(await page.locator('.card').count()>0,href)}
await open('/')
for(const [q,id] of [['蓝尾','blue'],['莫氏硬度7','amethyst'],['西伯利亚虎','amur'],['Panthera uncia','snow'],['鹟科','blue'],['条纹','tiger']]){
await page.getByRole('searchbox').or(page.getByRole('textbox')).first().fill(q)
await page.locator('.suggest a[href="/entry/'+id+'"]').waitFor({timeout:1500})
}
await open('/explore')
verify(await page.locator('.card a').count()===94,'primary entry count')
await page.getByLabel('显示亚种').check()
const links=await page.locator('.card a').evaluateAll(list=>list.map(a=>a.getAttribute('href')))
verify(links.length===98,'entry count')
for(const link of links){
await open(link)
await page.locator('.stage .ready').waitFor({timeout:3000})
if(await button('显示辨识标注').count()){
await button('显示辨识标注').click()
await page.locator('.pin').last().click({timeout:1500})
verify(await page.locator('.annotation p').innerText(),'pin')
}
await button('下一张').click()
await page.locator('.stage .ready').waitFor({timeout:3000})
await checkWidth()
}
await open('/explore')
for(const k of ['动物界','脊索动物门','哺乳纲','食肉目','猫科','豹属','虎','东北虎']){
await page.locator('aside button[title]').filter({hasText:new RegExp('^'+k+'[0-9]')}).first().click({timeout:2000})
}
await page.locator('.card').nth(1).waitFor({state:'detached'});verify(await page.locator('.card').count()===1,'tree')
await button('索引表视图').click()
await page.locator('tbody tr').waitFor();verify(await page.locator('tbody tr').count()===1,'index')
await open('/entry/tiger')
verify(await page.locator('.matrix h3').count()===4,'subspecies')
await page.getByRole('checkbox').first().uncheck()
verify(await page.locator('.matrix h3').count()===3,'select')
await open('/compare?ids=amur,bengal,south,sumatra')
await page.locator('.matrix h3').nth(3).waitFor()
await button('清空选择').click()
await open('/entry/blue')
await button('加入对比').click()
await button('收藏').click()
await open('/favorites')
verify(await page.locator('.card').count()===1,'saved')
await button('取消收藏').click()
await open('/compare')
await button('＋ 北红尾鸲').click()
verify(await page.locator('.matrix h3').count()===2,'compare')
await button('清空选择').click()
await page.setViewportSize({width:360,height:800})
for(const u of ['/','/explore','/entry/tiger','/entry/king','/entry/blue','/entry/amethyst','/entry/rex','/topics','/compare']){
await open(u);await checkWidth()
if(u==='/explore'){await button('分类树').click();await page.locator('aside.drawer').waitFor()}
if(u==='/entry/amethyst')verify(await page.locator('.scale span').count()===10,'hardness')
if(u==='/entry/blue')verify(await page.locator('.scale span').count()===12,'months')
if(u==='/entry/rex')verify(await page.locator('.geotime span').count()===1,'geotime')
}
verify(!errors.length,errors.join(','))
await page.unroute('https://api.inaturalist.org/**');return 'PASS: 14 channels / 62 entries / search, gallery, tree, comparison, favorites and mobile'
}


