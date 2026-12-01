import{mkdirSync as G,readdirSync as H,readFileSync as J,writeFileSync as Z}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const M=Math,h=M.min,i=M.max,j=M.floor,E=c=>({e:c}),_0=E('#VALUE!'),_1=E('#DIV/0!'),_2=E('#REF!'),_3=E('#NAME?'),_4=E('#N/A'),_5=E('#NUM!'),_6=E('#CIRC!');
const e=v=>v&&typeof v=='object'&&'e'in v,N=x=>isFinite(x)?x:_5;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function T(s){const o=[];let m;R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s))){if(m[1])o.push([0,+m[1]]);else if(m[2]!=null)o.push([0,m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]){const[a,b]=m[3].replaceAll('$','').split(':').map(q=>[q.charCodeAt(0)-64,+q.slice(1)]);o.push(b?[2,h(a[0],b[0]),h(a[1],b[1]),i(a[0],b[0]),i(a[1],b[1])]:[1,a[0],a[1]])}else if(m[4])o.push([3,m[4].toUpperCase()]);else o.push([4,m[5]])}if(R.lastIndex<s.length)throw 0;return o}
function P(s){const t=T(s);let i=0;const o=v=>t[i]&&t[i][0]==4&&t[i][1]==v;
const B=(n,a)=>()=>{let x=n(),p;while((p=t[i]&&t[i][0]==4?t[i][1]:0)&&a.includes(p)){i++;x=[5,p,x,n()]}return x};
const q=()=>{const x=t[i++];if(!x)throw 0;if(x[0]<3)return x;if(x[0]==3){if(o('(')){i++;const a=[];while(!o(')')){a.push(C());if(o(','))i++}if(!o(')'))throw 0;i++;return[4,x[1],a]}const b={TRUE:true,FALSE:false}[x[1]];return b==null?[3,x[1]]:[0,b];}if(x[1]=='('){const y=C();if(!o(')'))throw 0;i++;return y}throw 0};
const u=()=>(o('-')||o('+')?[6,t[i++][1],u()]:q());
const p=()=>{let a=u();while(o('%')){i++;a=[7,a]}return a};
const C=B(B(B(B(B(p,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
const r=C();if(i!=t.length)throw 0;return r}
const D=(y,m,d)=>{y-=m<=2?1:0;const a=j(y/400),b=y-a*400;return a*146097+b*365+j(b/4)-j(b/100)+j((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const U=z=>new Date(z*864e5).toISOString().slice(0,10).split('-').map(Number);
const Y=D(1899,12,30);
const cv=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function W(t){
const A=[],L=[];
for(const l of t.split('\n')){if(!l)continue;const b=l.indexOf('\t');const x={n:l.slice(0,b),c:l.charCodeAt(0)-64,r:+l.slice(1,b),s:l.slice(b+1)};const f=x.s[0]=='=';x.f=f;x.a=f?P(x.s.slice(1)):null;x.v=f?void 0:cv(x.s);A[x.r*32+x.c]=x;if(f)L.push(x)}
const K=(n,a,b)=>{if(n[0]==1)a.push(n);else if(n[0]==2)b.push(n);else for(const x of n)if(Array.isArray(x))K(x,a,b)};
for(const f of L){const a=[],b=[];K(f.a,a,b);const o=new Set();for(const s of a){const g=A[s[2]*32+s[1]];if(g?.f)o.add(g)}for(const q of b)for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){const g=A[r*32+c];if(g?.f)o.add(g)}f.d=o}
const C=new Set();{let n=0;const s=[],o=new Set();
const V=v=>{v.i=v.w=n++;s.push(v);o.add(v);for(const u of v.d){if(u.i==null){V(u);v.w=h(v.w,u.w)}else if(o.has(u))v.w=h(v.w,u.i)}if(v.w==v.i){const p=[];let q;do{q=s.pop();o.delete(q);p.push(q)}while(q!=v);if(p.length>1||v.d.has(v))for(const z of p)C.add(z)}};
for(const f of L)if(f.i==null)V(f)}
const v=(c,r)=>{const x=A[r*32+c];return!x?null:!x.f?x.v:C.has(x)?_6:x.v==null?(x.v=g(x.a)??0):x.v};
const Q=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n2=v=>typeof v=='number'?v:v==null?0:e(v)?v:typeof v=='boolean'?+v:Q.exec(v)?RegExp.$2?+RegExp.$1/100:+RegExp.$1:_0;
const t2=v=>`${+v.toPrecision(15)}`;
const s2=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':t2(v);
const b2=v=>typeof v=='boolean'?v:e(v)?v:v==null?false:typeof v=='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??_0;
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const o=(a,b)=>{if(a==null)a=[0,'',false][k(b)];if(b==null)b=[0,'',false][k(a)];const x=k(a),z=k(b);if(x!=z)return x<z?-1:1;if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0};
const S2=(a,b)=>a!=null&&b!=null&&!e(a)&&!e(b)&&k(a)==k(b);
const R2=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const c2=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(v(c,r));return o};
const n3=a=>{const o=[];for(const x of a){const q=R2(x);if(q){for(const z of c2(q)){if(e(z))return z;if(k(z)==0)o.push(z)}}else{const z=n2(g(x));if(e(z))return z;o.push(z)}}return o};
const l2=(x,a,t)=>{let f=-1;for(let i=0;i<a.length;i++){const z=a[i];if(!S2(z,x))continue;const q=o(z,x);if(t==0){if(q==0)return i}else if(t==1?q<=0:q>=0)f=i;else break}return f};
const w2=x=>e(x)?x:M.trunc(x);
const wn=x=>w2(n2(g(x)));
const c3=(a,b,c)=>a.length>=b&&a.length<=c;
const ag=(a,d)=>{const x=n3(a);if(e(x))return x;let s=0,m=x.length?x[0]:0;for(const z of x){s+=z;if(d>1)m=d==2?h(m,z):i(m,z)}return d==0?N(s):d==1?x.length?N(s/x.length):_1:m};
const sd=(a,l)=>{if(!c3(a,1,2))return _0;const t=s2(g(a[0]));if(e(t))return t;const n=a.length==2?wn(a[1]):1;if(e(n))return n;if(n<0)return _0;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,i)=>{if(!c3(a,1,1))return _0;let z=n2(g(a[0]));if(e(z))return z;return(z=j(z))<61||z>2958465?_5:U(z+Y)[i]};
const F={
SUM:a=>ag(a,0),
AVERAGE:a=>ag(a,1),
MIN:a=>ag(a,2),
MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=R2(x);if(q){for(const z of c2(q))if(k(z)==0)n++;continue}const z=g(x);if(k(z)!=1&&z!=null&&!e(z))n++;else if(k(z)==1&&!e(n2(z)))n++}return n},
IF:a=>{if(!c3(a,2,3))return _0;const c=b2(g(a[0]));if(e(c))return c;return c?g(a[1]):a.length==3?g(a[2]):false},
VLOOKUP:a=>{if(!c3(a,3,4))return _0;const x=g(a[0]);if(e(x))return x;if(x==null)return _4;const q=R2(a[1]);if(!q)return _0;const c=w2(n2(g(a[2])));if(e(c))return c;const p=a.length==4?b2(g(a[3])):true;if(e(p))return p;if(c<1)return _0;if(c>q[3]-q[1]+1)return _2;const j=l2(x,c2([2,q[1],q[2],q[1],q[4]]),p?1:0);return j<0?_4:v(q[1]+c-1,q[2]+j)},
INDEX:a=>{if(!c3(a,2,3))return _0;const q=R2(a[0]);if(!q)return _0;let r=wn(a[1]);if(e(r))return r;let c=1;if(a.length==3){c=wn(a[2]);if(e(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return _0;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return _2;return v(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!c3(a,2,3))return _0;const x=g(a[0]);if(e(x))return x;if(x==null)return _4;const q=R2(a[1]);if(!q)return _0;let t=1;if(a.length==3){t=wn(a[2]);if(e(t))return t;t=M.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return _4;const j=l2(x,c2(q),t);return j<0?_4:j+1},
CONCAT:a=>{let s='';for(const x of a){const q=R2(x);for(const z of q?c2(q):[g(x)]){const t=s2(z);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:a=>{if(!c3(a,1,1))return _0;const t=s2(g(a[0]));return e(t)?t:t.length},
DATE:a=>{if(!c3(a,3,3))return _0;const p=a.map(wn),z=p.find(e);if(z)return z;const[y,m,d]=p;if(y<1900||y>9999)return _5;const o=y*12+m-1,u=j(o/12),s=D(u,o-u*12+1,1)+d-1-Y;return s<61||s>2958465?_5:s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function g(n){const t=n[0];if(t<4)return t==0?n[1]:t==1?v(n[1],n[2]):t==2?_0:_3;if(t==4){const f=F[n[1]];return f==null?_3:f(n[2])}if(t==5)return B2(n[1],g(n[2]),g(n[3]));if(t==6){const x=g(n[2]);if(n[1]=='+')return x;const z=n2(x);return e(z)?z:-z}const x=n2(g(n[1]));return e(x)?x:x/100}
function B2(op,a,b){if(op=='&'){const s=s2(a);if(e(s))return s;const t=s2(b);return e(t)?t:s+t}if('=<>'.includes(op[0])){if(e(a))return a;if(e(b))return b;const x=o(a,b);return[x==0,x!=0,x<0,x>0,x<=0,x>=0][['=','<>','<','>','<=','>='].indexOf(op)]}const x=n2(a);if(e(x))return x;const z=n2(b);if(e(z))return z;if(op!='/'&&op!='^')return N(op=='+'?x+z:op=='-'?x-z:x*z);if(op=='/')return z==0?_1:N(x/z);if(x==0&&z==0)return _5;if(x==0&&z<0)return _1;const p=M.pow(x,z);return p!=p?_5:N(p)}
const f2=x=>e(x)?x.e:typeof x=='boolean'?x?'TRUE':'FALSE':typeof x=='string'?JSON.stringify(x):`${x==0?0:x}`;
return L.map(x=>x.n+'\t'+f2(v(x.c,x.r))+'\n').join('')}
for(const d of H(I)){const p=O+'/'+d;G(p,{recursive:true});Z(p+'/values.txt',W(J(I+'/'+d+'/workbook.txt','utf8')))}
