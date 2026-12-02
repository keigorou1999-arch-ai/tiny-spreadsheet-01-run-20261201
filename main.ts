import{readdirSync as D,readFileSync as R,writeFileSync as W,mkdirSync as K}from'fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<[>=]|>=|\S))/y
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i
let A,CY
const E=e=>({e}),X=v=>!!v?.e
const RC=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const N=v=>typeof v=='number'||X(v)?v:v==null?0:typeof v=='boolean'?+v:(v=NR.exec(v))?+v[1]/(v[2]?100:1):E('#VALUE!')
const S=v=>typeof v=='string'||X(v)?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':v==0?'0':String(+v.toPrecision(15))
const B=v=>typeof v=='boolean'||X(v)?v:v==null?!1:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'||(v=='FALSE'?!1:E('#VALUE!'))
const Z=v=>typeof v=='number'?0:typeof v=='string'?1:2
const C=(a,b)=>{if(a==null)a=b==null?0:[0,'',!1][Z(b)];if(b==null)b=[0,'',!1][Z(a)];let p=Z(a),q=Z(b);if(p-q)return p-q;if(p==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)}
const FN=x=>isFinite(x)?x:E('#NUM!')
const WH=v=>X(v)?v:Math.trunc(v)
const V=(c,r)=>{const x=A.get(r*32+c);if(!x)return;if(!x.f)return x.v;if(CY.has(x))return E('#CIRC!');if(!('v'in x))x.v=x.f()??0;return x.v}
const G=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(V(x,r));return o}
const NS=a=>{const o=[];for(const n of a){if(n.q){for(const v of G(n.q)){if(X(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(n());if(X(v))return v;o.push(v)}}return o}
const LK=(v,l,t)=>{let f=-1,k=0,o;for(const x of l){if(x!=null&&!X(x)&&Z(x)==Z(v)){o=C(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}k++}return f}
const AR=(l,h,f)=>a=>a.length<l||a.length>h?E('#VALUE!'):f(a)
const SM=a=>{let s=0;for(const x of a)s+=x;return s}
const SD=l=>AR(1,2,([t,n])=>{t=S(t());if(X(t))return t;n=n?WH(N(n())):1;return X(n)?n:n<0?E('#VALUE!'):l?t.slice(0,n):n?t.slice(-n):''})
const PT=k=>AR(1,1,([x])=>{let n=N(x());if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E('#NUM!');const d=new Date((n-25569)*864e5);return k?k>1?d.getUTCDate():d.getUTCMonth()+1:d.getUTCFullYear()})
const F={
SUM:a=>(a=NS(a),X(a)?a:FN(SM(a))),
AVERAGE:a=>(a=NS(a),X(a)?a:a.length?FN(SM(a)/a.length):E('#DIV/0!')),
MIN:a=>(a=NS(a),X(a)?a:a.length?Math.min(...a):0),
MAX:a=>(a=NS(a),X(a)?a:a.length?Math.max(...a):0),
COUNT:a=>{let n=0;for(const x of a)if(x.q){for(const v of G(x.q))n+=typeof v=='number'}else{const v=x();n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!X(N(v))}return n},
IF:AR(2,3,a=>{const c=B(a[0]());return X(c)?c:c?a[1]():a[2]?a[2]():!1}),
VLOOKUP:AR(3,4,([v,t,c,x])=>{v=v();if(X(v))return v;if(v==null)return E('#N/A');const q=t.q;if(!q)return E('#VALUE!');c=WH(N(c()));if(X(c))return c;x=x?B(x()):!0;if(X(x))return x;if(c<1)return E('#VALUE!');if(c>q[2]-q[0]+1)return E('#REF!');const k=LK(v,G([q[0],q[1],q[0],q[3]]),x?1:0);return k<0?E('#N/A'):V(q[0]+c-1,q[1]+k)}),
INDEX:AR(2,3,([t,r,c])=>{const q=t.q;if(!q)return E('#VALUE!');r=WH(N(r()));if(X(r))return r;let k=1;if(c){k=WH(N(c()));if(X(k))return k}else if(q[1]==q[3]&&q[2]>q[0])k=r,r=1;return r<1||k<1?E('#VALUE!'):r>q[3]-q[1]+1||k>q[2]-q[0]+1?E('#REF!'):V(q[0]+k-1,q[1]+r-1)}),
MATCH:AR(2,3,([v,t,x])=>{v=v();if(X(v))return v;if(v==null)return E('#N/A');const q=t.q;if(!q)return E('#VALUE!');let m=1;if(x){m=WH(N(x()));if(X(m))return m;m=Math.sign(m)}if(q[1]!=q[3]&&q[0]!=q[2])return E('#N/A');const k=LK(v,G(q),m);return k<0?E('#N/A'):k+1}),
CONCAT:a=>{let s='';for(const x of a)for(const v of x.q?G(x.q):[x()]){const t=S(v);if(X(t))return t;s+=t}return s},
LEFT:SD(1),RIGHT:SD(0),
LEN:AR(1,1,([t])=>(t=S(t()),X(t)?t:t.length)),
DATE:AR(3,3,a=>{const p=[];for(const x of a){const v=WH(N(x()));if(X(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');const s=new Date(0);s.setUTCFullYear(y,m-1,d);const n=s/864e5+25569;return n>=61&&n<=2958465?n:E('#NUM!')}),
YEAR:PT(0),MONTH:PT(1),DAY:PT(2)}
const BN=(o,a,b)=>{if(o=='&'){a=S(a);if(X(a))return a;b=S(b);return X(b)?b:a+b}
if('=<>'.includes(o[0])){if(X(a))return a;if(X(b))return b;const c=C(a,b);return o=='='?!c:o=='<>'?!!c:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
a=N(a);if(X(a))return a;b=N(b);if(X(b))return b
if(o=='+')return FN(a+b);if(o=='-')return FN(a-b);if(o=='*')return FN(a*b);if(o=='/')return b==0?E('#DIV/0!'):FN(a/b)
if(a==0&&b==0)return E('#NUM!');if(a==0&&b<0)return E('#DIV/0!');const p=a**b;return p!=p?E('#NUM!'):FN(p)}
const L=v=>()=>v
const P=(s,d)=>{const t=[];T.lastIndex=0;for(let m;T.lastIndex<s.length&&(m=T.exec(s));)t.push(m);let i=0
const op=v=>t[i]&&t[i][5]==v
const bin=(nx,os)=>()=>{let a=nx();while(t[i]&&os.includes(t[i][5]))a=((o,x,y)=>()=>BN(o,x(),y()))(t[i++][5],a,nx());return a}
const pr=()=>{const m=t[i++];if(m[1])return L(+m[1]);if(m[2])return L(m[2].slice(1,-1).replaceAll('""','"'))
if(m[3]){const[p,q]=m[3].replaceAll('$','').split(':'),a=RC(p),b=q?RC(q):a,f=q?()=>E('#VALUE!'):()=>V(...a);f.q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];d.push(f.q);return f}
if(m[4]){const w=m[4].toUpperCase();if(op('(')){i++;const g=[];if(!op(')')){g.push(cmp());while(op(',')){i++;g.push(cmp())}}i++;const f=F[w];return f?()=>f(g):()=>E('#NAME?')}return w=='TRUE'?L(!0):w=='FALSE'?L(!1):()=>E('#NAME?')}
const e=cmp();i++;return e}
const un=()=>{if(op('-')||op('+')){const o=t[i++][5],x=un();return o=='+'?()=>x():()=>{const v=N(x());return X(v)?v:v==0?0:-v}}return pr()}
const pc=()=>{let a=un();for(;op('%');i++)a=(x=>()=>{const v=N(x());return X(v)?v:v/100})(a);return a}
const cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<><=>=')
return cmp()}
const FM=v=>X(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v||0)
for(const id of D(I).sort()){A=new Map;const out=[]
for(const l of R(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!l)continue;const j=l.indexOf('\t'),ref=l.slice(0,j),s=l.slice(j+1),[c,r]=RC(ref),x={c,r,d:[]}
if(s[0]=='='){x.f=P(s.slice(1),x.d);x.ref=ref;out.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'||(s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s)
A.set(r*32+c,x)}
const FS=[...A.values()].filter(x=>x.f),DP=x=>x.D??=FS.filter(g=>x.d.some(([a,b,c,d])=>g.c>=a&&g.c<=c&&g.r>=b&&g.r<=d))
CY=new Set;for(const f of FS){const sn=new Set,st=[f];while(st.length)for(const g of DP(st.pop()))if(!sn.has(g)){sn.add(g);st.push(g)}if(sn.has(f))CY.add(f)}
K(O+'/'+id,{recursive:!0});W(O+'/'+id+'/values.txt',out.map(x=>x.ref+'\t'+FM(V(x.c,x.r))+'\n').join(''))}
