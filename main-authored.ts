import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output',E=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],ie=v=>E.includes(v),EP=Date.UTC(1899,11,30),TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,at=s=>[s.charCodeAt(0)-64,+s.slice(1)],te=i=>{throw E[i]};
function P(s){
const t=[],rf=[];
let m,i=0;
TK.lastIndex=0;
while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const op=v=>t[i]?.[5]===v;
const bn=(nx,os)=>()=>{let a=nx();while(os.includes(t[i]?.[5]))a=['b',t[i++][5],a,nx()];return a;};
const pr=()=>{
const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){
const[p,q=p]=x[3].replaceAll('$','').split(':').map(at),r={c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])};
rf.push(r);
return['g',r,p===q];
}
if(x[4]){
const w=x[4].toUpperCase();
if(op('(')){
const a=[];
for(i++;!op(')');op(',')&&i++)a.push(cm());
i++;
return['f',w,a];
}
return['l',w==='TRUE'?true:w==='FALSE'?false:E[3]];
}
const e=cm();
i++;
return e;
};
const pc=()=>{let a=op('-')||op('+')?['n',t[i++][5],pc()]:pr();for(;op('%');i++)a=['p',a];return a;};
const cm=bn(bn(bn(bn(bn(pc,'^'),'*/'),'+-'),'&'),'=<> < > <= >=');
return[cm(),rf];
}
function W(tx){
const C=new Map(),od=[];
for(const ln of tx.split('\n')){
if(!ln)continue;
const[rf,s]=ln.split('\t'),[c,r]=at(rf),x={k:r*32+c,c,r,rf};
if(s[0]==='='){[x.a,x.q]=P(s.slice(1));od.push(x);}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(x.k,x);
}
const g=(c,r)=>{
const x=C.get(r*32+c);
if(!x)return null;
if(!x.a)return x.v;
if(x.cc)te(6);
if(!('v' in x))try{x.v=ev(x.a);if(x.v===null)x.v=0;}catch(e){if(ie(e))x.v=e;throw e;}
if(ie(x.v))throw x.v;
return x.v;
},gs=(c,r)=>{try{return g(c,r);}catch(e){return ie(e)?e:E[1];}};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,N=v=>{
if(typeof v!=='string')return typeof v==='number'?v:v===null?0:+v;
const m=NR.exec(v);
if(!m)te(1);
return+m[1]/(m[2]?100:1);
};
const T=v=>typeof v==='string'?v:v===null?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15),B=v=>{
if(typeof v==='boolean')return v;
if(v===null)return false;
if(typeof v==='number')return v!==0;
const u=v.toUpperCase();
if(u!=='TRUE'&&u!=='FALSE')te(1);
return u==='TRUE';
};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2,cp=(a,b)=>{
if(a===null)a=[0,'',false][rk(b)];
if(b===null)b=[0,'',false][rk(a)];
const ra=rk(a),rb=rk(b);
if(ra!==rb)return ra<rb?-1:1;
if(ra===1){a=a.toLowerCase();b=b.toLowerCase();}
return a<b?-1:a>b?1:0;
};
const fi=x=>{if(!isFinite(x))te(5);return x;},rc=n=>n[0]==='g'?n[1]:null;
const cs=(q,f)=>{
const o=[];
for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(f(c,r));
return o;
},lk=(v,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(typeof x!==typeof v||ie(x))continue;
const o=cp(x,v);
if(!t){if(!o)return k;continue;}
if(t>0?o<=0:o>=0)f=k;else break;
}
return f;
};
const wn=x=>Math.trunc(N(ev(x))),sd=(a,left)=>{
ck(a,1,2);
const t=T(ev(a[0]));
const n=a.length===2?wn(a[1]):1;
if(n<0)te(1);
return left?t.slice(0,n):n===0?'':t.slice(-n);
},pt=(a,k)=>{
ck(a,1,1);
const n=Math.floor(N(ev(a[0]))),d=new Date(EP+n*864e5);
if(n<61||n>2958465)te(5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
};
const ag=(a,k)=>{
const x=[];
for(const n of a){
const q=rc(n);
if(q)for(const v of cs(q,g)){if(typeof v==='number')x.push(v);}
else x.push(N(ev(n)));
}
let s=0;for(const v of x)s+=v;
if(k===0)return fi(s);
if(k===1){if(!x.length)te(0);return fi(s/x.length);}
if(!x.length)return 0;
return k===2?Math.min(...x):Math.max(...x);
};
const ck=(a,l,h)=>{if(a.length<l||a.length>h)te(1);};
const F={__proto__:null,
SUM:a=>ag(a,0),
AVERAGE:a=>ag(a,1),
MIN:a=>ag(a,2),
MAX:a=>ag(a,3),
COUNT:a=>{
let n=0;
for(const x of a){
const q=rc(x);
if(q){for(const v of cs(q,gs))if(typeof v==='number')n++;continue;}
let v;
try{v=ev(x);}catch{continue;}
if(v!==null&&(rk(v)!==1||NR.test(v)))n++;
}
return n;
},
IF:a=>{
ck(a,2,3);
const c=B(ev(a[0]));
return c?ev(a[1]):a.length===3?ev(a[2]):false;
},
VLOOKUP:a=>{
ck(a,3,4);
const v=ev(a[0]);
if(v===null)te(4);
const q=rc(a[1]);
if(!q)te(1);
const j=wn(a[2]);
const ap=a.length===4?B(ev(a[3])):true;
if(j<1)te(1);
if(j>q.c2-q.c1+1)te(2);
const k=lk(v,cs({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2},gs),ap?1:0);
if(k<0)te(4);
return g(q.c1+j-1,q.r1+k);
},
INDEX:a=>{
ck(a,2,3);
const q=rc(a[0]);
if(!q)te(1);
let w=wn(a[1]),u=1;
if(a.length===3)u=wn(a[2]);
else if(q.r1===q.r2&&q.c2>q.c1){u=w;w=1;}
if(w<1||u<1)te(1);
if(w>q.r2-q.r1+1||u>q.c2-q.c1+1)te(2);
return g(q.c1+u-1,q.r1+w-1);
},
MATCH:a=>{
ck(a,2,3);
const v=ev(a[0]);
if(v===null)te(4);
const q=rc(a[1]);
if(!q)te(1);
let t=1;
if(a.length===3)t=Math.sign(wn(a[2]));
if(q.r1!==q.r2&&q.c1!==q.c2)te(4);
const k=lk(v,cs(q,gs),t);
if(k<0)te(4);
return k+1;
},
CONCAT:a=>{
let s='';
for(const x of a){
const q=rc(x);
for(const v of q?cs(q,g):[ev(x)])s+=T(v);
}
return s;
},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{
ck(a,1,1);
return T(ev(a[0])).length;
},
DATE:a=>{
ck(a,3,3);
const[y,m,d]=a.map(wn),s=Math.round((Date.UTC(y,m-1,d)-EP)/864e5);
if(y<1900||y>9999)te(5);
if(s<61||s>2958465)te(5);
return s;
},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
function ev(n){
const k=n[0];
if(k==='l')return n[1];
if(k==='g'){if(n[2])return g(n[1].c1,n[1].r1);te(1);}
if(k==='n'){
const v=ev(n[2]);
if(n[1]==='+')return v;
const x=N(v);
return -x||0;
}
if(k==='p')return N(ev(n[1]))/100;
if(k==='f')return(F[n[1]]||(()=>{te(3)}))(n[2]);
const a=ev(n[2]),op=n[1];
if(op==='&')return T(a)+T(ev(n[3]));
if('+-*/^'.includes(op)){
const x=N(a),y=N(ev(n[3]));
if(op==='/'&&y===0)te(0);
if(op==='^'){
if(x===0&&y===0)te(5);
if(x===0&&y<0)te(0);
const p=Math.pow(x,y);
if(p!==p)te(5);
return fi(p);
}
return fi(op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:x/y);
}
const b=ev(n[3]),o=cp(a,b);
return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;
}
const ex=(X,s,t)=>{for(const q of X.q)cs(q,(c,r)=>{const y=C.get(r*32+c);if(y&&y.a&&!s.has(y.k)){s.add(y.k);t.push(y.k);}});};
for(const x of od){
const s=new Set(),t=[];
ex(x,s,t);
while(t.length){
const v=t.pop();
if(v===x.k){x.cc=1;break;}
ex(C.get(v),s,t);
}
}
const fm=v=>ie(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':''+v;
return od.map(x=>x.rf+'\t'+fm(gs(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort())fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
