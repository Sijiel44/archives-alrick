import assert from 'node:assert/strict';import {salaire,brutPourNet,tva,budget,reference} from '../publication/orinor-economie.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
near(salaire(1250).net,1200);near(salaire(2500).net,2300);near(salaire(2500).employeur,2750);for(const n of [1200,1300,1600,2200,3000,4400,6500])near(salaire(brutPourNet(n)).net,n);
near(tva(115,15).taxe,15);near(tva(100,15,false).ttc,115);near(tva(100,0).taxe,0);
near(budget().recettes,11.942581605682555);near(budget().solde,0.742581605682556);near(budget({don:650}).solde,budget().solde);near(budget({conso:-10,profits:-20,salaires:-5}).recettes,11.005594864942942);assert.ok(budget({extra:1500}).solde<0);assert.ok(budget({extra:20000}).reserveLiquideApres===0);console.log('Économie 004 : calculs de référence et cas limites réussis');
