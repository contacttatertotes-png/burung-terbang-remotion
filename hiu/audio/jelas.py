"""Ukur kejelasan sebuah kata di rekaman. python audio/jelas.py <kata> <file...>: teks yang kedengeran, keyakinan, panjang, jeda sesudahnya, volume relatif."""
import sys,re,librosa,numpy as np
from faster_whisper import WhisperModel
w=WhisperModel("Systran/faster-whisper-medium",device="cpu",compute_type="int8",cpu_threads=2,local_files_only=True)
nz=lambda s:re.sub(r'[^a-z]','',s.lower())
for f in sys.argv[2:]:
    y=librosa.load(f,sr=16000)[0]; r=lambda a:20*np.log10(np.sqrt((a**2).mean())+1e-9); q=[x for s in w.transcribe(y,language='id',word_timestamps=True)[0] for x in s.words]
    print('/'.join(f.split('/')[-2:]),' '.join(x.word.strip() for x in q))
    for i,x in enumerate(q):
        if nz(x.word)[:3] in sys.argv[1].split(','):
            a=y[int(x.start*16000):int(x.end*16000)]; nx=q[i+1].start if i+1<len(q) else x.end
            print('   %s %.2f yakin %.2f panjang %.2f jeda %.2f vol %+.1f'%(x.word,x.start,x.probability,x.end-x.start,nx-x.end,r(a)-r(y)))
