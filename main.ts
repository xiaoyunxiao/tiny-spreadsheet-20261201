import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=['#VALUE!','#N/A','#NUM!','#REF!','#DIV/0!','#NAME?','#CIRC!'],e=i=>({e:E[i]}),TF={TRUE:true,FALSE:false};
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
function P(s){const t=[...s.matchAll(X)],R=[];let i=0;
const o=v=>t[i]?.[5]===v;
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const q=()=>{const u=t[i++];if(u[1])return['l',+u[1]];if(u[2])return['l',u[2].slice(1,-1).replaceAll('""','"')];
if(u[3]){const[p,h=p]=u[3].replaceAll('$','').split(':').map(A),r=[Math.min(p[0],h[0]),Math.min(p[1],h[1]),Math.max(p[0],h[0]),Math.max(p[1],h[1])];R.push(r);return['g',r,p===h]}
if(u[4]){const y=u[4].toUpperCase();if(!o('('))return y==='TRUE'?['l',true]:y==='FALSE'?['l',false]:['m',y];
const a=[];for(i++;!o(')');a.push(C()))if(o(','))i++;i++;return['f',y,a]}
const z=C();i++;return z};
const U=()=>(o('-')||o('+')?['n',t[i++][5],U()]:q());
const G=()=>{let a=U();for(;o('%');i++)a=['p',a];return a};
const C=b(b(b(b(b(G,'^'),'*/'),'+-'),'&'),'<>=<=');
return[C(),R];
}
function w(text){const m=new Map(),o=[];
for(const l of text.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),[c,h]=A(f),x={c,r:h,f};
if(s[0]==='='){x.p=P(s.slice(1));o.push(x)}else x.v=s[0]==="'"?s.slice(1):TF[s]??(/^-?\d+\.?\d*$/.test(s)?+s:s);m.set(h*32+c,x)}
const f=[...m.values()].filter(x=>x.p);
for(const x of f){const s=[];for(const q of x.p[1])for(const y of f)if(y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3])s.push(y);x.d=s}
const Y=new Set();
for(const x of f){const s=new Set([x]),t=[...x.d];while(t.length){const u=t.pop();if(u===x){Y.add(x);break}if(!s.has(u)){s.add(u);t.push(...u.d)}}}
const k=v=>v&&v.e;
const nu=v=>typeof v==='number',st=v=>typeof v==='string',bl=v=>typeof v==='boolean';
const g=(c,r)=>{const x=m.get(r*32+c);if(!x)return null;if(!x.p)return x.v;if(Y.has(x))return e(6);
if(x.v===undefined){const v=W(x.p[0]);x.v=v==null?0:v}return x.v};
const $=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(nu(v))return v;if(v==null)return 0;if(k(v))return v;if(bl(v))return v?1:0;const[,n,p]=$.exec(v)||[];return n===undefined?e(0):p==='%'?+n/100:+n};
const t=v=>st(v)?v:v===null?'':k(v)?v:bl(v)?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const U=v=>bl(v)?v:k(v)?v:v===null?false:nu(v)?v!==0:(TF[v.toUpperCase()]??e(0));
const j=v=>nu(v)?0:st(v)?1:2;
const C=(a,b)=>{a??=nu(b)?0:st(b)?'':false;b??=nu(a)?0:st(a)?'':false;const x=j(a),y=j(b);if(x!==y)return x<y?-1:1;
if(x===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return+a<+b?-1:+a>+b?1:0};
const argc=(a,l,h)=>a.length<l||a.length>h;
const G=x=>isFinite(x)?x:e(2);
const H=v=>k(v)?v:Math.trunc(v);
const J=x=>H(N(W(x)));
const R=n=>n[0]==='g'?n[1]:null;
const L=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const M=a=>{const o=[];for(const u of a){const q=R(u);if(q){for(const v of L(q)){if(k(v))return v;nu(v)&&o.push(v)}}else{const v=N(W(u));if(k(v))return v;o.push(v)}}return o};
const K=(v,l,u)=>{let h=-1;const y=j(v);for(let i=0;i<l.length;i++){const x=l[i];if(x==null||x.e||j(x)!==y)continue;const o=C(x,v);if(u===0){if(o===0)return i}else if((u===1?o:-o)>0)break;else h=i}return h};
const s=(a,l)=>{if(argc(a,1,2))return e(0);const y=t(W(a[0]));if(k(y))return y;const n=a.length===2?J(a[1]):1;if(k(n))return n;if(n<0)return e(0);return l?y.slice(0,n):n===0?'':y.slice(-n)};
const p=(a,j)=>{if(argc(a,1,1))return e(0);let n=N(W(a[0])),d;if(k(n))return n;n=Math.floor(n);if(n<61||n>2958465)return e(2);return[(d=new Date((n-25569)*864e5)).getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][j]};
const sm=a=>{const x=M(a);if(k(x))return x;let s=0;for(const v of x)s+=v;return[s,x.length]};
const ex=(a,h)=>{const x=M(a);if(k(x))return x;let u=x.length?x[0]:0;for(const v of x)if(h?v>u:v<u)u=v;return u};
const Z={
SUM:a=>{const y=sm(a);return k(y)?y:G(y[0])},
AVERAGE:a=>{const y=sm(a);if(k(y))return y;if(!y[1])return e(4);return G(y[0]/y[1])},
MIN:a=>ex(a,0),
MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const u of a){const q=R(u);if(q){for(const v of L(q))if(nu(v))n++;continue}const v=W(u);if(nu(v))n++;else if(bl(v)||(st(v)&&!k(N(v))))n++}return n},
IF:a=>{if(argc(a,2,3))return e(0);const c=U(W(a[0]));if(k(c))return c;return c?W(a[1]):a.length===3?W(a[2]):false},
VLOOKUP:a=>{if(argc(a,3,4))return e(0);const v=W(a[0]);if(k(v))return v;if(v==null)return e(1);const q=R(a[1]);if(!q)return e(0);const c=J(a[2]);if(k(c))return c;const y=a.length===4?U(W(a[3])):true;if(k(y))return y;if(c<1)return e(0);if(c>q[2]-q[0]+1)return e(3);const z=K(v,L([q[0],q[1],q[0],q[3]]),y?1:0);return z<0?e(1):g(q[0]+c-1,q[1]+z)},
INDEX:a=>{if(argc(a,2,3))return e(0);const q=R(a[0]);if(!q)return e(0);let r=J(a[1]);if(k(r))return r;let c=1;if(a.length===3){c=J(a[2]);if(k(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return e(0);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return e(3);return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(argc(a,2,3))return e(0);const v=W(a[0]);if(k(v))return v;if(v==null)return e(1);const q=R(a[1]);if(!q)return e(0);let u=1;if(a.length===3){u=J(a[2]);if(k(u))return u;u=Math.sign(u)}if(q[1]!==q[3]&&q[0]!==q[2])return e(1);const y=K(v,L(q),u);return y<0?e(1):y+1},
CONCAT:a=>{let s='';for(const u of a){const q=R(u);for(const v of q?L(q):[W(u)]){const x=t(v);if(k(x))return x;s+=x}}return s},
LEFT:a=>s(a,1),
RIGHT:a=>s(a,0),
LEN:a=>{if(argc(a,1,1))return e(0);const y=t(W(a[0]));return k(y)?y:y.length},
DATE:a=>{if(argc(a,3,3))return e(0);const y=[];for(const u of a){const x=J(u);if(k(x))return x;y.push(x)}if(y[0]<1900||y[0]>9999)return e(2);const s=Date.UTC(y[0],y[1]-1,y[2])/864e5+25569;return!isFinite(s)||s<61||s>2958465?e(2):s},
YEAR:a=>p(a,0),MONTH:a=>p(a,1),DAY:a=>p(a,2),
};
function W(n){switch(n[0]){case'l':return n[1];case'g':return n[2]?g(n[1][0],n[1][1]):e(0);case'm':return e(5);
case'n':{const v=W(n[2]),x=N(v);return n[1]==='+'?v:k(x)?x:-x||0}
case'p':{const x=N(W(n[1]));return k(x)?x:x/100}
case'f':return(Z[n[1]]||(_=>e(5)))(n[2]);case'b':return B(n[1],W(n[2]),W(n[3]));}}
function B(o,a,b){if(o==='&'){const s=t(a);if(k(s))return s;const u=t(b);return k(u)?u:s+u}
if(o[0]==='='||o[0]==='<'||o[0]==='>'){if(k(a))return a;if(k(b))return b;const x=C(a,b);
return{'=':x===0,'<>':x!==0,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o]}
const x=N(a);if(k(x))return x;const y=N(b);if(k(y))return y;
if(o==='^'){if(x===0)return y===0?e(2):y<0?e(4):0;const u=Math.pow(x,y);return u!==u?e(2):G(u)}
if(o==='/')return y===0?e(4):G(x/y);
return G(o==='+'?x+y:o==='-'?x-y:x*y)}
return o.map(x=>{const v=g(x.c,x.r);return x.f+'\t'+(k(v)?v.e:st(v)?JSON.stringify(v):bl(v)?(v?'TRUE':'FALSE'):''+(v||0))+'\n'}).join('');
}
for(const i of b(I).sort()){a(O+'/'+i,{recursive:true});d(O+'/'+i+'/values.txt',w(c(I+'/'+i+'/workbook.txt','utf8')))}
