// //############ 1st project #################
// // function add_my_valu(){
// //     x = 100;
// //     y = 20;
// //     z = x + y;
// //     console.log(z)
// // }
// // add_my_valu()
// //########################################3
 
// //  `####### Second Method Using Parametarized Funtion ########

// function add_something(a,b){
//     c = a+b;
//     // console.log(typeof(c))
//     return c;

// }
// // add_something(23,47)
// console.log(add_something(23,12))


// ############## Start With Example ##############

// function kon_Barh_kha(a,b){
//     if(a>b){
//         // console.log(`${a} Barah kha`)
//         alert(`${a} Barah kha`)// For Result Checking in Browser
//     }
//     else if(a<b){
//         // console.log(`${b} Barah kha`)
//         alert(`${b} Barah kha`)
//      }
//      else{
//         // console.log(`${a} Our ${b} Equal kha`)
//         alert(`${a} Our ${b} Equal kha`)
//      }
// }
// //kon_Barh_kha(54,25) // Yee User Sa Value Direct Lata kha.
// kon_Barh_kha(prompt( `Enter your first value: `), prompt (`Enter your Second value`))// jab Hum User Sa Value Alert Ka Through Lana Chati kha.

// ########## Class Task:--  Create a BMI Calulator ############

function bmi_cal(weight,height){

    let Result= weight / (height**2);
    
    if(Result<=18.4){
        alert(`You are Underweight because Your BMI is:-- ${Result}`)
    }
    else if(Result<=24.9){
        alert(`You are Normal because Your BMI is:-- ${Result}`)
    }
    else if(Result<=39.9){
        alert(`You are Overweight because Your BMI is:-- ${Result}`)
    }
    else{
        alert(`You are Normal because Your BMI is:-- ${Result}`)
    }
    // console.log(`The Result of ${Result}`)
     return Result;
}

 let weight_kg = parseFloat(prompt(`Enter Your Weight in KG:`))
 let height_ft = parseFloat(prompt(`Enter Your Height in feet:`))/3.3
 // 1 meter ma 3.3 feet hota kha. Iss lya hum divide karti kha. 
 // ft sa meter mai jani ka lya Hamesha Divide karna Parta kha.
 // exp Gram sa KiloGram ma jayi ka lya, 
// OR meter sa Kilometer ma jani ka   ly Hamisha Divide karna parta kha.

console.log(bmi_cal(weight_kg,height_ft))
