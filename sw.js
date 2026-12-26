
const scope=self.registration.scope
const base='arastir:'+scope+':'
const name=base+'5276aceef7b6608a'
const urls=["app-180.png","app-192.png","app-512.png","index.html","manifest.webmanifest","mark.svg","assets/2048-Doac_c1N.webp","assets/Blocks-BbYzRsIF.js","assets/Blocks-BcY9aFrA.css","assets/Daily-C9JIihjX.js","assets/Daily-DuKvMLJI.css","assets/DuelKit-BDbCDfif.js","assets/Game-H5BjgezE.js","assets/Lobby-B5RLuoPh.js","assets/Lobby-Cer_cG_G.css","assets/Merge-CRwrQS3v.css","assets/Merge-DjdKG7Kp.js","assets/Party-DW7GvvCE.js","assets/Solo-CtCq6sO2.js","assets/Sudoku-C70oL-lE.css","assets/Sudoku-DzzHgpYv.js","assets/Tavla-DxIIweg5.css","assets/Tavla-JOCD-eit.js","assets/bilgi-apslQS6r.webp","assets/card-back-D7o0ehv5.webp","assets/ciz-CfnS5nxh.webp","assets/dailyEngine-fxzUpdJy.js","assets/deniz-D4r7Nle6.webp","assets/deniz-banner-tdapIWtm.webp","assets/dictionary-D7OUUhFw.js","assets/drag-measure-DD-8rzas.js","assets/duel-dVdxR77W.css","assets/duel-gnv_GzpV.js","assets/game-C9PNEi-x.css","assets/index-M0eTy94x.css","assets/index-RTIGZ7Vs.js","assets/index.esm-Bz46FdAo.js","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/layout-fetched-2vdA5rXG.js","assets/lightbulb-BhaOnDI1.js","assets/measure-DHPWPrIg.js","assets/message-circle-D-jxQcoY.js","assets/mozaik-ZeQ5eHcm.svg","assets/online-BiQ-3GVI.js","assets/party-BGbKHLqe.js","assets/party-Bcvh5j_6.css","assets/play-Cr0yTOJi.css","assets/portraits-BpPcRAKY.webp","assets/presence-CvfcdWO4.js","assets/redo-2-BSJQlVKl.js","assets/schema-Db6Si-HD.js","assets/sehir-mt-kXI13.webp","assets/source-serif-4-cyrillic-ext-wght-italic-y6hTrs-Y.woff2","assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","assets/source-serif-4-cyrillic-wght-italic-CRzqOTyj.woff2","assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","assets/source-serif-4-greek-wght-italic-CUp-f2uw.woff2","assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","assets/source-serif-4-latin-ext-wght-italic-B_cmBfNX.woff2","assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","assets/source-serif-4-latin-wght-italic-B-rCj6ir.woff2","assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","assets/source-serif-4-vietnamese-wght-italic-D3EGHrWW.woff2","assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","assets/sudoku-CpmYXjCn.webp","assets/tavla-D8H4N1jO.webp","assets/tavlaFoley-INdtx3wg.wav","assets/trophy-wI6iXSVs.js","assets/undo-2-BI4Wmn6f.js","assets/uno-BFCy9URk.webp","assets/uno-DwUjcF6-.webp","assets/walnut-l6SMUY0n.webp","assets/wordle-B7t2BNE1.webp","assets/zar-CziTSYAE.mp3"].map(file=>new URL(file,scope).href)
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
