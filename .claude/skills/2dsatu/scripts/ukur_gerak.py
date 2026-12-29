# Ukur per adegan: zoom, geser kamera, dan banyaknya gerakan objek setelah gerak kamera dibuang
import cv2,numpy as np,sys
f=sys.argv[1]; c=cv2.VideoCapture(f); fps=c.get(5); G=[]
while True:
    ok,x=c.read()
    if not ok: break
    G.append(cv2.cvtColor(cv2.resize(x,(270,480),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY))
d=np.array([np.abs(a.astype(int)-b).mean() for a,b in zip(G,G[1:])]); med=np.array([np.median(d[max(0,i-8):i+9]) for i in range(len(d))])
cut=[0]+[i+1 for i in range(len(d)) if d[i]>18 and d[i]>2.5*med[i]]+[len(G)]; cut=[a for a,b in zip(cut,cut[1:]) if b-a>6]+[len(G)]
R=[]
for a,b in zip(cut,cut[1:]):
    z=[];pan=[];rot=[];m=[]
    st=int(round(fps/4))
    for i in range(a+1,b-st-1,st):
        p=cv2.goodFeaturesToTrack(G[i],300,.01,6)
        if p is None: continue
        q,s,_=cv2.calcOpticalFlowPyrLK(G[i],G[i+st],p,None); s=s.ravel()==1
        if s.sum()<12: continue
        M,_=cv2.estimateAffinePartial2D(p[s],q[s],ransacReprojThreshold=1)
        if M is None: continue
        k=np.hypot(M[0,0],M[1,0]); z.append((k-1)*400); rot.append(np.degrees(np.arctan2(M[1,0],M[0,0]))*4)
        ce=M@np.array([135,240,1]); pan.append(np.hypot(ce[0]-135,ce[1]-240)/270*400)
        w=cv2.warpAffine(G[i],M,(270,480)); e=np.abs(cv2.GaussianBlur(w,(0,0),2).astype(int)-cv2.GaussianBlur(G[i+st],(0,0),2))[20:-20,15:-15]; m.append((e>14).mean()*100)
    if z: R.append((a/fps,(b-a)/fps,np.median(z),np.median(pan),np.median(np.abs(rot)),np.median(m)))
R=np.array(R); print(f.split('/')[-1],'adegan',len(R),'rata2 %.1f dtk'%R[:,1].mean())
for n,j in (('zoom %/dtk',2),('geser %lebar/dtk',3),('miring der/dtk',4),('area bergerak %',5)): print('  ',n,'p10/median/p90:',np.round(np.percentile(R[:,j],[10,50,90]),1))
if len(sys.argv)>2: print([(i+1,round(r[0],1),*np.round(r[2:],1)) for i,r in enumerate(R)])
