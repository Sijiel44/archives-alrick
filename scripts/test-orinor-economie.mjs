import assert from 'node:assert/strict';import {salaire,brutPourNet,tva,budget,reference} from '../publication/orinor-economie.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
near(salaire(1250).net,1200);near(salaire(2500).net,2300);near(salaire(2500).employeur,2750);for(const n of [1200,1300,1600,2200,3000,4400,6500])near(salaire(brutPourNet(n)).net,n);
near(tva(115,15).taxe,15);near(tva(100,15,false).ttc,115);near(tva(100,0).taxe,0);
near(budget().recettes,11.942581605682555);near(budget().solde,0.742581605682556);near(budget({don:650}).solde,budget().solde);near(budget({conso:-10,profits:-20,salaires:-5}).recettes,11.005594864942942);assert.ok(budget({extra:1500}).solde<0);assert.ok(budget({extra:20000}).reserveLiquideApres===0);console.log('Économie 004 : calculs de référence et cas limites réussis');

import {credit,commerce,mission} from '../publication/orinor-economie.mjs';
near(credit(8000,0,48).mensualite,8000/48);near(credit(8000,4,48).total,credit(8000,4,48).mensualite*48);assert.ok(credit(8000,4,48).interets>0);near(credit(0,4,48).total,0);near(commerce(2000,250,2600).marge,350);near(commerce(2000,250,2600,15).marge,-40);near(mission(4,3,240,45).solde,420);near(mission(4,3,240,45,true).solde,960);console.log('Économie 005–007 : emprunts, commerce et missions vérifiés');
