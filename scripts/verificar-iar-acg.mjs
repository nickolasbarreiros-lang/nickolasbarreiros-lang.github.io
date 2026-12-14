import fs from 'node:fs';
import assert from 'node:assert/strict';
import {orquideas} from '../dados/orquideas/index.js';
const csv=fs.readFileSync(new URL('../documentacao/auditorias/IAR-AUDITORIA-CIENTIFICA-2.0.csv',import.meta.url),'utf8').trim().split(/\r?\n/).slice(1);
const parse=l=>[...l.matchAll(/(?:^|;)("(?:[^"]|"")*"|[^;]*)/g)].map(m=>m[1].replace(/^"|"$/g,'').replace(/""/g,'"'));
const rows=new Map(csv.map(l=>{const a=parse(l);return [a[0],a]}));
const idx=fs.readFileSync(new URL('../dados/orquideas/index.js',import.meta.url),'utf8');
const imports=new Map([...idx.matchAll(/import\s*\{\s*(\w+)\s*\}\s*from\s*"\.\/([^"]+)"/g)].map(m=>[m[1],m[2].split('?')[0]]));
const files=idx.split('export const orquideas = [')[1].split('].map')[0].split(',').map(s=>s.trim()).filter(Boolean).map(n=>imports.get(n));
const manifest=JSON.parse(fs.readFileSync(new URL('../catalogo-manifesto.json',import.meta.url),'utf8'));
assert.equal(orquideas.length,manifest.quantidade_esperada);assert.equal(rows.size,manifest.quantidade_esperada);assert.equal(files.length,manifest.quantidade_esperada);
const keys=['habitatNatural','temperatura','aguaUmidade','ventilacao','luminosidade','sazonalidade','floracao'],weights=[30,30,5,5,5,5,20];
let errors=[],fields=[],count=0;
for(let i=0;i<files.length;i++){
 const o=orquideas[i],f=files[i],a=rows.get(f);
 if(!a||a.length!==23){errors.push(f+': CSV ausente/inválido');continue;}
 for(const [region,k] of [['litoralQuente',3],['montanhaFrio',12]]){
 const v=o.indiceAdaptacaoRegional?.[region];
 if(!v){errors.push(f+': '+region+' ausente');continue;}
 const notes=keys.map(key=>v.fatores?.[key]?.nota);
 const actual=[v.indice,v.estrelas,...notes],expected=a.slice(k,k+9).map(Number);
 if(actual.some((n,j)=>n!==expected[j]))errors.push(f+' '+region+': '+JSON.stringify(actual)+' != '+JSON.stringify(expected));
 if(keys.some((key,j)=>v.fatores?.[key]?.peso!==weights[j]||!Number.isInteger(notes[j])||notes[j]<1||notes[j]>5))errors.push(f+' '+region+': fatores inválidos');
 count++;
 }
 for(const k of ['id','nome','habitat','iluminacao','floracao','adubacao','indiceAdaptacaoRegional'])if(o[k]==null||o[k]==='')fields.push(f+': '+k);
}
const idcWeights={temperatura:15,rega:15,umidade:10,ventilacao:10,luminosidade:10,raizesSubstrato:10,sazonalidade:10,floracao:20};
let idcErrors=[],idcSuspensos=[];
for(let i=0;i<orquideas.length;i++){
 const v=orquideas[i].indiceDificuldadeCultivo;
 if(!v && orquideas[i].dificuldade==='Não avaliada'){idcSuspensos.push(files[i]);continue;}
 const entries=Object.entries(idcWeights);
 if(!v||entries.some(([k,w])=>v.criterios?.[k]?.peso!==w||!Number.isInteger(v.criterios?.[k]?.notaDificuldade)||v.criterios[k].notaDificuldade<1||v.criterios[k].notaDificuldade>5)){idcErrors.push(files[i]+': critérios IDC inválidos');continue;}
 const n=Math.round((entries.reduce((s,[k,w])=>s+w*v.criterios[k].notaDificuldade,0)-100)/4);
 const [label,stars]=n<=25?['Muito fácil',5]:n<=35?['Fácil',4]:n<=50?['Moderada',3]:n<=89?['Difícil',2]:['Muito difícil',1];
 if(v.indice!==n||v.classificacao?.toLocaleLowerCase('pt-BR')!==label.toLocaleLowerCase('pt-BR')||v.cultivoEstrelas!==stars||orquideas[i].dificuldade!==label)idcErrors.push(files[i]+': IDC '+JSON.stringify([v.indice,v.classificacao,v.cultivoEstrelas])+' esperado '+JSON.stringify([n,label,stars]));
}
console.log(JSON.stringify({IDC_fichas:orquideas.length-idcSuspensos.length,IDC_suspensos:idcSuspensos,IDC_erros:idcErrors},null,2));
if(idcErrors.length)process.exitCode=1;
console.log(JSON.stringify({fichas:files.length,indices:count,divergencias:errors,camposAusentes:fields},null,2));
if(errors.length||fields.length)process.exitCode=1;
