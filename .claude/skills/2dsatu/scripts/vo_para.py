"""VO per paragraf: sekali ambil, lalu dipotong per baris di tengah jeda.
Pakai: python vo_para.py gen <kerja> <ref.wav> <seed,seed> [P1,P2]  |  python vo_para.py cek <kerja> <seed,seed>"""
import sys,os,json,re,time,difflib,numpy as np,soundfile as sf
def mentok(w):
    # titik yang puncaknya rata >= 4 sampel: suara mentok batas model, terdengar pecah. Di atas sekitar 12 jangan dipakai
    p=(np.abs(w)>=.97*np.abs(w).max()).astype(int); return int((np.diff(np.flatnonzero(np.diff(np.r_[0,p,0])))[::2]>=4).sum())
def gabung(ws):
    # "nge" "-ong" -> satu kata, supaya jumlah kata cocok dengan naskah
    o=[]
    for q in ws:
        if o and q.word.strip().startswith('-'): o[-1].word+=q.word.strip(); o[-1].end=q.end
        else: o.append(q)
    return o
mode=sys.argv[1]; W=sys.argv.pop(2); L={l.split('\t')[0]:l.rstrip('\n').split('\t')[1] for l in open(W+'/lines.txt',encoding='utf8') if l.strip()}
PARA=json.load(open(W+'/para.json'))
if mode=='gen':
    import torch; from voxcpm import VoxCPM; torch.set_num_threads(4)
    m=VoxCPM.from_pretrained("openbmb/VoxCPM2",load_denoiser=False,optimize=False,device="cpu",local_files_only=True); sr=m.tts_model.sample_rate
    only=sys.argv[4].split(',') if len(sys.argv)>4 else None
    for sd in sys.argv[3].split(','):
        os.makedirs(f'{W}/para/s{sd}',exist_ok=True)
        for n,p in PARA.items():
            o=f'{W}/para/s{sd}/{n}.wav'
            if (only and n not in only) or os.path.exists(o): continue
            torch.manual_seed(int(sd)); np.random.seed(int(sd)); t=time.time(); g=p['gaya']
            w=m.generate(text=(f'({g})' if g else '')+p['teks'],reference_wav_path=sys.argv[2],cfg_value=p.get('cfg',2.0),inference_timesteps=16,normalize=False,denoise=False)
            sf.write(o,w,sr,subtype='PCM_16'); print(sd,n,round(len(w)/sr,2),round(time.time()-t),flush=True)
else:
    import librosa; from faster_whisper import WhisperModel
    m=WhisperModel("Systran/faster-whisper-medium",device="cpu",compute_type="int8",cpu_threads=4,local_files_only=True)
    nz=lambda t:re.sub(r'[^a-z0-9 ]',' ',t.lower().replace('-',' ')).split()
    for sd in sys.argv[2].split(','):
        D=f'{W}/clean/p{sd}'; os.makedirs(D,exist_ok=True); rep=json.load(open(D+'/r.json')) if os.path.exists(D+'/r.json') else {}
        for n,p in PARA.items():
            f=f'{W}/para/s{sd}/{n}.wav'
            if not os.path.exists(f) or p['baris'][0] in rep: continue
            w,sr=sf.read(f,dtype='float32'); mt=mentok(w); h=sr//100; k=len(w)//h; db=20*np.log10(np.sqrt((w[:k*h].reshape(k,h)**2).mean(1))+1e-9); on=np.where(db>db.max()-42)[0]
            a,e=max(0,on[0]*h-int(.03*sr)),min(len(w),(on[-1]+1)*h+int(.12*sr)); w=w[a:e]; w[-int(.03*sr):]*=np.linspace(1,0,int(.03*sr)); w*=.7/np.abs(w).max()
            y=librosa.resample(w,orig_sr=sr,target_sr=16000); ws=[q for s in m.transcribe(y,language='id',beam_size=5,word_timestamps=True)[0] for q in s.words]
            ws=gabung(ws); hyp=[(' '.join(nz(q.word)),q) for q in ws]; ref=[(i,x) for i in p['baris'] for x in nz(L[i])]
            A=[x for _,x in ref]; B=[x for x,_ in hyp]; own=[None]*len(B)
            for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
                for j in range(j1,j2): own[j]=ref[min(i1+(j-j1),max(i1,i2-1),len(ref)-1)][0]
            f0,_,_=librosa.pyin(y,fmin=70,fmax=450,sr=16000); f0=f0[~np.isnan(f0)]; st=12*np.log2(f0/np.median(f0))
            beda=[(A[i1:i2],B[j1:j2]) for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes() if op!='equal']
            print(sd,n,round(len(w)/sr,2),'MENTOK',mt,'f0',round(float(np.median(f0))),'ekspresi %.1f'%(np.percentile(st,95)-np.percentile(st,5)),'beda',beda,flush=True)
            edge=[0]
            for i,nx in zip(p['baris'],p['baris'][1:]):
                q1=[q for o_,(x,q) in zip(own,hyp) if o_==i][-1]; q2=[q for o_,(x,q) in zip(own,hyp) if o_==nx][0]; edge.append(int((q1.end+q2.start)/2*sr))
            edge.append(len(w))
            for i,s,t in zip(p['baris'],edge,edge[1:]):
                sf.write(f'{D}/{i}.wav',w[s:t],sr,subtype='PCM_16')
                rep[i]=dict(dur=round((t-s)/sr,2),f0=round(float(np.median(f0))),beda=[],words=[(q.word,round(max(0,q.start-s/sr),2),round(q.end-s/sr,2)) for o_,(x,q) in zip(own,hyp) if o_==i])
            json.dump(rep,open(D+'/r.json','w'))
