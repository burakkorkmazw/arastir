
const scope=self.registration.scope
const base='arastir:'+scope+':'
const name=base+'0c1e97825d1b14c3'
const urls=["app-180.png","app-192.png","app-512.png","index.html","manifest.webmanifest","mark.svg","assets/2048-Doac_c1N.webp","assets/Daily-BxzXDXhT.js","assets/Daily-DuKvMLJI.css","assets/DuelKit-BZ9LL4UR.js","assets/Game-Cr4XIsKv.js","assets/Lobby-Cer_cG_G.css","assets/Lobby-DXo4mnn5.js","assets/Merge-BK_Y4nEm.js","assets/Merge-CRwrQS3v.css","assets/Party-BvI0jH0E.js","assets/Solo-CQWLGY8D.js","assets/Sudoku-BZtAWiFV.js","assets/Sudoku-C70oL-lE.css","assets/Tavla-Cj8NOY8e.js","assets/Tavla-Cz3NaiLh.css","assets/bilgi-apslQS6r.webp","assets/card-back-D7o0ehv5.webp","assets/ciz-CfnS5nxh.webp","assets/dailyEngine-fxzUpdJy.js","assets/deniz-D4r7Nle6.webp","assets/deniz-banner-tdapIWtm.webp","assets/dictionary-D7OUUhFw.js","assets/drag-measure-CLLOu1CC.js","assets/duel-342EcPNn.js","assets/duel-dVdxR77W.css","assets/game-C9PNEi-x.css","assets/index-B6vhHhEK.css","assets/index-Dvkcb2Yf.js","assets/index.esm-BkQkg0HE.js","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/layout-fetched-DgXdQqyg.js","assets/lightbulb-DM4pjYAv.js","assets/measure-CHdVITHq.js","assets/message-circle-DLSMPAO2.js","assets/online-CCfeZbbr.js","assets/party-Bcvh5j_6.css","assets/party-BmUtdev2.js","assets/play-Cr0yTOJi.css","assets/portraits-BpPcRAKY.webp","assets/presence-oKBubOcU.js","assets/redo-2-DuKo5xP-.js","assets/schema-Db6Si-HD.js","assets/sehir-mt-kXI13.webp","assets/source-serif-4-cyrillic-ext-wght-italic-y6hTrs-Y.woff2","assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","assets/source-serif-4-cyrillic-wght-italic-CRzqOTyj.woff2","assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","assets/source-serif-4-greek-wght-italic-CUp-f2uw.woff2","assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","assets/source-serif-4-latin-ext-wght-italic-B_cmBfNX.woff2","assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","assets/source-serif-4-latin-wght-italic-B-rCj6ir.woff2","assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","assets/source-serif-4-vietnamese-wght-italic-D3EGHrWW.woff2","assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","assets/sudoku-CpmYXjCn.webp","assets/tavla-D8H4N1jO.webp","assets/tavlaFoley-INdtx3wg.wav","assets/trophy-D1sxnuin.js","assets/undo-2-C3MEJ1xV.js","assets/uno-BFCy9URk.webp","assets/uno-DwUjcF6-.webp","assets/wordle-B7t2BNE1.webp"].map(file=>new URL(file,scope).href)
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
