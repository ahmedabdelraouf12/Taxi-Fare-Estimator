/**Estimate taxi fare:
- Base = 20 EGP, Per km = 6.5 EGP
- Enter kilometers (e.g. 10)
- Add night surcharge (10%) if confirmed
- Apply promo code SAVE10 for 10% discount
- Add 14% VAT
Example: 20 + (10×6.5)=85 → Night +10%=93.5 → Promo -10%=84.15 → VAT=95.93 */
let FinalCost = 20;

let km = 6.5;

let numberOfKm = +prompt("Enter Number Of Kilometer.");
console.log("numberOfKm "+numberOfKm);

FinalCost += numberOfKm*km;
console.log("FinalCost "+FinalCost);

let Night = confirm(" Night Will be release 10% yes or not ");
if (Night) {
  let Nightcost = FinalCost*.1;
  FinalCost+=Nightcost;
console.log("FinalCost Night "+FinalCost);
}
let codeDis = prompt(" have code  ");
if (codeDis=="SAVE10") {
  let discountForCode = FinalCost*.1;
  FinalCost-=discountForCode;
console.log("discountForCode "+discountForCode);
}

let vat = FinalCost*.14;
FinalCost +=vat;

console.log("vat 14% "+vat);
console.log("FinalCost "+FinalCost);