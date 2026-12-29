// board.json + timing.json + panel/ -> PDF 4 panel per halaman + <kerja>/hal1.jpg dst. Dipanggil storyboard.sh
const {chromium}=require('playwright'),fs=require('fs');const [S,TITLE,OUT]=process.argv.slice(2),F=fs.readdirSync(S+'/panel').sort();
const B=JSON.parse(fs.readFileSync(S+'/board.json')),T=JSON.parse(fs.readFileSync(S+'/timing.json'));
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');const img=i=>'data:image/jpeg;base64,'+fs.readFileSync(`${S}/panel/${F[i]}`).toString('base64');
const row=(k,v)=>`<div class=r><b>${k}</b><span>${e(v)}</span></div>`;
const card=(p,i)=>`<div class=c><img src="${img(i)}"><div class=t><div class=h><span class=n>${p.no}</span><span class=d>${T.panels[i]}</span></div><div class=loc>${e(p.lokasi)}</div>
<div class=s>${p.subs.length?p.subs.map(([a,b])=>`<div><p class=a>${e(a)}</p><p class=b>${e(b)}</p></div>`).join(''):'<p class=b>Tanpa subtitle, cuma reaksi</p>'}</div>${row('Kamera',p.kamera)}${row('Gerak',p.gerak)}${row('Transisi',p.transisi)}${row('SFX',p.sfx)}</div></div>`;
let pg=[];for(let i=0;i<B.length;i+=4)pg.push(B.slice(i,i+4).map((p,k)=>card(p,i+k)).join(''));
const css=`@font-face{font-family:I;src:url(data:font/woff2;base64,${fs.readFileSync('public/fonts/inter-latin-700.woff2').toString('base64')});font-weight:700}
@page{size:1600px 1130px;margin:0}*{box-sizing:border-box;margin:0}body{font:17px/1.35 "Liberation Sans",Arial,sans-serif;color:#24160f;background:#f4efe2}
.pg{width:1600px;height:1130px;padding:34px 40px;page-break-after:always;overflow:hidden}.top{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:20px;font:700 25px I}.top small{font:16px "Liberation Sans"}
.g{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}.c img{width:100%;height:606px;object-fit:cover;border-radius:8px;display:block}.t{padding-top:12px}.h{display:flex;justify-content:space-between;align-items:baseline}
.n{font:700 27px I;color:#c93a2a}.d{font-size:16px}.loc{font:700 18px I;margin-bottom:7px}.s{border-left:4px solid #5d9a38;padding-left:10px;margin-bottom:9px}.s div+div{margin-top:3px}.a{font-weight:700}.b{color:#6b5a3a;font-size:15.5px}.r{display:grid;grid-template-columns:74px 1fr;font-size:15.5px;margin-top:3px}`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1600,height:1130}});
await p.setContent(`<style>${css}</style>`+pg.map((h,i)=>`<div class=pg><div class=top><span>Storyboard: ${e(TITLE)}</span><small>Total ${T.total} detik &nbsp; Halaman ${i+1} dari ${pg.length}</small></div><div class=g>${h}</div></div>`).join(''));await p.evaluate(()=>document.fonts.ready);
console.log('overflow',await p.evaluate(()=>[...document.querySelectorAll('.pg')].map(x=>x.scrollHeight)));
await p.pdf({path:OUT,width:'1600px',height:'1130px',printBackground:true});let i=0;for(const h of await p.$$('.pg'))await h.screenshot({path:`${S}/hal${++i}.jpg`,type:'jpeg',quality:85});await b.close()})();
