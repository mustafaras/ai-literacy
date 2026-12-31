import {forwardTiny,dot} from './tiny-transformer.mjs';
export const l2=(a,b)=>Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])**2,0));
export const headNorm=matrix=>Math.sqrt(matrix.flat().reduce((s,v)=>s+v*v,0));
export function interventionData(model,evidence){
 const A=forwardTiny(model,model.prefix),B=forwardTiny(model,model.counterfactual),block=evidence.protocol.block,row=evidence.protocol.patch_row;
 const ablations=evidence.protocol.heads.map(head=>forwardTiny(model,model.prefix,{ablate:{block,head}}));
 const patch=(base,source)=>forwardTiny(model,base.tokens,{patch:{block,row,vector:source.blocks[block].out[row]}});
 const patches=[patch(A,B),patch(B,A),patch(A,A),patch(B,B)];
 const [cold,hot,good,wind]=evidence.protocol.target_tokens,selected=[cold,hot,good,wind];
 const measure=t=>{const p=t.prob.at(-1),s=t.logits.at(-1),others=p.reduce((v,x,i)=>v+(selected.includes(i)?0:x),0);return {p,s,others,margin:s[cold]-s[hot],cold:p[cold],hot:p[hot]}};
 const normalize=t=>[t.initial,t.blocks[0].out,t.blocks[1].out,t.final],states=[normalize(A),normalize(B)];
 const {mean,basis}=evidence.pca,project=v=>[dot(v.map((x,i)=>x-mean[i]),basis.map(r=>r[0])),dot(v.map((x,i)=>x-mean[i]),basis.map(r=>r[1]))];
 const coords=states.map(p=>p.map(st=>st.map(project)));
 const dist16=states[0].map((s,i)=>l2(s[row],states[1][i][row])),dist2=coords[0].map((s,i)=>l2(s[row],coords[1][i][row]));
 return {A,B,ablations,patches,block,row,selected,measure,base:[measure(A),measure(B)],ab:ablations.map(measure),pa:patches.map(measure),states,coords,dist16,dist2};
}
