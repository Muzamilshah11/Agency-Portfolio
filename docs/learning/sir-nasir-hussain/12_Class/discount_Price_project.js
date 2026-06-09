// let arr =['shah','khan','ali']
// let person={
//     name:'Ahamad',
//     age:22
// }
// person.address="Peshawar";// Object mai simple .dot ka bad jo b property
// console.log(person);// use karo gi kam kari ga.
// console.log(arr);
// arr.push("alikhan")// array mai push,pop,unshift,splice()etc use hota kha
// console.log(arr);

// Ab hum aik program banati kha. jiss ma hami price discount apni Basic plan or Proffisnol plan pa lagye ga.

let plan1 ={
    name:'Basic',
    price: 3.99,
    space: 44,
    transfer:1000,
    page: 20, 
    discount_mounts:[6,7,8,12]
}
// console.log(plan1);

 function calculation_Annual(){
    let bestprice = plan1.price;
    var currentdate = new Date();
    // var thisMo = 7 ;
    var thisMo = currentdate.getMonth()+1; // bydefault ye 0 sa start hota kha. iss ly ye hami 11 month show hoga. iss ko hatam karni kalya hum +1 getMonth ka sath lagi ge. Tho Month hami 12 Show hoga.
    
    console.log(thisMo);
    // month and date hamesha VAR mai acces kari gi.
    // Let and Const mai iss ki properties kam nahi karta

 
 
 for(i=0;i<plan1.discount_mounts.length;i++){
    if(plan1.discount_mounts[i] == thisMo){
        bestprice = plan1.price* .80; // 20% Price Discount Apply hoga. 
        break;
    }
 }
//  console.log(bestprice * 12); 

 return bestprice * 12; // aghr hum return ka gaja console.log use karti 
                        //to pir function calling ka lya variable bana zarori nahi.
}
var funCall = calculation_Annual(); // Crate varable for function calling
console.log(funCall); // Now show me Result for this

// calculation_Annual(); tab use karna kha. jab return ka jaga hum console.log() use kari.