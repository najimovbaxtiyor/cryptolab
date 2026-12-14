const abs=x=>x<0n?-x:x;
export const mod=(a,m)=>{if(m<=0n)throw Error('Modulus must be positive');return (a%m+m)%m};
export const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
export function inv(a,m){let r=m,s=mod(a,m),u=0n,v=1n;while(s){let q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}if(r!==1n)throw Error('No modular inverse');return mod(u,m)}
export function pow(a,e,m){if(e<0n)throw Error('Exponent must be nonnegative');let r=1n;a=mod(a,m);while(e){if(e&1n)r=mod(r*a,m);a=mod(a*a,m);e>>=1n}return mod(r,m)}
export function prime(n){if(n<2n)return false;for(let i=2n;i*i<=n;i++)if(n%i===0n)return false;return true}
function values(k,n){let v=k.trim().split(/[ ,;]+/);if(v.length!==n||v.some(x=>!/^[-+]?\d{1,8}$/.test(x)))throw Error('Expected '+n+' bounded integers');return v.map(BigInt)}
function validPrime(p){if(p>1000000n||!prime(p))throw Error('Use a prime ≤ 1,000,000')}
function phi(n){if(n<1n||n>10000000n)throw Error('Use 1…10,000,000');let r=n,m=n;for(let i=2n;i*i<=m;i++){if(m%i===0n){r-=r/i;while(m%i===0n)m/=i}}return m>1n?r-r/m:r}
function sqrt(n){if(n<0n)throw Error('Negative square root');if(n<2n)return n;let x=n,y=(x+1n)/2n;while(y<x){x=y;y=(x+n/x)/2n}return x}
export function math(id,k){let out,detail='';
 switch(id){
 case'mod':{let[a,m]=values(k,2);out=mod(a,m);detail=a+' mod '+m+' = '+out;break}
 case'gcd':{let[a,b]=values(k,2);out=gcd(a,b);detail='gcd('+a+', '+b+') = '+out;break}
 case'inverse':{let[a,m]=values(k,2);if(m<2n)throw Error('m ≥ 2');out=inv(a,m);detail= a+' × '+out+' mod '+m+' = 1';break}
 case'phi':{let[n]=values(k,1);out=phi(n);detail='φ('+n+') = '+out;break}
 case'legendre':{let[a,p]=values(k,2);validPrime(p);if(p===2n)throw Error('p must be odd');let r=pow(a,(p-1n)/2n,p);out=r===p-1n?-1n:r;detail='a^((p−1)/2) mod p = '+r;break}
 case'matrix':{let[a,b,c,d]=values(k,4);let det=mod(a*d-b*c,26n),iv=inv(det,26n);out='['+[d,-b,-c,a].map(x=>mod(x*iv,26n)).join(', ')+']';detail='det mod 26 = '+det+'; det⁻¹ = '+iv;break}
 case'rsa':{let[p,q,e,m]=values(k,4);validPrime(p);validPrime(q);if(p===q)throw Error('Distinct primes required');let n=p*q,t=(p-1n)*(q-1n);if(e<=1n||e>=t||m<0n||m>=n)throw Error('1 < e < φ, 0 ≤ m < n');let d=inv(e,t),c=pow(m,e,n);out='n='+n+'; φ='+t+'; d='+d+'; C='+c+'; M='+pow(c,d,n);detail='C = M^e mod n; M = C^d mod n';break}
 case'dh':{let[p,g,a,b]=values(k,4);validPrime(p);if(g<=1n||g>=p||a<1n||b<1n)throw Error('Invalid parameters');let A=pow(g,a,p),B=pow(g,b,p);out='A='+A+'; B='+B+'; K₁='+pow(B,a,p)+'; K₂='+pow(A,b,p);detail='A=g^a, B=g^b; K=B^a=A^b (mod p)';break}
 case'elgamal':{let[p,g,x,y,m]=values(k,5);validPrime(p);if(g<=1n||g>=p||x<1n||y<1n||m<0n||m>=p)throw Error('Invalid parameters');let h=pow(g,x,p),c1=pow(g,y,p),c2=mod(m*pow(h,y,p),p);out='h='+h+'; (c₁,c₂)=('+c1+','+c2+'); M='+mod(c2*inv(pow(c1,x,p),p),p);detail='h=g^x; c₁=g^y; c₂=M·h^y (mod p)';break}
 case'dlog':{let[p,g,h]=values(k,3);validPrime(p);if(g<1n||g>=p||h<1n||h>=p)throw Error('Invalid group elements');let r=1n,j=0n;for(;j<p-1n&&r!==h;j++)r=mod(r*g,p);out=r===h?'x = '+j:'No solution';detail='g^x ≡ h (mod p)';break}
 case'factor':{let[n]=values(k,1);if(n<4n)throw Error('n ≥ 4');if(n%2n===0n){out='2 × '+n/2n;detail='Even n';break}let a=sqrt(n);if(a*a<n)a++;let f=0n;for(let i=0;i<100000;i++,a++){let b=sqrt(a*a-n);if(b*b===a*a-n){f=a-b;break}}let x=2n,y=2n,h=1n,i=0;const F=v=>mod(v*v+1n,n);while(h===1n&&i++<100000){x=F(x);y=F(F(y));h=gcd(x-y,n)}out='Fermat: '+(f>1n&&f<n?f+' × '+n/f:'—')+' | Pollard ρ: '+(h>1n&&h<n?h+' × '+n/h:'—');detail='a²−b²=n; gcd(|x−y|,n); 100,000 iterations maximum';break}
 case'ec':{let[p,a,b,x,y,u,v]=values(k,7);validPrime(p);if(p<=3n||mod(4n*a*a*a+27n*b*b,p)===0n)throw Error('Need nonsingular curve p > 3');let on=(x,y)=>mod(y*y-x*x*x-a*x-b,p)===0n;if(!on(x,y)||!on(u,v))throw Error('Point is not on curve');x=mod(x,p);y=mod(y,p);u=mod(u,p);v=mod(v,p);if(x===u&&mod(y+v,p)===0n){out='∞';detail='P + (−P) = O';break}let l=x===u?mod((3n*x*x+a)*inv(2n*y,p),p):mod((v-y)*inv(u-x,p),p);let X=mod(l*l-x-u,p),Y=mod(l*(x-X)-y,p);out='('+X+', '+Y+')';detail='λ='+l+'; x₃=λ²−x₁−x₂; y₃=λ(x₁−x₃)−y₁';break}
 default:throw Error('Unknown tool');
 }return{out:String(out),detail}
}
