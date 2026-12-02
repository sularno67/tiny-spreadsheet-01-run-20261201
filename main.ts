import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'fs';
import{join as j}from'path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',W=Math.floor;
let m,u;
const E=c=>({e:c}),e=v=>v?.e;
const N=x=>isFinite(x)?x:E('#NUM!'),T=v=>e(v)?v:v%1?v-v%1:v;
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>typeof v=='number'?v:v==null?0:e(v)?v:typeof v=='boolean'?+v:(m=R.exec(v))?+m[1]/(m[2]?100:1):E('#VALUE!');
const t=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const b=v=>typeof v=='boolean'?v:e(v)?v:v==null?false:typeof v=='number'?!!v:(u=v.toUpperCase(),{TRUE:true,FALSE:false}[u]??E('#VALUE!'));
const k=v=>'nsb'.indexOf((typeof v)[0]);
const z=(v,w)=>v===null?[0,'',false][k(w)]:v;
const c=(a,b)=>{a=z(a,b);b=z(b,a);const x=k(a),y=k(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b);};
const J=Date.UTC(1899,11,30);
const X=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Z]+)|([<>=]+|[-+*/^&%(),]))/y;
const A=s=>[s.charCodeAt()-64,+s.slice(1)];
function tk(src){const o=[];X.lastIndex=0;while(src.slice(X.lastIndex).trim()){m=X.exec(src);let p=1;while(!m[p++]);p--;const v=p<2?+m[1]:p==2?m[2].slice(1,-1):p==3?m[3].replaceAll('$',''):p==4?m[4].toUpperCase():m[5];o.push([p<3?0:p-2,v]);}return o;}
function ps(src){const z=tk(src);let i=0;
const o=v=>z[i]?.[0]>2&&z[i][1]==v;
const h=(nx,op)=>()=>{let a=nx();while(z[i]?.[0]>2&&op.includes(z[i][1]))a=[5,z[i++][1],a,nx()];return a;};
const pr=()=>{const q=z[i++];
if(!q[0])return[0,q[1]];
if(q[0]<2){const p=q[1].split(':'),a=A(p[0]);if(!p[1])return[6,...a,...a];const y=A(p[1]);return[7,a[0],a[1],y[0],y[1]];}
if(q[0]<3){if(o('(')){i++;const a=[];if(!o(')')){a.push(cp());while(o(',')){i++;a.push(cp());}}i++;return[4,q[1],a];}return{TRUE:[0,true],FALSE:[0,false]}[q[1]]||[1,q[1]];}
const v=cp();i++;return v;};
const un=()=>o('-')||o('+')?[2,z[i++][1],un()]:pr();
const pc=()=>{let a=un();while(o('%')){i++;a=[3,a];}return a;};
const pw=h(pc,'^'),pd=h(pw,'*/'),sm=h(pd,'+-'),cc=h(sm,'&'),cp=h(cc,'<><=>=');
return cp();}
function wb(text){const M=new Map(),Q=[];
for(const L of text.split('\n')){if(!L)continue;const[f,s]=L.split('\t'),[c,r]=A(f),x={c,r,f:s[0]=='=',ref:f};if(x.f){x.a=ps(s.slice(1));Q.push(x);}else x.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(s==+s&&s!=''?+s:s);M.set(r*32+c,x);}
const S=[...M.values()].filter(x=>x.f);
for(const f of S){const o=new Set();const w=q=>{if(q[0]==6){const g=M.get(q[2]*32+q[1]);g?.f&&o.add(g);}else if(q[0]==7){for(const g of S)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.add(g);}else for(const a of q)Array.isArray(a)&&w(a);};w(f.a);f.d=o;}
const C=new Set();
for(const f of S){const v=new Set(),q=[...f.d];while(q.length){const g=q.pop();if(g==f){C.add(f);break;}if(!v.has(g))v.add(g),q.push(...g.d);}}
const V=(c,r)=>{const x=M.get(r*32+c);if(!x||!x.f)return x?x.v:null;if(C.has(x))return E('#CIRC!');return x.v??(x.v=ev(x.a)??0);};
const R2=q=>q[0]>5?q:null;
const L=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
const G=a=>{const o=[];for(const x of a){const q=R2(x);if(q)for(const v of L(q)){if(e(v))return v;typeof v=='number'&&o.push(v);}else{const v=n(ev(x));if(e(v))return v;o.push(v);}}return o;};
const K=(v,l,y)=>{let f=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x==null||e(x)||k(x)!=k(v))continue;const o=c(x,v);if(y){if(y>0?o<=0:o>=0)f=j;else break;}else if(!o)return j;}return f;};
const H=(a,l)=>{const y=t(ev(a[0]));if(e(y))return y;const p=a[1]?T(n(ev(a[1]))):1;if(e(p))return p;if(p<0)return E('#VALUE!');return l?y.slice(0,p):!p?'':y.slice(-p);};
const P2=(a,j)=>{let y=n(ev(a[0]));if(e(y))return y;y=W(y);if(y<61||y>2958465)return E('#NUM!');const D=new Date(J+y*864e5),S=D.toISOString().split('-');return[+S[0],+S[1],+S[2].slice(0,2)][j];};
const Ag=(a,op)=>{const x=G(a);if(e(x))return x;if(op==1&&!x.length)return E('#DIV/0!');let y=op<2?0:x.length?x[0]:0;for(const z of x)y=op<2?y+z:op==2?(z<y?z:y):(z>y?z:y);return op>1?y:op?N(y/x.length):N(y);};
const U={
SUM:a=>Ag(a,0),AVERAGE:a=>Ag(a,1),MIN:a=>Ag(a,2),MAX:a=>Ag(a,3),
COUNT:a=>{let y=0;for(const x of a){const q=R2(x);if(q){for(const v of L(q))typeof v=='number'&&y++;continue;}const v=ev(x);if(typeof v=='number')y++;else if(typeof v=='boolean'||typeof v=='string'&&!e(n(v)))y++;}return y;},
IF:a=>{const q=b(ev(a[0]));if(e(q))return q;return q?ev(a[1]):a[2]?ev(a[2]):false;},
VLOOKUP:a=>{const v=ev(a[0]);if(e(v))return v;if(v==null)return E('#N/A');const q=R2(a[1]);if(!q)return E('#VALUE!');const o=T(n(ev(a[2])));if(e(o))return o;const p=a[3]?b(ev(a[3])):true;if(e(p))return p;if(o<1)return E('#VALUE!');if(o>q[3]-q[1]+1)return E('#REF!');const y=K(v,L([0,q[1],q[2],q[1],q[4]]),p?1:0);return y<0?E('#N/A'):V(q[1]+o-1,q[2]+y);},
INDEX:a=>{const q=R2(a[0]);if(!q)return E('#VALUE!');let r=T(n(ev(a[1])));if(e(r))return r;let o=1;if(a[2]){o=T(n(ev(a[2])));if(e(o))return o;}else if(q[2]==q[4]&&q[3]>q[1]){o=r;r=1;}if(r<1||o<1)return E('#VALUE!');if(r>q[4]-q[2]+1||o>q[3]-q[1]+1)return E('#REF!');return V(q[1]+o-1,q[2]+r-1);},
MATCH:a=>{const v=ev(a[0]);if(e(v))return v;if(v==null)return E('#N/A');const q=R2(a[1]);if(!q)return E('#VALUE!');let y=1;if(a[2]){y=T(n(ev(a[2])));if(e(y))return y;y=(y>0)-(y<0);}if(q[2]!=q[4]&&q[1]!=q[3])return E('#N/A');const j=K(v,L(q),y);return j<0?E('#N/A'):j+1;},
CONCAT:a=>{let s='';for(const x of a){const q=R2(x);for(const v of q?L(q):[ev(x)]){const y=t(v);if(e(y))return y;s+=y;}}return s;},
LEFT:a=>H(a,1),RIGHT:a=>H(a,0),
LEN:a=>{const y=t(ev(a[0]));return e(y)?y:y.length;},
DATE:a=>{const p=a.map(x=>T(n(ev(x)))),g=p.find(e);if(g)return g;const[y,mo,da]=p;if(y<1900||y>9999)return E('#NUM!');const z=y*12+mo-1,q=W(z/12),s=(Date.UTC(q,z-q*12,da)-J)/864e5;return s>=61&&s<=2958465?s:E('#NUM!');},
YEAR:a=>P2(a,0),MONTH:a=>P2(a,1),DAY:a=>P2(a,2)};
function B(op,a,b){if(op=='&'){const x=t(a);if(e(x))return x;const y=t(b);return e(y)?y:x+y;}
if('<>='.includes(op[0])){if(e(a))return a;if(e(b))return b;const o=c(a,b);return op=='='?!o:op=='<>'?!!o:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=n(a);if(e(x))return x;const y=n(b);if(e(y))return y;
if(op!='/'&&op!='^')return N(op=='+'?x+y:op=='-'?x-y:x*y);
if(op=='/')return!y?E('#DIV/0!'):N(x/y);
if(!x&&!y)return E('#NUM!');if(!x&&y<0)return E('#DIV/0!');
const p=x**y;return p!=p?E('#NUM!'):N(p);}
function ev(q){switch(q[0]){
case 0:return q[1];
case 6:return V(q[1],q[2]);
case 7:case 1:return E(q[0]==7?'#VALUE!':'#NAME?');
case 2:{const v=ev(q[2]);if(q[1]=='+')return v;const x=n(v);return e(x)?x:x?-x:0;}
case 3:{const x=n(ev(q[1]));return e(x)?x:x/100;}
case 4:{const f=U[q[1]];return f?f(q[2]):E('#NAME?');}
case 5:return B(q[1],ev(q[2]),ev(q[3]));}
}
const fm=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?'"'+v+'"':v==null?'0':''+(v||0);
return Q.map(x=>x.ref+'\t'+fm(V(x.c,x.r))+'\n').join('');}
for(const id of rd(I)){mk(j(O,id),{recursive:true});wf(j(O,id,'values.txt'),wb(rf(j(I,id,'workbook.txt'),'utf8')));}
