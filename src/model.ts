import raw from './data/tiny-model.json' with {type:'json'};import {forwardTiny,distribution} from './data/tiny-transformer.mjs';import {parameters} from './calc.ts';
export const model:any=raw;export const params=parameters(model);
export const run=(w:string):any=>{const f:any=forwardTiny(model,['<BOS>',w,'hava','çok']);return {...f,dist:distribution(model,f)}};
export const BUGUN=run('bugün'),YARIN=run('yarın');
