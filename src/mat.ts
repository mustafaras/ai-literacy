/** Çizimden ve temadan bağımsız küçük işlevler; kenti kuran iş parçacığı da bunları kullanır */
export const clamp=(x:number,a=0,b=1)=>x<a?a:x>b?b:x;
export const sm=(x:number)=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)};
export const span=(x:number,a:number,b:number)=>sm((x-a)/(b-a));
export const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
/** tekrarlanabilir karma (0..1) */
export const hash=(i:number)=>{let x=Math.imul(i^0x9e3779b9,0x85ebca6b);x^=x>>>13;x=Math.imul(x,0xc2b2ae35);return ((x^x>>>16)>>>0)/4294967296};
