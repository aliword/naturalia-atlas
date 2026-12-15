async page=>{
 const base='http://127.0.0.1:5173'
 const assert=(v,k)=>{if(!v)throw Error(k)}
 const errs=[]
 page.on('pageerror',e=>errs.push(e.message))
 await page.goto(base)
 const box=page.getByLabel('检索图鉴')
 for(const [q,word] of [['狮','Panthera leo'],['Lion','Panthera leo'],['水稻','Oryza sativa'],['长颈鹿','Giraffa']]){
 await box.fill(q)
 await page.locator('.suggest a').filter({hasText:word}).first().waitFor({timeout:16000})
 }
 await box.fill('虎')
 await box.press('Enter')
 await page.locator('.apiHint').filter({hasText:'物种与亚种'}).waitFor({timeout:18000})
 assert(await page.locator('.card a[href="/entry/tiger"]').count()===1,'tiger')
 await page.goto(base+'/explore?tax=genus~Panthera')
 await page.locator('.card a[href="/entry/inat-41964"]').waitFor({timeout:22000})
 await page.setViewportSize({width:390,height:844})
 await page.locator('.card a[href="/entry/inat-41964"]').click()
 await page.locator('.scale span').first().waitFor({timeout:23000})
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobile overflow')
 await page.screenshot({path:'output/playwright/lion-mobile.png',animations:'disabled'})
 await page.route('https://api.inaturalist.org/**',r=>r.abort())
 await page.goto(base+'/entry/inat-99990000')
 await page.getByText('重新加载').waitFor({timeout:12000})
 await page.goto(base+'/explore?q=虎')
 await page.getByText('重试',{exact:true}).first().waitFor()
 assert(await page.locator('.card a[href="/entry/amur"]').count()===1,'offline')
 let accessed=0
 const sample={id:'minerals-sample',slug:'minerals-sample',domain:'earth',channel:'minerals-rocks',kind:'geology',nameZh:'导入样例',nameEn:'Sample',scientificName:'C',taxonomy:Object.fromEntries(['category','group','series','species','variety'].map(k=>[k,{zh:k,latin:k}])),aliases:[],description:[],summary:'import',distribution:{habitat:[],regions:[],range:''},gallery:[{url:'/diamond0.webp',type:'标本',caption:'样例'}],phenology:Array(12).fill(0),season:'',comparisonProfile:{辨识要点:'样例'},similarSpeciesIds:[],subspeciesIds:[],references:[],safetyWarning:{level:'none',message:''},conservationStatus:{iucn:'NA'},specifics:{化学式:'C',晶系:'等轴',晶习:'八面体',莫氏硬度:[10,10],相对密度:'3.5',光泽:'金刚',透明度:'透明',条痕:'无色',解理与断口:'完全',紫外荧光:'可见',伴生矿物:'石榴子石',著名产地:'南非'}}
 await page.route('**/data/minerals.json',r=>{accessed++;return r.fulfill({json:[sample]})})
 await page.goto(base+'/explore?channel=birds')
 await page.locator('.card').first().waitFor()
 assert(accessed===0,'lazy')
 await page.goto(base+'/explore?channel=minerals-rocks')
 await page.getByText('导入样例',{exact:true}).first().waitFor({timeout:5000})
 assert(await page.locator('.card').count()===22,'import count')
 await page.goto(base+'/entry/minerals-sample')
 await page.locator('h1').filter({hasText:'导入样例'}).waitFor({timeout:5000})
 await page.unroute('**/data/minerals.json')
 await page.unroute('https://api.inaturalist.org/**')
 assert(!errs.length,errs.join())
 return 'PASS Chinese / English / genus / mobile / offline / lazy import and deep links'
}
