import {orquideas} from '../dados/orquideas/index.js';
const criterios=['cultivo','floracao','perfume','luminosidade','agua','raridade'];
const pendencias=orquideas.map(o=>({id:o.id,nome:o.nome,ausentes:criterios.filter(k=>!Number.isInteger(o.avaliacoes?.[k])||o.avaliacoes[k]<1||o.avaliacoes[k]>5)})).filter(o=>o.ausentes.length);
console.log(JSON.stringify({total:orquideas.length,completas:orquideas.length-pendencias.length,pendentes:pendencias.length,pendencias},null,2));
