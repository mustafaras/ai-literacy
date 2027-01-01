import {test} from 'node:test';import assert from 'node:assert/strict';import {Kalite} from '../src/kalite.ts';
/** sn saniye boyunca her karesi ms(kademe) süren makine; istek hemen uygulanır. Kademe değişimlerini döndürür */
const yurut=(k:Kalite,sn:number,ms:(kademe:number)=>number,gecis=false)=>{const D:number[]=[];let t=0;while(t<sn*1000){const m=ms(k.kademe);t+=m;k.ekle(m,gecis);if(k.istek)D.push(k.uygula())}return D};
test('tek bir ağır geçiş kaliteyi düşürmez',()=>{const k=new Kalite();for(let i=0;i<20;i++){assert.deepEqual(yurut(k,2.2,()=>45,true),[]);assert.deepEqual(yurut(k,4,()=>16.7),[])}assert.equal(k.kademe,3)});
test('sürekli yavaşlamada iner, bitince en üste çıkar',()=>{const k=new Kalite();assert.ok(yurut(k,9,()=>40).length>=2);yurut(k,70,()=>16.7);assert.equal(k.kademe,3)});
test('kaldıramadığı kademeye gidip gelmez',()=>{const k=new Kalite();const D=yurut(k,1800,q=>q===3?28:16.7);assert.ok(D.length<=12,`30 dakikada ${D.length} değişim`);assert.equal(k.kademe,2)});
test('sekme dönüşündeki uzun kare sayılmaz',()=>{const k=new Kalite();for(let i=0;i<300;i++)k.ekle(i%3?16.7:30000);assert.equal(k.kademe,3);assert.equal(k.istek,0)});
