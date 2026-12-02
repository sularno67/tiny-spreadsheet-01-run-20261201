import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
import{join as j}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',W=Math.floor;
let m,u;
const E=c=>({e:c}),e=v=>v&&typeof v=='object'&&v.e;
const N=x=>Number.isFinite(x)?x:E('#NUM!'),T=v=>e(v)?v:Math.trunc(v);
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?(v?1:0):(m=R.exec(v))?m[2]?+m[1]/100:+m[1]:E('#VALUE!');
const t=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const b=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:(u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:E('#VALUE!');
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const c=(a,b)=>{a=z(a,b);b=z(b,a);const x=k(a),y=k(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const J=Date.UTC(1899,11,30);
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function tk(src){const o=[];X.lastIndex=0;while(/\S/.test(src.slice(X.lastIndex))){m=X.exec(src);let p=1;while(m[p]===undefined)p++;const v=p==1?+m[1]:p==2?m[2].slice(1,-1).replaceAll('""','"'):p==3?m[3].replaceAll('$',''):p==4?m[4].toUpperCase():m[5];o.push([p<3?0:p-2,v]);}return o;}
function ps(src){const z=tk(src);let i=0;
const o=v=>z[i]&&z[i][0]==3&&z[i][1]==v;
const h=(nx,op)=>()=>{let a=nx();while(z[i]&&z[i][0]==3&&op.includes(z[i][1]))a=['b',z[i++][1],a,nx()];return a;};
const pr=()=>{const q=z[i++];
if(q[0]==0)return['l',q[1]];
if(q[0]==1){const p=q[1].split(':'),a=A(p[0]);if(!p[1])return['r',...a,...a];const y=A(p[1]);return['g',Math.min(a[0],y[0]),Math.min(a[1],y[1]),Math.max(a[0],y[0]),Math.max(a[1],y[1])];}
if(q[0]==2){if(o('(')){i++;const a=[];if(!o(')')){a.push(cp());while(o(',')){i++;a.push(cp());}}i++;return['f',q[1],a];}return q[1]=='TRUE'?['l',true]:q[1]=='FALSE'?['l',false]:['m',q[1]];}
const v=cp();i++;return v;};
const un=()=>o('-')||o('+')?['u',z[i++][1],un()]:pr();
const pc=()=>{let a=un();while(o('%')){i++;a=['p',a];}return a;};
const pw=h(pc,'^'),pd=h(pw,'*/'),sm=h(pd,'+-'),cc=h(sm,'&'),cp=h(cc,'<><=>=');
const y=cp();return y;}
function wb(text){const M=new Map(),Q=[];
for(const L of text.split('\n')){if(!L)continue;const j=L.indexOf('\t'),f=L.slice(0,j),s=L.slice(j+1),[c,r]=A(f),x={c,r,f:s[0]=='=',ref:f};if(x.f){x.a=ps(s.slice(1));Q.push(x);}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(r*32+c,x);}
const S=[...M.values()].filter(x=>x.f),D=new Map();
for(const f of S){const o=new Set();const w=q=>{if(q[0]=='r'){const g=M.get(q[2]*32+q[1]);if(g?.f)o.add(g);}else if(q[0]=='g'){for(const g of S)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.add(g);}else for(const a of q)if(Array.isArray(a))w(a);};w(f.a);D.set(f,[...o]);}
const C=new Set();
for(const f of S){const v=new Set(),q=[...D.get(f)];while(q.length){const g=q.pop();if(g===f){C.add(f);break;}if(!v.has(g)){v.add(g);q.push(...D.get(g));}}}
const V=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(C.has(x))return E('#CIRC!');if(x.v===undefined)x.v=ev(x.a)??0;return x.v;};
const R2=q=>q[0]=='g'||q[0]=='r'?q:null;
const L=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
const G=a=>{const o=[];for(const x of a){const q=R2(x);if(q)for(const v of L(q)){if(e(v))return v;if(typeof v=='number')o.push(v);}else{const v=n(ev(x));if(e(v))return v;o.push(v);}}return o;};
const K=(v,l,y)=>{let f=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x===null||e(x)||k(x)!==k(v))continue;const o=c(x,v);if(!y){if(!o)return j;}else if(y>0?o<=0:o>=0)f=j;else break;}return f;};
const Y=(a,lo,hi)=>a.length>=lo&&a.length<=hi;
const H=(a,l)=>{if(!Y(a,1,2))return E('#VALUE!');const y=t(ev(a[0]));if(e(y))return y;const p=a.length==2?T(n(ev(a[1]))):1;if(e(p))return p;if(p<0)return E('#VALUE!');return l?y.slice(0,p):p===0?'':y.slice(-p);};
const P2=(a,j)=>{if(!Y(a,1,1))return E('#VALUE!');let y=n(ev(a[0]));if(e(y))return y;y=W(y);if(y<61||y>2958465)return E('#NUM!');const D=new Date(J+y*864e5);return[D.getUTCFullYear(),D.getUTCMonth()+1,D.getUTCDate()][j];};
const Ag=(a,op)=>{const x=G(a);if(e(x))return x;if(op==1&&!x.length)return E('#DIV/0!');let y=op<2?0:x.length?x[0]:0;for(const z of x)y=op<2?y+z:op==2?(z<y?z:y):(z>y?z:y);return op==1?N(y/x.length):op==0?N(y):y;};
const U={
SUM:a=>Ag(a,0),AVERAGE:a=>Ag(a,1),MIN:a=>Ag(a,2),MAX:a=>Ag(a,3),
COUNT:a=>{let y=0;for(const x of a){const q=R2(x);if(q){for(const v of L(q))if(typeof v=='number')y++;continue;}const v=ev(x);if(typeof v=='number')y++;else if(typeof v=='boolean'||(typeof v=='string'&&!e(n(v))))y++;}return y;},
IF:a=>{if(!Y(a,2,3))return E('#VALUE!');const q=b(ev(a[0]));if(e(q))return q;return q?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(!Y(a,3,4))return E('#VALUE!');const v=ev(a[0]);if(e(v))return v;if(v===null)return E('#N/A');const q=R2(a[1]);if(!q)return E('#VALUE!');const o=T(n(ev(a[2])));if(e(o))return o;const p=a.length==4?b(ev(a[3])):true;if(e(p))return p;if(o<1)return E('#VALUE!');if(o>q[3]-q[1]+1)return E('#REF!');const y=K(v,L([0,q[1],q[2],q[1],q[4]]),p?1:0);return y<0?E('#N/A'):V(q[1]+o-1,q[2]+y);},
INDEX:a=>{if(!Y(a,2,3))return E('#VALUE!');const q=R2(a[0]);if(!q)return E('#VALUE!');let r=T(n(ev(a[1])));if(e(r))return r;let o=1;if(a.length==3){o=T(n(ev(a[2])));if(e(o))return o;}else if(q[2]==q[4]&&q[3]>q[1]){o=r;r=1;}if(r<1||o<1)return E('#VALUE!');if(r>q[4]-q[2]+1||o>q[3]-q[1]+1)return E('#REF!');return V(q[1]+o-1,q[2]+r-1);},
MATCH:a=>{if(!Y(a,2,3))return E('#VALUE!');const v=ev(a[0]);if(e(v))return v;if(v===null)return E('#N/A');const q=R2(a[1]);if(!q)return E('#VALUE!');let y=1;if(a.length==3){y=T(n(ev(a[2])));if(e(y))return y;y=Math.sign(y);}if(q[2]!=q[4]&&q[1]!=q[3])return E('#N/A');const j=K(v,L(q),y);return j<0?E('#N/A'):j+1;},
CONCAT:a=>{let s='';for(const x of a){const q=R2(x);for(const v of q?L(q):[ev(x)]){const y=t(v);if(e(y))return y;s+=y;}}return s;},
LEFT:a=>H(a,1),RIGHT:a=>H(a,0),
LEN:a=>{if(!Y(a,1,1))return E('#VALUE!');const y=t(ev(a[0]));return e(y)?y:y.length;},
DATE:a=>{if(!Y(a,3,3))return E('#VALUE!');const p=a.map(x=>T(n(ev(x))));for(const y of p)if(e(y))return y;const[y,mo,da]=p;if(y<1900||y>9999)return E('#NUM!');const z=y*12+mo-1,q=W(z/12),s=(Date.UTC(q,z-q*12,1)+(da-1)*864e5-J)/864e5;return s>=61&&s<=2958465?s:E('#NUM!');},
YEAR:a=>P2(a,0),MONTH:a=>P2(a,1),DAY:a=>P2(a,2)};
function B(op,a,b){if(op=='&'){const x=t(a);if(e(x))return x;const y=t(b);return e(y)?y:x+y;}
if('<>='.includes(op[0])){if(e(a))return a;if(e(b))return b;const o=c(a,b);return op=='='?o===0:op=='<>'?o!==0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=n(a);if(e(x))return x;const y=n(b);if(e(y))return y;
if(op!='/'&&op!='^')return N(op=='+'?x+y:op=='-'?x-y:x*y);
if(op=='/')return y===0?E('#DIV/0!'):N(x/y);
if(x===0&&y===0)return E('#NUM!');if(x===0&&y<0)return E('#DIV/0!');
const p=Math.pow(x,y);return p!=p?E('#NUM!'):N(p);}
function ev(q){switch(q[0]){
case'l':return q[1];
case'r':return V(q[1],q[2]);
case'g':case'm':return E(q[0]=='g'?'#VALUE!':'#NAME?');
case'u':{const v=ev(q[2]);if(q[1]=='+')return v;const x=n(v);return e(x)?x:x===0?0:-x;}
case'p':{const x=n(ev(q[1]));return e(x)?x:x/100;}
case'f':{const f=U[q[1]];return Object.hasOwn(U,q[1])?f(q[2]):E('#NAME?');}
case'b':return B(q[1],ev(q[2]),ev(q[3]));}
}
const fm=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v||0);
return Q.map(x=>x.ref+'\t'+fm(V(x.c,x.r))+'\n').join('');}
for(const id of rd(I).sort()){mk(j(O,id),{recursive:true});wf(j(O,id,'values.txt'),wb(rf(j(I,id,'workbook.txt'),'utf8')));}
