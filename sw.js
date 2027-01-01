
const scope=self.registration.scope
const base='arastir:'+scope+':'
const name=base+'6056b73ea34e9c69'
const urls=["app-180.png","app-192.png","app-512.png","index.html","manifest.webmanifest","mark.svg","assets/2048-Doac_c1N.webp","assets/Daily-C55q1jAv.css","assets/Daily-DxBK0Gqm.js","assets/DuelKit-C9IQU4DT.js","assets/English-CNIkgn4e.js","assets/English-CYcAoSDz.css","assets/Game-YjPAwLDh.js","assets/Lobby-2_y_ZZou.js","assets/Lobby-CbWrh3az.css","assets/Merge-C0_wxj4S.js","assets/Merge-CRwrQS3v.css","assets/Party-Bu_oH2vf.css","assets/Party-CcERM_3j.js","assets/Solo-EBXtgTr7.js","assets/Sudoku-DaTRQcws.css","assets/Sudoku-DbgAhO5G.js","assets/arrow-left-Ep6PpKnd.js","assets/bilgi-apslQS6r.webp","assets/card-back-D7o0ehv5.webp","assets/ciz-CfnS5nxh.webp","assets/dailyEngine-fxzUpdJy.js","assets/deniz-D4r7Nle6.webp","assets/deniz-banner-tdapIWtm.webp","assets/dictionary-D7OUUhFw.js","assets/drag-measure-Dai-M2rz.js","assets/duel-BHaD_KK5.js","assets/duel-dVdxR77W.css","assets/fox32-RnXUZab0.webp","assets/game-C9PNEi-x.css","assets/index-BYhHS_-4.css","assets/index-Cpyj4VBF.js","assets/index.esm-OhFp5cfq.js","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/layout-fetched-CWXc3SPu.js","assets/lightbulb-l1R5IIbw.js","assets/lock-keyhole-BBe5IqT1.js","assets/measure-CleYCkEg.js","assets/message-circle-DJmnzDGr.js","assets/online-D_Dhr-gr.js","assets/party-Bcvh5j_6.css","assets/party-CD3vm4UK.js","assets/play-Cr0yTOJi.css","assets/plus-CQS6Jh76.js","assets/portraits-BpPcRAKY.webp","assets/redo-2-Ds9j1x44.js","assets/route31-EVWGB67L.webp","assets/scene1-Bn2zH5Gi.webp","assets/scene2-CE2oXHwg.webp","assets/schema-Db6Si-HD.js","assets/sehir-mt-kXI13.webp","assets/source-serif-4-cyrillic-ext-wght-italic-y6hTrs-Y.woff2","assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","assets/source-serif-4-cyrillic-wght-italic-CRzqOTyj.woff2","assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","assets/source-serif-4-greek-wght-italic-CUp-f2uw.woff2","assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","assets/source-serif-4-latin-ext-wght-italic-B_cmBfNX.woff2","assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","assets/source-serif-4-latin-wght-italic-B-rCj6ir.woff2","assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","assets/source-serif-4-vietnamese-wght-italic-D3EGHrWW.woff2","assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","assets/sudoku-CpmYXjCn.webp","assets/tavla-D8H4N1jO.webp","assets/tavlaFoley-INdtx3wg.wav","assets/trophy-CZjInJsf.js","assets/undo-2-Dx-ZrC15.js","assets/uno-BFCy9URk.webp","assets/uno-DwUjcF6-.webp","assets/walnut-l6SMUY0n.webp","assets/wordle-B7t2BNE1.webp","assets/zar-CziTSYAE.mp3"].map(file=>new URL(file,scope).href)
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
