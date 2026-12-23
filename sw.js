
const scope=self.registration.scope
const base='arastir:'+scope+':'
const name=base+'a19159ea62543ba8'
const urls=["app-180.png","app-192.png","app-512.png","index.html","manifest.webmanifest","mark.svg","assets/Daily-DuKvMLJI.css","assets/Daily-xyU12S5x.js","assets/DuelKit-DeCZRzxV.js","assets/Game-BiLcgysj.js","assets/Lobby-CG5SvKzW.js","assets/Lobby-Cer_cG_G.css","assets/Party-BvbneLHU.js","assets/Solo-Cx2boQSh.js","assets/Sudoku-B7wuP8Gf.css","assets/Sudoku-DnRWwqUA.js","assets/bilgi-apslQS6r.webp","assets/ciz-CfnS5nxh.webp","assets/deniz-D4r7Nle6.webp","assets/deniz-banner-tdapIWtm.webp","assets/dictionary-D7OUUhFw.js","assets/drag-measure-DOB5ooJH.js","assets/duel-CsgjrFzC.css","assets/duel-LBO0d27H.js","assets/game-C9PNEi-x.css","assets/index-CJ-K0uK-.js","assets/index-DOOE-IQ2.css","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/layout-fetched-uViCj2Pn.js","assets/lightbulb-QUjHiK37.js","assets/measure-CGqGVIwN.js","assets/online-CZU8-ucw.js","assets/party-B60u_MMz.css","assets/party-DFOvH1YD.js","assets/play-Cr0yTOJi.css","assets/portraits-BpPcRAKY.webp","assets/schema-Db6Si-HD.js","assets/sehir-mt-kXI13.webp","assets/source-serif-4-cyrillic-ext-wght-italic-y6hTrs-Y.woff2","assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","assets/source-serif-4-cyrillic-wght-italic-CRzqOTyj.woff2","assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","assets/source-serif-4-greek-wght-italic-CUp-f2uw.woff2","assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","assets/source-serif-4-latin-ext-wght-italic-B_cmBfNX.woff2","assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","assets/source-serif-4-latin-wght-italic-B-rCj6ir.woff2","assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","assets/source-serif-4-vietnamese-wght-italic-D3EGHrWW.woff2","assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","assets/sudoku-CpmYXjCn.webp","assets/undo-2-BWXZqSnK.js","assets/uno-BFCy9URk.webp","assets/uno-DwUjcF6-.webp","assets/wordle-B7t2BNE1.webp"].map(file=>new URL(file,scope).href)
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(urls.map(u=>new Request(u,{cache:"reload"})))))
self.onactivate=e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(base)&&key!==name)await caches.delete(key)
 await self.clients.claim()
})())
self.onmessage=e=>{if(e.data==='activate')self.skipWaiting()}
self.onfetch=e=>{
 const req=e.request
 if(req.method!=="GET"||!req.url.startsWith(scope))return
 const url=new URL(req.url);url.search='';url.hash=''
 const key=url.href===scope?scope+"index.html":url.href
 if(!urls.includes(key))return
 e.respondWith(caches.open(name).then(async cache=>await cache.match(key)||fetch(req)))
}
