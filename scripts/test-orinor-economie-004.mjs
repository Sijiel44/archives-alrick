import test from 'node:test';import assert from 'node:assert/strict';import {vat,salary,grossFromNet,payroll,vatRevenue,budget,baseline} from '../publication/orinor-economie-model.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8, a+' != '+b);
test('TVA TTC et HT',()=>{near(vat(115,15).tax,15);near(vat(100,15,'base').final,115);near(vat(100,0).tax,0);assert.throws(()=>vat(-1,15));});
test('barème et inversion du net',()=>{near(salary(1250).net,1200);near(salary(4000).tax,300);for(const n of [0,1200,1440,1600,3160,4400,5060,6500,9000])near(salary(grossFromNet(n)).net,n);});
test('comptes de référence',()=>{near(payroll.net,28.26);near(payroll.gross,31.32311672415712);near(vatRevenue,2.872670807453416);near(budget().revenue,13.018099204026246);near(budget().expenses,11.6);near(budget().balance,1.4180992040262463);near(budget({orin:-100,fund:-100}).balance,.2180992040262463);near(baseline.liquid+baseline.fund,34);});
test('stress et absence de liquidité négative',()=>{const x=budget({wages:-100,consumption:-100,profits:-100,dividends:-100,orin:-100,fund:-100,extra:10000});assert.equal(x.liquidAfter,0);assert.ok(x.uncovered>0);assert.throws(()=>budget({wages:-101}));});
