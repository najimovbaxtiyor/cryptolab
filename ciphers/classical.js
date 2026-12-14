export const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ', P='ABCDEFGHIKLMNOPQRSTUVWXYZ';
export const mod=(n,m)=>((n%m)+m)%m;
export const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
export const inverse=(a,m)=>{for(let i=1;i<m;i++)if(mod(a*i,m)===1)return i;throw Error('No modular inverse');};
const letter=c=>/^[A-Za-z]$/.test(c), clean=s=>[...String(s)].filter(letter).join('').toUpperCase();
const num=(s,min=-1000000,max=1000000)=>{if(String(s).trim()===''||!Number.isSafeInteger(Number(s))||Number(s)<min||Number(s)>max)throw Error('Invalid integer key');return Number(s)};
const word=k=>{if(!/^[A-Za-z]+$/.test(k))throw Error('Key must contain A–Z letters only');return k.toUpperCase()};
const alpha=(s,f)=>{let i=0;return [...s].map(c=>letter(c)?(c===c.toLowerCase()?f(A.indexOf(c.toUpperCase()),i++).toLowerCase():f(A.indexOf(c),i++)):c).join('')};
const sub=(s,k,d)=>alpha(s,x=>d?A[k.indexOf(A[x])]:k[x]);
const shift=(s,k)=>alpha(s,x=>A[mod(x+k,26)]);
const trans=(s,order,d)=>{const ar=[...s].filter(letter),out=[];if(d)order.forEach((v,i)=>out[v]=ar[i]);else order.forEach(v=>out.push(ar[v]));let i=0;return [...s].map(c=>letter(c)?out[i++]:c).join('')};
const sortkey=k=>[...k].map((c,i)=>[c,i]).sort((a,b)=>a[0].localeCompare(b[0])||a[1]-b[1]).map(x=>x[1]);
const colOrder=(n,k)=>sortkey(k).flatMap(c=>Array.from({length:Math.ceil(n/k.length)},(_,r)=>r*k.length+c).filter(i=>i<n));
const square=(k,alphabet=P)=>[...new Set((k?word(k):'').replace(alphabet===P?/J/g:/\b\B/g,'I')+alphabet)].filter(c=>alphabet.includes(c)).join('');
const norm=s=>clean(s).replace(/J/g,'I');
const pairfill=s=>{let p='';for(let i=0;i<s.length;){let a=s[i],b=s[i+1];if(!b||a===b){p+=a+(a==='X'?'Q':'X');i++}else{p+=a+b;i+=2}}return p};
const even=s=>{if(s.length%2)throw Error('Ciphertext must have an even letter count');return s};
export function classical(id,s,k='',d=false){
 let t=clean(s), n=t.length, detail='', prepared=s, out;
 switch(id){
 case'caesar':{let x=num(k);out=shift(s,d?-x:x);detail='k = '+x+'; C = (P + k) mod 26';break}
 case'rot13':out=shift(s,13);detail='k = 13';break;
 case'atbash':out=sub(s,[...A].reverse().join(''),d);detail=A+' → '+[...A].reverse().join('');break;
 case'vigenere':case'beaufort':case'gronsfeld':case'autokey':{
 let key=id==='gronsfeld'?(/^[0-9]+$/.test(k)?[...k].map(Number):null):[...word(k)].map(c=>A.indexOf(c));
 if(!key)throw Error('Use digits 0–9');const stream=key.slice();out=alpha(s,(x,i)=>{let z=id==='autokey'?stream[i]:key[i%key.length];let v=id==='beaufort'?mod(z-x,26):mod(x+(d?-z:z),26);if(id==='autokey')stream.push(d?v:x);return A[v]});detail='K: '+key.join(', ')+'; '+(id==='beaufort'?'C = K − P':'C = P + K')+' (mod 26)';break}
 case'affine':{let a=k.split(/[ ,;]+/);if(a.length!==2)throw Error('Use a,b');let x=mod(num(a[0]),26),b=mod(num(a[1]),26),q=inverse(x,26);out=alpha(s,v=>A[mod(d?q*(v-b):x*v+b,26)]);detail='a = '+x+', b = '+b+', a⁻¹ = '+q+'; gcd(a,26) = 1';break}
 case'substitution':{let q=word(k);if(q.length!==26||new Set(q).size!==26)throw Error('Use a permutation of all 26 letters');out=sub(s,q,d);detail=A+' → '+q;break}
 case'railfence':case'columnar':case'scytale':{let order,rows;
 if(id==='railfence'){rows=num(k,2,100);let p=2*(rows-1);order=Array.from({length:n},(_,i)=>i).sort((a,b)=>Math.min(a%p,p-a%p)-Math.min(b%p,p-b%p)||a-b)}
 else if(id==='columnar')order=colOrder(n,word(k));else{rows=num(k,2,100);let cols=Math.ceil(n/rows);order=Array.from({length:cols},(_,c)=>Array.from({length:rows},(_,r)=>r*cols+c).filter(i=>i<n)).flat()}
 out=trans(s,order,d);detail='Index: '+order.slice(0,140).map(x=>x+1).join(' → ')+(n>140?' …':'');break}
 case'playfair':{let q=square(k),src=d?even(norm(s)):pairfill(norm(s));prepared=src;out='';for(let i=0;i<src.length;i+=2){let p=q.indexOf(src[i]),z=q.indexOf(src[i+1]),r=Math.floor(p/5),a=p%5,u=Math.floor(z/5),b=z%5,step=d?-1:1;if(r===u)out+=q[r*5+mod(a+step,5)]+q[u*5+mod(b+step,5)];else if(a===b)out+=q[mod(r+step,5)*5+a]+q[mod(u+step,5)*5+b];else out+=q[r*5+b]+q[u*5+a]}detail=q.match(/.{5}/g).join(' / ')+'; '+src.match(/.{1,2}/g)?.join(' ');break}
 case'hill':{let v=k.split(/[ ,;]+/).map(x=>mod(num(x),26));if(v.length!==4)throw Error('Use a,b,c,d');let[a,b,c,e]=v,det=mod(a*e-b*c,26),iv=inverse(det,26);let M=d?[e*iv,-b*iv,-c*iv,a*iv]:v;prepared=d?even(t):t+(n%2?'X':'');out='';for(let i=0;i<prepared.length;i+=2){let x=A.indexOf(prepared[i]),y=A.indexOf(prepared[i+1]);out+=A[mod(M[0]*x+M[1]*y,26)]+A[mod(M[2]*x+M[3]*y,26)]}detail='M = ['+v.join(', ')+']; det = '+det+'; det⁻¹ = '+iv+'; '+prepared.match(/.{1,2}/g)?.join(' ');break}
 case'bifid':{let q=square(k),src=norm(s);prepared=src;out='';for(let i=0;i<src.length;i+=5){let chunk=src.slice(i,i+5),p=[...chunk].map(c=>q.indexOf(c)),r=p.map(x=>Math.floor(x/5)),c=p.map(x=>x%5);if(d){let f=p.flatMap(x=>[Math.floor(x/5),x%5]);for(let j=0;j<p.length;j++)out+=q[f[j]*5+f[j+p.length]]}else{let f=r.concat(c);for(let j=0;j<f.length;j+=2)out+=q[f[j]*5+f[j+1]]}}detail=q.match(/.{5}/g).join(' / ')+'; period = 5';break}
 case'adfgx':{let parts=k.split('/');if(parts.length!==2)throw Error('Use square-key/column-key');let q=square(parts[0]),key=word(parts[1]),coords='ADFGX';if(d){let src=clean(s);if(!/^[ADFGX]*$/.test(src)||src.length%2)throw Error('Use ADFGX pairs');let un=trans(src,colOrder(src.length,key),true);out='';for(let i=0;i<un.length;i+=2)out+=q[coords.indexOf(un[i])*5+coords.indexOf(un[i+1])]}else{prepared=norm(s);let enc=[...prepared].map(c=>{let z=q.indexOf(c);return coords[Math.floor(z/5)]+coords[z%5]}).join('');out=trans(enc,colOrder(enc.length,key),false);detail='Polybius: '+enc+'; '}detail+=q.match(/.{5}/g).join(' / ')+'; '+key;break}
 case'foursquare':{let parts=k.split('/');if(parts.length!==2)throw Error('Use key1/key2');let q=square(parts[0]),w=square(parts[1]),src=norm(s);prepared=d?even(src):src+(src.length%2?'X':'');out='';for(let i=0;i<prepared.length;i+=2){let p=(d?q:P).indexOf(prepared[i]),z=(d?w:P).indexOf(prepared[i+1]);out+=(d?P:q)[Math.floor(p/5)*5+z%5]+(d?P:w)[Math.floor(z/5)*5+p%5]}detail=q.match(/.{5}/g).join(' / ')+' | '+w.match(/.{5}/g).join(' / ');break}
 default:throw Error('Unknown cipher')
 }
 return {out,prepared,detail};
}
