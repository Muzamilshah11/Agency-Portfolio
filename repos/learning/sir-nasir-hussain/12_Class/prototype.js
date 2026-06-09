
// Constructor Function (Banane Wala Function):
// Plan ek function hai jo ek naya hosting plan banane mein madad karta hai. Ismein plan ki properties ko set karna hota hai.
function Plan(name, price, space, transfer, pages) {
    this.name = name;
    this.price = price;
    this.space = space;
    this.transfer = transfer;
    this.pages = pages;
    this.service_provider = "Connected";
    this.discountMonths = [1,3,12]; // 60% is apply in these Month's
}

// Prototype Method (Prototype Tareeqa):
 // calcAnnual ek method hai jo har hosting plan ke liye saalana kharch nikalne mein madad karta hai. Ismein discountMonths ki jaanch hoti hai, aur agar current month discountMonths mein hai toh discount lagta hai. Warna discount nahi lagta.
Plan.prototype.calcAnnual = function (percentIfDisc) {
   

    var bestPrice = this.price;
    var currDate = new Date();
    var thisMo = currDate.getMonth() + 1;

    for (var i = 0; i < this.discountMonths.length; i++) {
        if (this.discountMonths[i] === thisMo) {
            bestPrice = this.price * (1 - percentIfDisc / 100);
            // No Clear The above Line
            break;
        }
    }

    return bestPrice * 12;
};

// Naya Object Banane Ka Tareeqa):
let myPlan = new Plan('Basic', 3.99, 200, 500, 4);
// myPlan ek naya object hai jo Plan constructor ka istemal karke banaya gaya hai. Ismein 'Basic' naam, 3.99 price, 200 space, 500 transfer, aur 4 pages hain.

// Method Ka Istemal:
console.log(myPlan.calcAnnual(60));
//is line se calcAnnual method ko call kiya jata hai jismein 60% ki discount ke sath saalana kharch calculate hota hai

