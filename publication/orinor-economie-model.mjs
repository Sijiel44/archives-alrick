// ORINOR-ÉCONOMIE-004. Hypothèses de simulation, pas de barème définitif.
export const baseline=Object.freeze({population:2200000,gdp:66,employees:1000000,consumption:Object.freeze([[9,0],[6,5],[16,15],[3,20]].map(Object.freeze)),profits:10,other:.7,dividends:.55,orin:.6,distribution:.6,liquid:10,fund:24,expenses:11.6});
const finite=(n)=>{if(!Number.isFinite(n)||n<0)throw new RangeError('Montant positif ou nul attendu');return n;};
export function vat(value,rate,mode='final'){finite(value);if(![0,5,15,20].includes(rate)||!['final','base'].includes(mode))throw new RangeError('Barème inconnu');const base=mode==='final'?value/(1+rate/100):value;return {base,tax:base*rate/100,final:base*(1+rate/100)};}
export function salary(gross){finite(gross);const tax=.1*Math.max(0,Math.min(gross-1500,2000))+.2*Math.max(0,Math.min(gross-3500,2500))+.3*Math.max(0,gross-6000);const social=.04*gross,employer=.1*gross;return {gross,tax,social,employer,net:gross-tax-social,cost:gross+employer};}
export function grossFromNet(net){finite(net);return net<=1440?net/.96:net<=3160?(net-150)/.86:net<=5060?(net-500)/.76:(net-1100)/.66;}
export const bands=Object.freeze([[.2,1300],[.25,1600],[.25,2200],[.17,3000],[.1,4400],[.03,6500]].map(Object.freeze));
const b=baseline;
const pay=bands.reduce((a,[share,net])=>{const s=salary(grossFromNet(net));for(const k of ['gross','net','tax','social','employer'])a[k]+=share*s[k]*b.employees*12/1e9;return a;},{gross:0,net:0,tax:0,social:0,employer:0});
export const payroll=Object.freeze(pay);
export const vatRevenue=b.consumption.reduce((a,[v,r])=>a+vat(v,r).tax,0);
export function budget({wages=0,consumption=0,profits=0,dividends=0,orin=0,fund=0,extra=0}={}){for(const v of [wages,consumption,profits,dividends,orin,fund])if(!Number.isFinite(v)||v<-100)throw new RangeError('Variation invalide');finite(extra);const ordinary=(pay.tax+pay.social+pay.employer)*(1+wages/100)+vatRevenue*(1+consumption/100)+b.profits*.15*(1+profits/100)+b.other+b.dividends*(1+dividends/100);const transfers=b.orin*(1+orin/100),distribution=b.distribution*(1+fund/100);const revenue=ordinary+transfers+distribution,expenses=b.expenses+extra/1000;const balance=revenue-expenses;return {ordinary,transfers,distribution,revenue,expenses,balance,ordinaryBalance:ordinary-expenses,liquidAfter:Math.max(0,b.liquid+Math.min(0,balance)),uncovered:Math.max(0,-balance-b.liquid)};}
