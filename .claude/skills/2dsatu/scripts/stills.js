// Lembar cek beberapa frame. Pakai (dari folder project): node stills.js <kerja> <Comp> <out.jpg> 0 40 435 ...   (bundle dulu)
const R=require(process.cwd()+'/node_modules/@remotion/renderer'),{execFileSync}=require('child_process'),fs=require('fs');
const [W,id,out,...fr]=process.argv.slice(2),serveUrl=fs.realpathSync(W+'/bundle'),x=process.env.BR_EXE||fs.globSync?.('/opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell')[0]||undefined,logLevel='error';
(async()=>{const b=await R.openBrowser('chrome',{browserExecutable:x,logLevel}),o={serveUrl,puppeteerInstance:b,browserExecutable:x,logLevel},composition=await R.selectComposition({...o,id});
const q=fr.map((f,i)=>[+f,i]);await Promise.all([0,1,2,3].map(async()=>{let j;while(j=q.shift())await R.renderStill({...o,composition,frame:j[0],output:`${W}/_s${j[1]}.jpg`,imageFormat:'jpeg',scale:.4})}));await b.close({silent:true});
execFileSync('ffmpeg',['-v','error','-y',...fr.flatMap((_,i)=>['-i',`${W}/_s${i}.jpg`]),...(fr.length>1?['-filter_complex',`hstack=${fr.length}`]:[]),out]);fr.forEach((_,i)=>fs.unlinkSync(`${W}/_s${i}.jpg`));console.log('ok',out)})().catch(e=>{console.error(e);process.exit(1)});
