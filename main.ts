import F from'node:fs';const{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env;
const R=c=>({e:c}),E=v=>v&&typeof v=='object'&&typeof v.e=='string',G=x=>Number.isFinite(x)?x:R('#NUM!'),fl=Math.floor;const $e='#VALUE!',$w='#DIV/0!';
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function $P(src){
const t=[];let m;TR.lastIndex=0;
while(TR.lastIndex<src.length&&(m=TR.exec(src)))t.push(m);
let i=0;const op=v=>t[i]&&t[i][5]===v;
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const cc=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
const prim=()=>{
const x=t[i++];
if(x[1]!=null)return['l',+x[1]];
if(x[2]!=null)return['l',x[2].slice(1,-1)];
if(x[3]!=null){const p=x[3].replaceAll('$','').split(':');if(p.length===1){const y=cc(p[0]);return['r',y.c,y.r];}const a=cc(p[0]),b=cc(p[1]);return['g',a.c,a.r,b.c,b.r];}
if(x[4]!=null){const w=x[4].toUpperCase();if(op('(')){i++;const a=[];while(!op(')')){a.push(ex(1));if(op(','))i++;else break;}i++;return['f',w,a];}if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['m',w];}
const e=ex(1);i++;return e;};
const ex=p=>{let a;if(op('-')||op('+')){const o=t[i++][5];a=['u',o,ex(6)];}else{a=prim();while(op('%')){i++;a=['p',a];}}while(t[i]&&P[t[i][5]]>=p){const o=t[i++][5];a=['b',o,a,ex(P[o]+1)];}return a;};
return ex(1);}
const $o=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:isNaN(+s)?s:+s;
function H(L){
const at=new Map();
for(const cl of L){const f=cl.content.startsWith('=');at.set(cl.r*32+cl.c,{f,a:f?$P(cl.content.slice(1)):null,v:f?undefined:$o(cl.content)});}
const A=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.v===undefined){if(x.b)throw R('#CIRC!');x.b=1;try{x.v=V(x.a);if(x.v===null)x.v=0;}catch(e){x.v=e.e?e:R($e);}x.b=0;}return x.v;};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(E(v))return v;if(typeof v==='boolean')return v?1:0;const m=NT.exec(v);return m?m[2]==='%'?+m[1]/100:+m[1]:R($e);};
const T=v=>typeof v==='string'?v:v===null?'':E(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const B=v=>{if(typeof v!=='string'){if(typeof v==='boolean')return v;if(E(v))return v;if(v===null)return false;return v!==0;}const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:R($e);};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;const nz=(v,o)=>v===null?(typeof o==='number'?0:typeof o==='string'?'':false):v;
const Q=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0;}return a<b?-1:a>b?1:0;};
const Y=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(A(c,r));return o;};
const D=a=>{const o=a.flatMap(x=>{const q=Y(x);return q?cs(q):[N(V(x))];});const e=o.find(E);return e||o.filter(v=>typeof v==='number');};
const J=(v,l,t)=>{let f=-1;const y=rk(v);for(const[k,x]of l.entries()){if(x===null||E(x)||rk(x)!==y)continue;const o=Q(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const U=x=>{const n=N(V(x));return E(n)?n:Math.trunc(n);};const $g=(a,f)=>{const x=D(a);return E(x)?x:f(x);};
const pk=(q,r,c)=>r<1||c<1?R($e):r>q[4]-q[2]+1||c>q[3]-q[1]+1?R('#REF!'):A(q[1]+c-1,q[2]+r-1);
const FN={
SUM:a=>$g(a,x=>G(x.reduce((s,n)=>s+n,0))),
AVERAGE:a=>$g(a,x=>x.length?G(x.reduce((s,n)=>s+n,0)/x.length):R($w)),
MIN:a=>$g(a,x=>x.length?Math.min(...x):0),
MAX:a=>$g(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=Y(x);if(q){for(const v of cs(q))if(typeof v==='number')n++;continue;}const v=V(x);if(typeof v==='number')n++;else if(v!==null&&!E(N(v)))n++;}return n;},
IF:a=>{const c=B(V(a[0]));if(E(c))return c;if(c)return V(a[1]);return a.length===3?V(a[2]):false;},
VLOOKUP:a=>{const v=V(a[0]);if(E(v))return v;if(v===null)return R('#N/A');const q=Y(a[1]);if(!q)return R($e);const col=U(a[2]);if(E(col))return col;const ap=a.length===4?B(V(a[3])):true;if(E(ap))return ap;const k=J(v,cs(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return R('#N/A');return pk(q,k+1,col);},
INDEX:a=>{const q=Y(a[0]);if(!q)return R($e);let r=U(a[1]);if(E(r))return r;let c=1;if(a.length===3){c=U(a[2]);if(E(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}return pk(q,r,c);},
MATCH:a=>{const v=V(a[0]);if(E(v))return v;if(v===null)return R('#N/A');const q=Y(a[1]);if(!q)return R($e);let t=1;if(a.length===3){t=U(a[2]);if(E(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return R('#N/A');const k=J(v,cs(q),t);return k<0?R('#N/A'):k+1;},
CONCAT:a=>{let s='';for(const v of a.flatMap(x=>{const q=Y(x);return q?cs(q):[V(x)];})){const t=T(v);if(E(t))return t;s+=t;}return s;},
LEFT:a=>Z(a,1),RIGHT:a=>Z(a,0),
LEN:a=>{const t=T(V(a[0]));return E(t)?t:t.length;},
DATE:a=>{const p=a.map(U);for(const n of p)if(E(n))return n;if(p[0]<1900||p[0]>9999)return R('#NUM!');const s=fl(Date.UTC(p[0],p[1]-1,p[2])/864e5)+25569;return s>=61&&s<=2958465?s:R('#NUM!');},
YEAR:a=>X(a,0),MONTH:a=>X(a,1),DAY:a=>X(a,2)};
function Z(a,l){const t=T(V(a[0]));if(E(t))return t;const n=a.length===2?U(a[1]):1;if(E(n))return n;if(n<0)return R($e);return l?t.slice(0,n):n===0?'':t.slice(-n);}
function X(a,k){let n=N(V(a[0]));if(E(n))return n;n=fl(n);if(n<61||n>2958465)return R('#NUM!');const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
function V(n){const[k,a,b,c]=n;if(k==='l')return a;if(k==='r')return A(a,b);if(k==='g')return R($e);if(k==='m')return R('#NAME?');if(k==='u'){const v=V(b);if(a==='+')return v;const x=N(v);return E(x)?x:-x;}if(k==='p'){const x=N(V(a));return E(x)?x:x/100;}if(k==='f'){const f=FN[a]||null;if(!f)return R('#NAME?');return f(b);}return bn(a,V(b),V(c));}
function bn(op,a,b){if(op==='&'){const s=T(a);if(E(s))return s;const t=T(b);return E(t)?t:s+t;}if('<=>'.includes(op[0])){if(E(a))return a;if(E(b))return b;const o=Q(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;if(op==='^'){if(x===0&&y===0)return R('#NUM!');if(x===0&&y<0)return R($w);return G(Math.pow(x,y));}return{'+':x+y,'-':x-y,'*':x*y,'/':y===0?R($w):G(x/y)}[op];}
return A;}
for(const id of F.readdirSync(I)){const L=[];for(const line of F.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!line)continue;const t=line.indexOf('\t');L.push({c:line.charCodeAt(0)-64,r:+line.slice(1,t),ref:line.slice(0,t),content:line.slice(t+1)});}const S=H(L);let out='';for(const c of L)if(c.content[0]==='='){const v=S(c.c,c.r);out+=c.ref+'\t'+(E(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v==='string'?JSON.stringify(v):v+'')+'\n';}const d=O+'/'+id;F.mkdirSync(d,{recursive:true});F.writeFileSync(d+'/values.txt',out);F.chmodSync(d,0o755);F.chmodSync(d+'/values.txt',0o644);}F.chmodSync(O,0o755);