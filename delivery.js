// delivery.js - ითვლის მიტანის საფასურს
// Rules: უფასოა წევრისთვის ან 50+ შეკვეთისთვის, სხვა შემთხვევაში 3 + 0.5 კმ-ზე


// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const standardFee = 3 + 0.5 * distanceKm;
// decision
let deliveryFee;
if (isMember || orderTotal >= 50) {
    deliveryFee = 0;
} else {
    deliveryFee = standardFee;
}
// result
console.log(`მიტანის საფასური: ${deliveryFee} ლარი`);
